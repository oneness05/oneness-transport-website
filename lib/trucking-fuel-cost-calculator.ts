export type FuelInputs = {
  loadedMiles: number;
  emptyMiles: number;
  loadedMpg: number;
  emptyMpg: number;
  idleHours: number;
  idleGallonsPerHour: number;
  pumpPrice: number;
  discount: number;
  defPercent: number;
  defPrice: number;
  fuelFees: number;
};

export const fuelExample: FuelInputs = {
  loadedMiles: 800, emptyMiles: 200, loadedMpg: 7, emptyMpg: 8,
  idleHours: 5, idleGallonsPerHour: 0.8,
  pumpPrice: 4.5, discount: 0.3, defPercent: 3, defPrice: 4, fuelFees: 3,
};
export const fuelComparisonExample = { netPrice: 4, loadedMpg: 7.5, emptyMpg: 8.5, tripsPerMonth: 8 };
export type FuelResult = {
  totalMiles: number; loadedGallons: number; emptyGallons: number; idleGallons: number;
  totalGallons: number; drivingMpg: number | null; overallMpg: number | null;
  netPrice: number; retailDieselCost: number; dieselCost: number; discountSavings: number;
  loadedFuelCost: number; emptyFuelCost: number; idleFuelCost: number;
  defGallons: number; defCost: number; fees: number; totalCost: number;
  fuelCostPerMile: number | null; totalCostPerMile: number | null; totalCostPerLoadedMile: number | null;
  extraCostPerTenCents: number;
};
type Outcome<T> = { result: T; error: null } | { result: null; error: string };
const inRange = (value: number, min: number, max: number) => Number.isFinite(value) && value >= min && value <= max;
const invalid = (error: string) => ({ result: null, error } as const);
export function calculateFuel(i: FuelInputs): Outcome<FuelResult> {
  if (![i.loadedMiles, i.emptyMiles].every(n => inRange(n, 0, 1_000_000))) return invalid("Enter loaded and empty miles between 0 and 1,000,000.");
  if (![i.loadedMpg, i.emptyMpg].every(n => inRange(n, 0.1, 1000))) return invalid("Enter loaded and empty fuel economy between 0.1 and 1,000 MPG.");
  if (!inRange(i.idleHours, 0, 10000) || !inRange(i.idleGallonsPerHour, 0, 100)) return invalid("Enter idling hours from 0 to 10,000 and idle fuel burn from 0 to 100 gallons/hour.");
  if (!inRange(i.pumpPrice, 0, 1000)) return invalid("Enter a diesel pump price between $0 and $1,000 per gallon.");
  if (!inRange(i.discount, 0, i.pumpPrice)) return invalid("The per-gallon discount must be nonnegative and cannot exceed the pump price.");
  if (!inRange(i.defPercent, 0, 100) || !inRange(i.defPrice, 0, 1000)) return invalid("Enter a DEF usage percentage between 0 and 100% and a DEF price from $0 to $1,000/gallon.");
  if (!inRange(i.fuelFees, 0, 1_000_000)) return invalid("Enter fuel-related fees between $0 and $1,000,000.");
  const totalMiles = i.loadedMiles + i.emptyMiles;
  const loadedGallons = i.loadedMiles / i.loadedMpg;
  const emptyGallons = i.emptyMiles / i.emptyMpg;
  const idleGallons = i.idleHours * i.idleGallonsPerHour;
  const drivingGallons = loadedGallons + emptyGallons;
  const totalGallons = drivingGallons + idleGallons;
  const netPrice = i.pumpPrice - i.discount;
  const dieselCost = totalGallons * netPrice;
  const retailDieselCost = totalGallons * i.pumpPrice;
  const defGallons = totalGallons * i.defPercent / 100;
  const defCost = defGallons * i.defPrice;
  const totalCost = dieselCost + defCost + i.fuelFees;
  return { result: {
    totalMiles, loadedGallons, emptyGallons, idleGallons, totalGallons,
    drivingMpg: drivingGallons > 0 ? totalMiles / drivingGallons : null,
    overallMpg: totalMiles > 0 && totalGallons > 0 ? totalMiles / totalGallons : null,
    netPrice, retailDieselCost, dieselCost, discountSavings: totalGallons * i.discount,
    loadedFuelCost: loadedGallons * netPrice, emptyFuelCost: emptyGallons * netPrice, idleFuelCost: idleGallons * netPrice,
    defGallons, defCost, fees: i.fuelFees, totalCost,
    fuelCostPerMile: totalMiles > 0 ? dieselCost / totalMiles : null,
    totalCostPerMile: totalMiles > 0 ? totalCost / totalMiles : null,
    totalCostPerLoadedMile: i.loadedMiles > 0 ? totalCost / i.loadedMiles : null,
    extraCostPerTenCents: totalGallons * 0.1,
  }, error: null };
}
export function compareFuel(i: FuelInputs, netPrice: number, loadedMpg: number, emptyMpg: number, tripsPerMonth: number): Outcome<{
  alternative: FuelResult; savings: number; gallonsSaved: number; monthlySavings: number; monthlyCurrent: number; monthlyAlternative: number;
}> {
  const original = calculateFuel(i);
  if (!original.result) return invalid(original.error);
  if (!inRange(netPrice, 0, 1000)) return invalid("Enter a valid alternative net diesel price between $0 and $1,000.");
  if (!inRange(tripsPerMonth, 0, 10000)) return invalid("Enter equivalent trips per month between 0 and 10,000.");
  const next = calculateFuel({ ...i, pumpPrice: netPrice, discount: 0, loadedMpg, emptyMpg });
  if (!next.result) return invalid(next.error);
  const savings = original.result.totalCost - next.result.totalCost;
  return { result: { alternative: next.result, savings, gallonsSaved: original.result.totalGallons - next.result.totalGallons,
    monthlySavings: savings * tripsPerMonth, monthlyCurrent: original.result.totalCost * tripsPerMonth, monthlyAlternative: next.result.totalCost * tripsPerMonth,
  }, error: null };
}
export function fuelPriceScenarios(i: FuelInputs) {
  const { result } = calculateFuel(i);
  if (!result) return [];
  const current = result.netPrice;
  const prices = [...new Set([Math.max(0, current - 0.5), Math.max(0, current - 0.25), current, Math.min(1000, current + 0.25), Math.min(1000, current + 0.5)])].sort((a,b) => a-b);
  return prices.map(price => ({ price, totalCost: result.totalGallons * price + result.defCost + result.fees, current: price === current }));
}

