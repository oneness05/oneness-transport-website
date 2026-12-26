export type CostInputs = {
  loadedMiles: number;
  emptyMiles: number;
  dieselPrice: number;
  mpg: number;
  truckPayment: number;
  trailerPayment: number;
  insurance: number;
  otherFixed: number;
  driverPay: number;
  maintenancePerMile: number;
  otherPerMile: number;
  feePercent: number;
  marginPercent: number;
  plannedRate: number | null;
};

export const exampleInputs: CostInputs = {
  loadedMiles: 8500,
  emptyMiles: 1500,
  dieselPrice: 4,
  mpg: 7,
  truckPayment: 1800,
  trailerPayment: 700,
  insurance: 1500,
  otherFixed: 600,
  driverPay: 4500,
  maintenancePerMile: 0.25,
  otherPerMile: 0.12,
  feePercent: 2,
  marginPercent: 10,
  plannedRate: 2.5,
};

export type CostResult = {
  totalMiles: number;
  deadheadPercent: number;
  fixedCost: number;
  fuelCost: number;
  maintenanceCost: number;
  otherMileageCost: number;
  totalCost: number;
  costPerMile: number;
  breakEvenRate: number;
  targetRate: number;
  breakEvenRevenue: number;
  targetRevenue: number;
  projection: {
    revenue: number;
    revenueFees: number;
    surplus: number;
    margin: number | null;
  } | null;
};

export function calculateTruckingCost(input: CostInputs):
  { result: CostResult; error: null } | { result: null; error: string } {
  for (const [key, value] of Object.entries(input)) {
    if (key === "plannedRate" && value === null) continue;
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1_000_000_000) {
      return { result: null, error: "Enter a valid number from zero to one billion in each required field." };
    }
  }

  if (input.loadedMiles <= 0) {
    return { result: null, error: "Enter loaded miles greater than zero to calculate a rate per loaded mile." };
  }
  if (input.mpg <= 0) {
    return { result: null, error: "Fuel economy (MPG) must be greater than zero." };
  }
  if (input.feePercent + input.marginPercent >= 100) {
    return { result: null, error: "Revenue fee and target profit percentages must add up to less than 100%." };
  }

  const totalMiles = input.loadedMiles + input.emptyMiles;
  const fixedCost = input.truckPayment + input.trailerPayment + input.insurance + input.otherFixed + input.driverPay;
  const fuelCost = (totalMiles / input.mpg) * input.dieselPrice;
  const maintenanceCost = totalMiles * input.maintenancePerMile;
  const otherMileageCost = totalMiles * input.otherPerMile;
  const totalCost = fixedCost + fuelCost + maintenanceCost + otherMileageCost;
  const fee = input.feePercent / 100;
  const desiredMargin = input.marginPercent / 100;
  const breakEvenRevenue = totalCost / (1 - fee);
  const targetRevenue = totalCost / (1 - fee - desiredMargin);
  const revenue = input.plannedRate === null ? null : input.loadedMiles * input.plannedRate;
  const projection = revenue === null ? null : {
    revenue,
    revenueFees: revenue * fee,
    surplus: revenue - revenue * fee - totalCost,
    margin: revenue > 0 ? ((revenue - revenue * fee - totalCost) / revenue) * 100 : null,
  };
  const result: CostResult = {
    totalMiles,
    deadheadPercent: input.emptyMiles / totalMiles * 100,
    fixedCost,
    fuelCost,
    maintenanceCost,
    otherMileageCost,
    totalCost,
    costPerMile: totalCost / totalMiles,
    breakEvenRate: breakEvenRevenue / input.loadedMiles,
    targetRate: targetRevenue / input.loadedMiles,
    breakEvenRevenue,
    targetRevenue,
    projection,
  };

  if (!Object.values(result).filter((v): v is number => typeof v === "number").every(Number.isFinite) ||
      (projection && !Object.values(projection).filter((v): v is number => typeof v === "number").every(Number.isFinite))) {
    return { result: null, error: "These inputs exceed the calculator range. Please enter smaller values." };
  }
  return { result, error: null };
}

// Round a minimum rate upward to cents, with tolerance for floating-point noise.
export function roundRateUp(rate: number): number {
  if (rate === 0) return 0;
  const cents = rate * 100;
  const nearest = Math.round(cents);
  return (nearest > 0 && Math.abs(cents - nearest) < 1e-8 ? nearest : Math.ceil(cents)) / 100;
}
