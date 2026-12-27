export type DeadheadInputs = {
  pickupMiles: number;
  loadedMiles: number;
  repositionMiles: number;
  grossRevenue: number;
  dieselPrice: number;
  emptyMpg: number;
  loadedMpg: number;
  nonFuelPerMile: number;
  fixedTripCosts: number;
  otherTripCosts: number;
  feePercent: number;
};

export const deadheadExample: DeadheadInputs = {
  pickupMiles: 80,
  loadedMiles: 800,
  repositionMiles: 120,
  grossRevenue: 2000,
  dieselPrice: 4.2,
  emptyMpg: 8.4,
  loadedMpg: 7,
  nonFuelPerMile: 0.35,
  fixedTripCosts: 350,
  otherTripCosts: 50,
  feePercent: 2,
};

export const alternateExample = { emptyMiles: 100, grossRevenue: 1920 };

export type DeadheadResult = {
  emptyMiles: number;
  totalMiles: number;
  emptyPercent: number | null;
  emptyGallons: number;
  loadedGallons: number;
  emptyFuel: number;
  loadedFuel: number;
  emptyNonFuel: number;
  loadedNonFuel: number;
  emptyCostPerMile: number;
  emptyMileageCost: number;
  pickupCost: number;
  repositionCost: number;
  loadedMileageCost: number;
  operatingCosts: number;
  revenueFees: number;
  totalCosts: number;
  profit: number;
  profitMargin: number | null;
  grossRateLoaded: number | null;
  grossRateAll: number | null;
  breakEvenRevenue: number;
  breakEvenLoadedRate: number | null;
  extraRevenueForEmptyMiles: number;
  profitWithoutEmptyMiles: number;
};

export type Outcome<T> = { result: T; error: null } | { result: null; error: string };
const inRange = (x: number, min: number, max: number) => Number.isFinite(x) && x >= min && x <= max;

export function calculateDeadhead(i: DeadheadInputs): Outcome<DeadheadResult> {
  if (![i.pickupMiles, i.loadedMiles, i.repositionMiles].every(x => inRange(x, 0, 1_000_000))) {
    return { result: null, error: "Enter valid loaded and empty miles between 0 and 1,000,000 per field." };
  }
  if (!inRange(i.grossRevenue, 0, 100_000_000)) return { result: null, error: "Enter gross revenue between $0 and $100,000,000." };
  if (!inRange(i.dieselPrice, 0, 1000)) return { result: null, error: "Enter a valid diesel price between $0 and $1,000 per gallon." };
  if (![i.emptyMpg, i.loadedMpg].every(x => inRange(x, 0.1, 1000))) return { result: null, error: "Fuel economy must be between 0.1 and 1,000 MPG for both empty and loaded miles." };
  if (!inRange(i.nonFuelPerMile, 0, 1000)) return { result: null, error: "Enter a non-fuel mileage cost between $0 and $1,000 per mile." };
  if (![i.fixedTripCosts, i.otherTripCosts].every(x => inRange(x, 0, 100_000_000))) return { result: null, error: "Enter nonnegative fixed and other trip costs up to $100,000,000." };
  if (!inRange(i.feePercent, 0, 99.99)) return { result: null, error: "Enter a revenue fee percentage between 0 and 99.99%." };

  const emptyMiles = i.pickupMiles + i.repositionMiles;
  const totalMiles = emptyMiles + i.loadedMiles;
  const emptyGallons = emptyMiles / i.emptyMpg;
  const loadedGallons = i.loadedMiles / i.loadedMpg;
  const emptyFuel = emptyGallons * i.dieselPrice;
  const loadedFuel = loadedGallons * i.dieselPrice;
  const emptyNonFuel = emptyMiles * i.nonFuelPerMile;
  const loadedNonFuel = i.loadedMiles * i.nonFuelPerMile;
  const emptyCostPerMile = i.dieselPrice / i.emptyMpg + i.nonFuelPerMile;
  const emptyMileageCost = emptyFuel + emptyNonFuel;
  const loadedMileageCost = loadedFuel + loadedNonFuel;
  const operatingCosts = emptyMileageCost + loadedMileageCost + i.fixedTripCosts + i.otherTripCosts;
  const fee = i.feePercent / 100;
  const revenueFees = i.grossRevenue * fee;
  const totalCosts = operatingCosts + revenueFees;
  const profit = i.grossRevenue - totalCosts;
  const breakEvenRevenue = operatingCosts / (1 - fee);
  const result: DeadheadResult = {
    emptyMiles, totalMiles, emptyPercent: totalMiles > 0 ? emptyMiles / totalMiles * 100 : null,
    emptyGallons, loadedGallons, emptyFuel, loadedFuel, emptyNonFuel, loadedNonFuel,
    emptyCostPerMile, emptyMileageCost, pickupCost: i.pickupMiles * emptyCostPerMile,
    repositionCost: i.repositionMiles * emptyCostPerMile, loadedMileageCost, operatingCosts,
    revenueFees, totalCosts, profit, profitMargin: i.grossRevenue > 0 ? profit / i.grossRevenue * 100 : null,
    grossRateLoaded: i.loadedMiles > 0 ? i.grossRevenue / i.loadedMiles : null,
    grossRateAll: totalMiles > 0 ? i.grossRevenue / totalMiles : null,
    breakEvenRevenue, breakEvenLoadedRate: i.loadedMiles > 0 ? breakEvenRevenue / i.loadedMiles : null,
    extraRevenueForEmptyMiles: emptyMileageCost / (1 - fee),
    profitWithoutEmptyMiles: profit + emptyMileageCost,
  };
  if (Object.values(result).some(x => x !== null && !Number.isFinite(x))) return { result: null, error: "These inputs are outside the supported calculation range." };
  return { result, error: null };
}