// Quick trip estimator for any gasoline or diesel vehicle (US gallons).
export type QuickFuelUnits = "us" | "metric";
export type QuickFuelInputs = { distance: number; efficiency: number; price: number; roundTrip: boolean; units: QuickFuelUnits };
export const quickFuelExample: QuickFuelInputs = { distance: 300, efficiency: 25, price: 3.5, roundTrip: false, units: "us" };
const KM_PER_MILE = 1.609344;
const LITERS_PER_GALLON = 3.785411784;
const MPG_TO_L_PER_100KM = 100 * LITERS_PER_GALLON / KM_PER_MILE;

export function calculateQuickFuel(i: QuickFuelInputs): Outcome<{
  totalDistance: number; fuelVolume: number; fuelCost: number; costPerDistance: number | null;
}> {
  if (i.units !== "us" && i.units !== "metric") return invalid("Select US or metric units.");
  if (!inRange(i.distance, 0, 10_000_000)) return invalid("Enter a valid trip distance of zero or more (up to 10,000,000).");
  if (!inRange(i.efficiency, 0.001, 100_000)) return invalid("Enter a fuel economy greater than zero (0.001–100,000).");
  if (!inRange(i.price, 0, 100_000)) return invalid("Enter a valid nonnegative fuel price (up to 100,000).");
  const totalDistance = i.distance * (i.roundTrip ? 2 : 1);
  const fuelVolume = i.units === "us" ? totalDistance / i.efficiency : totalDistance * i.efficiency / 100;
  return { result: { totalDistance, fuelVolume, fuelCost: fuelVolume * i.price,
    costPerDistance: totalDistance > 0 ? fuelVolume * i.price / totalDistance : null }, error: null };
}

export type QuickFuelField = "distance" | "efficiency" | "price";
export function convertQuickFuelValue(value: number, field: QuickFuelField, from: QuickFuelUnits, to: QuickFuelUnits) {
  if (from === to || !Number.isFinite(value) || value < 0) return value;
  if (field === "efficiency") return value > 0 ? MPG_TO_L_PER_100KM / value : value;
  if (field === "distance") return to === "metric" ? value * KM_PER_MILE : value / KM_PER_MILE;
  return to === "metric" ? value / LITERS_PER_GALLON : value * LITERS_PER_GALLON;
}
