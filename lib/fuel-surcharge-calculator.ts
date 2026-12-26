export type Rounding = "total" | "cent" | "tenth-cent";
export type BelowBase = "zero" | "signed";
export type ContractInputs = {
  benchmark: number;
  basePrice: number;
  contractMpg: number;
  contractMiles: number;
  rounding: Rounding;
  belowBase: BelowBase;
};
export type ActualInputs = { netDiesel: number; actualMpg: number; allMiles: number };
export type ContractResult = {
  difference: number;
  rawRate: number;
  applicableRate: number;
  total: number;
  floorApplied: boolean;
};
export type ActualResult = {
  gallons: number;
  fuelCost: number;
  fuelCostPerMile: number;
  baseFuelCost: number;
  fuelVariance: number;
  surchargeLessVariance: number;
};
type Outcome<T> = { result: T; error: null } | { result: null; error: string };

export const contractExample: ContractInputs = {
  benchmark: 4.2, basePrice: 1.5, contractMpg: 6,
  contractMiles: 900, rounding: "total", belowBase: "zero",
};
export const actualExample: ActualInputs = { netDiesel: 4.05, actualMpg: 7, allMiles: 1000 };
const within = (value: number, min: number, max: number) => Number.isFinite(value) && value >= min && value <= max;

/** Round half away from zero, correcting small binary floating-point errors. */
export function roundMoney(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  const scaled = Math.abs(value) * factor;
  const rounded = Math.sign(value) * Math.round(scaled + Number.EPSILON * scaled) / factor;
  return rounded === 0 ? 0 : rounded;
}

export function calculateSurcharge(i: ContractInputs): Outcome<ContractResult> {
  if (!within(i.benchmark, 0, 1000) || !within(i.basePrice, 0, 1000)) {
    return { result: null, error: "Enter diesel and base prices between $0 and $1,000 per gallon." };
  }
  if (!within(i.contractMpg, 0.1, 1000)) return { result: null, error: "Contract MPG must be at least 0.1 and no more than 1,000." };
  if (!within(i.contractMiles, 0.01, 1_000_000)) return { result: null, error: "Contract miles must be greater than zero (up to 1,000,000)." };
  if (!["total", "cent", "tenth-cent"].includes(i.rounding) || !["zero", "signed"].includes(i.belowBase)) {
    return { result: null, error: "Choose a valid rounding and below-base rule." };
  }
  const difference = i.benchmark - i.basePrice;
  const rawRate = difference / i.contractMpg;
  const floorApplied = i.belowBase === "zero" && rawRate < 0;
  const rate = floorApplied ? 0 : rawRate;
  const applicableRate = i.rounding === "total" ? rate : roundMoney(rate, i.rounding === "cent" ? 2 : 3);
  return { result: { difference, rawRate, applicableRate, total: roundMoney(applicableRate * i.contractMiles), floorApplied }, error: null };
}

export function compareActualFuel(i: ActualInputs, basePrice: number, expectedSurcharge: number): Outcome<ActualResult> {
  if (!within(i.netDiesel, 0, 1000)) return { result: null, error: "Enter a net diesel price between $0 and $1,000 per gallon." };
  if (!within(i.actualMpg, 0.1, 1000)) return { result: null, error: "Actual MPG must be at least 0.1 and no more than 1,000." };
  if (!within(i.allMiles, 0.01, 1_000_000)) return { result: null, error: "Enter all driven miles greater than zero (up to 1,000,000)." };
  if (!within(basePrice, 0, 1000) || !Number.isFinite(expectedSurcharge)) return { result: null, error: "Complete the contract inputs first." };
  const gallons = i.allMiles / i.actualMpg;
  const fuelCost = gallons * i.netDiesel;
  const baseFuelCost = gallons * basePrice;
  const fuelVariance = gallons * (i.netDiesel - basePrice);
  return { result: { gallons, fuelCost, fuelCostPerMile: i.netDiesel / i.actualMpg, baseFuelCost, fuelVariance, surchargeLessVariance: expectedSurcharge - fuelVariance }, error: null };
}

/** The scenario grid varies only the benchmark, not the contract or actual truck inputs. */
export function benchmarkScenarios(i: ContractInputs) {
  return [-1, -0.5, 0, 0.5, 1].flatMap(delta => {
    const benchmark = roundMoney(i.benchmark + delta, 6);
    if (benchmark < 0 || benchmark > 1000) return [];
    const { result } = calculateSurcharge({ ...i, benchmark });
    return result ? [{ delta, benchmark, rate: result.applicableRate, total: result.total }] : [];
  });
}

export function settlementDifference(expected: number, paid: number | null): Outcome<number | null> {
  if (!Number.isFinite(expected)) return { result: null, error: "Complete the contract inputs first." };
  if (paid === null) return { result: null, error: null };
  if (!within(paid, -10_000_000_000, 10_000_000_000)) return { result: null, error: "Enter a valid signed surcharge payment." };
  return { result: roundMoney(expected - paid), error: null };
}
