export type TruckLoanInputs = {
  truckPrice: number;
  trailerPrice: number;
  financedCosts: number;
  cashCosts: number;
  downPayment: number;
  annualRate: number;
  termMonths: number;
  extraMonthly: number;
  monthlyMiles: number;
};

export const truckLoanExample: TruckLoanInputs = {
  truckPrice: 100000, trailerPrice: 30000, financedCosts: 5000,
  cashCosts: 1000, downPayment: 25000, annualRate: 8, termMonths: 60,
  extraMonthly: 250, monthlyMiles: 10000,
};
export const loanComparisonExample = { annualRate: 8, termMonths: 72 };

export type PaymentRow = { month: number; payment: number; principal: number; interest: number; balance: number };
export type LoanSchedule = {
  monthlyPayment: number; months: number; totalInterest: number; totalPayments: number; finalPayment: number; rows: PaymentRow[];
};
export type TruckLoanResult = {
  equipmentPrice: number; purchaseIncludingCosts: number; loanAmount: number; cashAtClosing: number;
  standard: LoanSchedule; accelerated: LoanSchedule; interestSaved: number; monthsSaved: number;
  totalCashPaid: number; acceleratedCashPaid: number; paymentPerMile: number | null;
};
type Outcome<T> = { result: T; error: null } | { result: null; error: string };
const fail = (error: string) => ({ result: null, error } as const);
const valid = (n: number, min: number, max: number) => Number.isFinite(n) && n >= min && n <= max;
const cashValid = (n: number, max: number) => valid(n, 0, max) && Math.abs(n * 100 - Math.round(n * 100)) < 0.00001;
const cents = (n: number) => Math.round(n * 100);
const dollars = (n: number) => n / 100;
const validTerm = (n: number) => Number.isInteger(n) && valid(n, 1, 120);
const validRate = (n: number) => valid(n, 0, 100);

/** Month-end, fixed-rate, monthly reducing-balance loan simulation. All ledger values are integer cents. */
function amortize(amountCents: number, annualRate: number, term: number, extraCents: number): LoanSchedule {
  if (amountCents === 0) return { monthlyPayment: 0, months: 0, totalInterest: 0, totalPayments: 0, finalPayment: 0, rows: [] };
  const monthlyRate = annualRate / 1200;
  const unrounded = monthlyRate > 0 ? amountCents * monthlyRate / -Math.expm1(-term * Math.log1p(monthlyRate)) : amountCents / term;
  // Extremely small principals may require one cent of principal to make progress under cent rounding.
  const scheduled = Math.max(1, Math.round(unrounded), Math.round(amountCents * monthlyRate) + 1);
  let balance = amountCents;
  let totalInterest = 0;
  let totalPayments = 0;
  const rows: PaymentRow[] = [];
  for (let month = 1; month <= term && balance > 0; month++) {
    const interest = Math.round(balance * monthlyRate);
    // Adjust the last payment by the remaining balance, including any cent rounding.
    const payment = month === term ? balance + interest : Math.min(balance + interest, scheduled + extraCents);
    const principal = payment - interest;
    balance -= principal;
    totalInterest += interest;
    totalPayments += payment;
    rows.push({ month, payment: dollars(payment), principal: dollars(principal), interest: dollars(interest), balance: dollars(balance) });
  }
  return {
    monthlyPayment: rows[0]?.payment ?? 0,
    months: rows.length, totalInterest: dollars(totalInterest), totalPayments: dollars(totalPayments),
    finalPayment: rows.at(-1)?.payment ?? 0, rows,
  };
}

export function calculateTruckLoan(i: TruckLoanInputs): Outcome<TruckLoanResult> {
  if (![i.truckPrice, i.trailerPrice, i.financedCosts, i.cashCosts, i.downPayment].every(n => cashValid(n, 10_000_000))) return fail("Enter nonnegative prices, costs and down payment, up to $10 million each, with no more than two decimal places.");
  if (!validRate(i.annualRate)) return fail("Enter a fixed annual interest rate from 0% to 100%.");
  if (!validTerm(i.termMonths)) return fail("Enter a whole-number loan term from 1 to 120 months.");
  if (!cashValid(i.extraMonthly, 1_000_000)) return fail("Enter an extra monthly principal payment from $0 to $1 million, with no more than two decimal places.");
  if (!valid(i.monthlyMiles, 0, 1_000_000)) return fail("Enter estimated monthly miles from 0 to 1,000,000.");
  const equipment = cents(i.truckPrice) + cents(i.trailerPrice);
  const financed = equipment + cents(i.financedCosts);
  const down = cents(i.downPayment);
  if (down > financed) return fail("Down payment cannot exceed equipment price plus financed costs. Enter other cash costs separately.");
  const loan = financed - down;
  const closing = down + cents(i.cashCosts);
  const standard = amortize(loan, i.annualRate, i.termMonths, 0);
  const accelerated = amortize(loan, i.annualRate, i.termMonths, cents(i.extraMonthly));
  return { result: {
    equipmentPrice: dollars(equipment), purchaseIncludingCosts: dollars(financed + cents(i.cashCosts)),
    loanAmount: dollars(loan), cashAtClosing: dollars(closing), standard, accelerated,
    interestSaved: dollars(cents(standard.totalInterest) - cents(accelerated.totalInterest)),
    monthsSaved: standard.months - accelerated.months,
    totalCashPaid: dollars(closing + cents(standard.totalPayments)),
    acceleratedCashPaid: dollars(closing + cents(accelerated.totalPayments)),
    paymentPerMile: i.monthlyMiles > 0 ? standard.monthlyPayment / i.monthlyMiles : null,
  }, error: null };
}

export function compareTruckLoan(i: TruckLoanInputs, annualRate: number, termMonths: number): Outcome<{
  alternative: LoanSchedule; monthlyDifference: number; interestDifference: number; totalCashPaid: number;
}> {
  const original = calculateTruckLoan(i);
  if (!original.result) return fail(original.error);
  if (!validRate(annualRate)) return fail("Enter an alternative annual interest rate from 0% to 100%.");
  if (!validTerm(termMonths)) return fail("Enter an alternative whole-number term from 1 to 120 months.");
  const alternative = amortize(cents(original.result.loanAmount), annualRate, termMonths, 0);
  return { result: {
    alternative,
    monthlyDifference: dollars(cents(alternative.monthlyPayment) - cents(original.result.standard.monthlyPayment)),
    interestDifference: dollars(cents(alternative.totalInterest) - cents(original.result.standard.totalInterest)),
    totalCashPaid: dollars(cents(original.result.cashAtClosing) + cents(alternative.totalPayments)),
  }, error: null };
}

export function summarizeLoanYears(rows: PaymentRow[]) {
  const years: { year: number; months: number; payments: number; principal: number; interest: number; balance: number }[] = [];
  for (let start = 0; start < rows.length; start += 12) {
    const slice = rows.slice(start, start + 12);
    const sum = (k: "payment" | "principal" | "interest") => dollars(slice.reduce((total, row) => total + cents(row[k]), 0));
    years.push({ year: years.length + 1, months: slice.length, payments: sum("payment"), principal: sum("principal"), interest: sum("interest"), balance: slice.at(-1)!.balance });
  }
  return years;
}

export function loanScheduleCsv(rows: PaymentRow[]) {
  return ["Month,Payment (USD),Principal (USD),Interest (USD),Remaining balance (USD)", ...rows.map(row => [row.month, row.payment.toFixed(2), row.principal.toFixed(2), row.interest.toFixed(2), row.balance.toFixed(2)].join(","))].join("\r\n");
}
