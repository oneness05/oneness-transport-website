import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTruckLoan, compareTruckLoan, summarizeLoanYears, loanScheduleCsv, truckLoanExample, loanComparisonExample } from '../lib/truck-payment-calculator.ts';
const money = x => Math.round(x * 100);
const close = (a,b) => assert.ok(Math.abs(a-b)<1e-7, a+' != '+b);
function checkLedger(schedule, amount) {
 let balance=money(amount), paid=0, interest=0;
 for (const [index,row] of schedule.rows.entries()) {
  assert.equal(row.month,index+1);assert.ok(row.principal>0);assert.ok(row.interest>=0);
  assert.equal(money(row.interest)+money(row.principal),money(row.payment));
  balance-=money(row.principal);paid+=money(row.payment);interest+=money(row.interest);
  assert.equal(balance,money(row.balance));assert.ok(balance>=0);
 }
 assert.equal(balance,0);assert.equal(paid,money(schedule.totalPayments));assert.equal(interest,money(schedule.totalInterest));assert.equal(paid-interest,money(amount));assert.equal(schedule.rows.length,schedule.months);
 if(schedule.rows.length){assert.equal(schedule.rows[0].payment,schedule.monthlyPayment);assert.equal(schedule.rows.at(-1).payment,schedule.finalPayment);}
}
test('example loan: equipment, financed costs, down payment, cash costs and 60-month ledger',()=>{
 const r=calculateTruckLoan(truckLoanExample).result;
 assert.equal(r.equipmentPrice,130000);assert.equal(r.purchaseIncludingCosts,136000);assert.equal(r.loanAmount,110000);assert.equal(r.cashAtClosing,26000);
 assert.equal(r.standard.monthlyPayment,2230.40);assert.equal(r.standard.totalInterest,23824.21);assert.equal(r.standard.totalPayments,133824.21);assert.equal(r.totalCashPaid,159824.21);close(r.paymentPerMile,.22304);
 assert.equal(r.standard.rows[0].interest,733.33);assert.equal(r.standard.rows[0].principal,1497.07);assert.equal(r.standard.months,60);
 checkLedger(r.standard,r.loanAmount);checkLedger(r.accelerated,r.loanAmount);
});
test('extra principal reduces months and modeled interest; ending payment is capped',()=>{
 const r=calculateTruckLoan(truckLoanExample).result;
 assert.equal(r.accelerated.monthlyPayment,2480.4);assert.equal(r.accelerated.months,53);assert.equal(r.accelerated.totalInterest,20835.99);
 assert.equal(r.interestSaved,2988.22);assert.equal(r.monthsSaved,7);assert.equal(r.acceleratedCashPaid,156835.99);
});
test('alternative compares equal principal and closing costs with no extra principal',()=>{
 const a=loanComparisonExample;const r=compareTruckLoan(truckLoanExample,a.annualRate,a.termMonths).result;
 assert.equal(r.alternative.monthlyPayment,1928.66);assert.equal(r.monthlyDifference,-301.74);assert.equal(r.interestDifference,5039);assert.equal(r.totalCashPaid,164863.21);checkLedger(r.alternative,110000);
 const same=compareTruckLoan(truckLoanExample,8,60).result;assert.equal(same.monthlyDifference,0);assert.equal(same.interestDifference,0);
});
test('zero interest: no divide by zero, final payment absorbs cent rounding',()=>{
 const r=calculateTruckLoan({...truckLoanExample,annualRate:0,termMonths:3,extraMonthly:0}).result;
 assert.equal(r.standard.totalInterest,0);assert.equal(r.standard.monthlyPayment,36666.67);assert.equal(r.standard.finalPayment,36666.66);assert.equal(r.totalCashPaid,136000);
 checkLedger(r.standard,r.loanAmount);
});
test('cash purchase: no loan, no payments, no interest, closing includes all cash costs',()=>{
 const r=calculateTruckLoan({...truckLoanExample,downPayment:135000}).result;
 assert.equal(r.loanAmount,0);assert.equal(r.cashAtClosing,136000);assert.equal(r.totalCashPaid,136000);assert.equal(r.standard.months,0);assert.deepEqual(r.standard.rows,[]);assert.equal(r.standard.monthlyPayment,0);assert.equal(r.interestSaved,0);
 assert.equal(compareTruckLoan({...truckLoanExample,downPayment:135000},8,72).result.interestDifference,0);
});
test('one-month payoff, extra payment greater than balance, no mileage',()=>{
 const r=calculateTruckLoan({...truckLoanExample,termMonths:1,extraMonthly:500000,monthlyMiles:0}).result;
 assert.equal(r.standard.months,1);assert.equal(r.standard.monthlyPayment,110733.33);assert.equal(r.accelerated.monthlyPayment,r.standard.monthlyPayment);assert.equal(r.interestSaved,0);assert.equal(r.paymentPerMile,null);checkLedger(r.standard,r.loanAmount);
 const p=calculateTruckLoan({...truckLoanExample,extraMonthly:500000}).result;assert.equal(p.accelerated.months,1);assert.equal(p.accelerated.totalInterest,733.33);checkLedger(p.accelerated,p.loanAmount);
});
test('zero extra payments yield identical schedules and savings of zero',()=>{
 const r=calculateTruckLoan({...truckLoanExample,extraMonthly:0}).result;
 assert.deepEqual(r.standard,r.accelerated);assert.equal(r.interestSaved,0);assert.equal(r.monthsSaved,0);
});
test('reject invalid inputs, fractional terms, sub-cent currency and excess down payment',()=>{
 for(const edit of [{truckPrice:-1},{trailerPrice:NaN},{financedCosts:Infinity},{cashCosts:1.005},{downPayment:135001},{annualRate:-1},{annualRate:101},{termMonths:0},{termMonths:60.5},{termMonths:121},{extraMonthly:-1},{monthlyMiles:-1}])
  assert.equal(calculateTruckLoan({...truckLoanExample,...edit}).result,null);
 assert.equal(compareTruckLoan(truckLoanExample,NaN,60).result,null);assert.equal(compareTruckLoan(truckLoanExample,8,12.5).result,null);
});
test('year summaries and CSV exactly reconcile to the payment ledger',()=>{
 const r=calculateTruckLoan(truckLoanExample).result;
 const years=summarizeLoanYears(r.accelerated.rows);assert.equal(years.length,5);assert.equal(years.at(-1).months,5);assert.equal(years.at(-1).balance,0);
 assert.equal(years.reduce((s,y)=>s+money(y.interest),0),money(r.accelerated.totalInterest));
 assert.equal(years.reduce((s,y)=>s+money(y.payments),0),money(r.accelerated.totalPayments));
 const csv=loanScheduleCsv(r.standard.rows);assert.equal(csv.split('\r\n').length,61);assert.match(csv,/^Month,Payment \(USD\),Principal/);assert.match(csv,/60,2230\.61,2215\.84,14\.77,0\.00$/);
 assert.deepEqual(summarizeLoanYears([]),[]);
});
test('ledger and payoff invariants over tiny and large principals, rates and terms',()=>{
 for(const amount of [.01,.49,1,100,10000,9999999.99]) for(const annualRate of [0,.00001,8,100]) for(const termMonths of [1,12,60,120]){
  const r=calculateTruckLoan({truckPrice:amount,trailerPrice:0,financedCosts:0,cashCosts:0,downPayment:0,annualRate,termMonths,extraMonthly:25,monthlyMiles:1}).result;
  checkLedger(r.standard,r.loanAmount);checkLedger(r.accelerated,r.loanAmount);
  assert.ok(r.standard.months<=termMonths);assert.ok(r.accelerated.months<=r.standard.months);assert.ok(r.interestSaved>=0);
 }
});