/** Change only combined empty miles and (optionally) gross revenue. Loaded miles and all other costs remain fixed. */
export function compareDeadhead(i: DeadheadInputs, emptyMiles: number, grossRevenue: number): Outcome<{ alternative: DeadheadResult; profitDifference: number; mileageCostSavings: number; minimumMatchingRevenue: number }> {
  const original = calculateDeadhead(i);
  if (!original.result) return { result: null, error: original.error };
  if (!inRange(emptyMiles, 0, 2_000_000)) return { result: null, error: "Enter combined alternative empty miles between 0 and 2,000,000." };
  // Split only as needed to satisfy the same individual-distance bounds; the model uses their sum.
  const pickupMiles = Math.min(emptyMiles, 1_000_000);
  const repositionMiles = emptyMiles - pickupMiles;
  const alternate = calculateDeadhead({ ...i, pickupMiles, repositionMiles, grossRevenue });
  if (!alternate.result) return { result: null, error: alternate.error };
  const minimumMatchingRevenue = Math.max(0, (original.result.profit + alternate.result.operatingCosts) / (1 - i.feePercent / 100));
  return { result: {
    alternative: alternate.result,
    profitDifference: alternate.result.profit - original.result.profit,
    mileageCostSavings: original.result.emptyMileageCost - alternate.result.emptyMileageCost,
    minimumMatchingRevenue,
  }, error: null };
}

export function deadheadScenarios(i: DeadheadInputs) {
  const base = calculateDeadhead(i);
  if (!base.result) return [];
  const current = base.result.emptyMiles;
  const miles = [...new Set([0, Math.max(0, current - 100), Math.max(0, current - 50), current, Math.min(2_000_000, current + 50), Math.min(2_000_000, current + 100)])].sort((a, b) => a - b);
  return miles.flatMap(emptyMiles => {
    const { result } = compareDeadhead(i, emptyMiles, i.grossRevenue);
    return result ? [{ emptyMiles, cost: result.alternative.emptyMileageCost, profit: result.alternative.profit, current: emptyMiles === current }] : [];
  });
}

/** Round required gross revenue upward to cents, correcting binary floating point noise at exact cents. */
export function roundRequiredRevenue(value: number) {
  return Math.ceil(value * 100 - Math.min(value * 100 * Number.EPSILON * 2, 1e-8)) / 100;
}
