export type TripInputs = {
  loadedMiles: number;
  emptyMiles: number;
  tripDays: number;
  linehaul: number;
  fuelSurcharge: number;
  accessorials: number;
  dieselPrice: number;
  mpg: number;
  maintenancePerMile: number;
  otherPerMile: number;
  tolls: number;
  otherTripCosts: number;
  overheadPerDay: number;
  driverPayPerDay: number;
  feePercent: number;
  marginPercent: number;
};

export type TripResult = {
  totalMiles: number;
  deadheadPercent: number;
  gallons: number;
  revenue: number;
  fuel: number;
  maintenance: number;
  otherMileage: number;
  overhead: number;
  driverPay: number;
  directCosts: number;
  operatingCosts: number;
  fees: number;
  totalExpenses: number;
  profit: number;
  profitMargin: number | null;
  profitPerDay: number;
  profitPerTotalMile: number;
  revenuePerLoadedMile: number;
  revenuePerTotalMile: number;
  breakEvenRevenue: number;
  breakEvenRate: number;
  targetRevenue: number;
  targetRate: number;
  targetLinehaul: number;
};

export const tripExample: TripInputs = {
  loadedMiles: 900,
  emptyMiles: 100,
  tripDays: 2.5,
  linehaul: 2200,
  fuelSurcharge: 300,
  accessorials: 100,
  dieselPrice: 4,
  mpg: 7,
  maintenancePerMile: 0.25,
  otherPerMile: 0.08,
  tolls: 65,
  otherTripCosts: 40,
  overheadPerDay: 120,
  driverPayPerDay: 250,
  feePercent: 2,
  marginPercent: 15,
};

type Outcome = { result: TripResult; error: null } | { result: null; error: string };

export function calculateTripProfit(i: TripInputs): Outcome {
  for (const value of Object.values(i)) {
    if (!Number.isFinite(value) || value < 0 || value > 1_000_000_000) {
      return { result: null, error: "Enter a valid number between zero and one billion for every field." };
    }
  }
  if (i.loadedMiles <= 0) return { result: null, error: "Loaded miles must be greater than zero." };
  if (i.tripDays <= 0) return { result: null, error: "Trip days must be greater than zero." };
  if (i.mpg <= 0) return { result: null, error: "Fuel economy (MPG) must be greater than zero." };
  if (i.feePercent + i.marginPercent >= 100) {
    return { result: null, error: "The revenue fee and target margin must total less than 100%." };
  }
  const totalMiles = i.loadedMiles + i.emptyMiles;
  const gallons = totalMiles / i.mpg;
  const revenue = i.linehaul + i.fuelSurcharge + i.accessorials;
  const fuel = gallons * i.dieselPrice;
  const maintenance = totalMiles * i.maintenancePerMile;
  const otherMileage = totalMiles * i.otherPerMile;
  const overhead = i.tripDays * i.overheadPerDay;
  const driverPay = i.tripDays * i.driverPayPerDay;
  const directCosts = i.tolls + i.otherTripCosts;
  const operatingCosts = fuel + maintenance + otherMileage + overhead + driverPay + directCosts;
  const feeFraction = i.feePercent / 100;
  const fees = revenue * feeFraction;
  const totalExpenses = operatingCosts + fees;
  const profit = revenue - totalExpenses;
  const breakEvenRevenue = operatingCosts / (1 - feeFraction);
  const targetRevenue = operatingCosts / (1 - feeFraction - i.marginPercent / 100);
  const result: TripResult = {
    totalMiles, deadheadPercent: i.emptyMiles / totalMiles * 100,
    gallons, revenue, fuel, maintenance, otherMileage, overhead, driverPay,
    directCosts, operatingCosts, fees, totalExpenses, profit,
    profitMargin: revenue > 0 ? profit / revenue * 100 : null,
    profitPerDay: profit / i.tripDays,
    profitPerTotalMile: profit / totalMiles,
    revenuePerLoadedMile: revenue / i.loadedMiles,
    revenuePerTotalMile: revenue / totalMiles,
    breakEvenRevenue, breakEvenRate: breakEvenRevenue / i.loadedMiles,
    targetRevenue, targetRate: targetRevenue / i.loadedMiles,
    targetLinehaul: Math.max(0, targetRevenue - i.fuelSurcharge - i.accessorials),
  };
  if (Object.values(result).some((value) => value !== null && !Number.isFinite(value))) {
    return { result: null, error: "The inputs produce a result outside the supported range. Check the values." };
  }
  return { result, error: null };
}

// Minimum required rates and revenue are rounded UP to cents.
export function roundMinimum(value: number) {
  return Math.ceil(value * 100 - Math.min(value * 100 * Number.EPSILON * 2, 1e-8)) / 100;
}
