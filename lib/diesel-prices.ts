// EIA weekly retail diesel data via USDA Open Ag Transport Data, retrieved 2026-12-27.
// Order: US, East Coast, New England, Central Atlantic, Lower Atlantic, Midwest, Gulf Coast, Rocky Mountains, West Coast, West Coast exc California, California.
const snapshotRows: [string, ...number[]][] = [
  ["2025-12-22", 3.544, 3.674, 4.047, 3.892, 3.557, 3.483, 3.214, 3.304, 4.205, 3.766, 4.711],
  ["2025-12-29", 3.5, 3.645, 4.035, 3.875, 3.522, 3.424, 3.184, 3.233, 4.156, 3.719, 4.66],
  ["2026-01-05", 3.477, 3.63, 4.024, 3.872, 3.502, 3.387, 3.172, 3.222, 4.128, 3.683, 4.641],
  ["2026-01-12", 3.459, 3.613, 4.01, 3.858, 3.484, 3.365, 3.16, 3.185, 4.11, 3.674, 4.613],
  ["2026-01-19", 3.53, 3.653, 4.007, 3.843, 3.548, 3.445, 3.248, 3.246, 4.189, 3.782, 4.658],
  ["2026-01-26", 3.624, 3.694, 4.019, 3.876, 3.591, 3.579, 3.325, 3.367, 4.301, 3.944, 4.712],
  ["2026-02-02", 3.681, 3.763, 4.235, 3.988, 3.628, 3.625, 3.379, 3.419, 4.377, 3.982, 4.83],
  ["2026-02-09", 3.688, 3.756, 4.236, 4.021, 3.605, 3.636, 3.377, 3.539, 4.376, 3.969, 4.845],
  ["2026-02-16", 3.711, 3.763, 4.215, 4.03, 3.612, 3.664, 3.412, 3.607, 4.383, 3.97, 4.86],
  ["2026-02-23", 3.809, 3.843, 4.201, 4.104, 3.708, 3.798, 3.489, 3.683, 4.465, 4.05, 4.944],
  ["2026-03-02", 3.897, 3.924, 4.314, 4.122, 3.808, 3.888, 3.598, 3.737, 4.534, 4.138, 4.99],
  ["2026-03-09", 4.859, 4.901, 4.97, 4.94, 4.88, 4.801, 4.627, 4.397, 5.556, 5.088, 6.096],
  ["2026-03-16", 5.071, 5.105, 5.236, 5.196, 5.057, 4.97, 4.835, 4.796, 5.856, 5.36, 6.428],
  ["2026-03-23", 5.375, 5.48, 5.759, 5.629, 5.395, 5.16, 5.134, 5.174, 6.31, 5.826, 6.87],
  ["2026-03-30", 5.401, 5.535, 5.825, 5.834, 5.394, 5.105, 5.105, 5.27, 6.596, 6.056, 7.219],
  ["2026-04-06", 5.643, 5.74, 5.997, 5.98, 5.624, 5.304, 5.415, 5.412, 6.924, 6.366, 7.567],
  ["2026-04-13", 5.608, 5.674, 6.024, 5.996, 5.518, 5.382, 5.31, 5.256, 6.822, 6.183, 7.559],
  ["2026-04-20", 5.403, 5.494, 5.862, 5.924, 5.297, 5.165, 5.069, 5.213, 6.62, 6.01, 7.325],
  ["2026-04-27", 5.351, 5.425, 5.834, 5.843, 5.229, 5.131, 5.012, 5.27, 6.53, 5.926, 7.228],
  ["2026-05-04", 5.64, 5.504, 5.863, 5.873, 5.331, 5.742, 5.178, 5.517, 6.631, 6.0, 7.36],
  ["2026-05-11", 5.639, 5.465, 5.849, 5.863, 5.278, 5.815, 5.152, 5.491, 6.562, 5.905, 7.321],
  ["2026-05-18", 5.596, 5.42, 5.808, 5.819, 5.231, 5.749, 5.122, 5.549, 6.524, 5.92, 7.222],
  ["2026-05-25", 5.523, 5.394, 5.799, 5.81, 5.201, 5.623, 5.045, 5.493, 6.5, 5.909, 7.182],
  ["2026-06-01", 5.35, 5.237, 5.731, 5.694, 5.016, 5.392, 4.9, 5.331, 6.398, 5.832, 7.051],
  ["2026-06-08", 5.21, 5.149, 5.626, 5.568, 4.943, 5.182, 4.786, 5.2, 6.289, 5.725, 6.94],
  ["2026-06-15", 5.059, 5.048, 5.508, 5.503, 4.831, 5.011, 4.646, 5.019, 6.074, 5.519, 6.713],
  ["2026-06-22", 4.832, 4.886, 5.371, 5.368, 4.657, 4.751, 4.415, 4.795, 5.809, 5.238, 6.468],
  ["2026-06-29", 4.668, 4.758, 5.248, 5.19, 4.547, 4.583, 4.283, 4.602, 5.528, 4.962, 6.18],
  ["2026-07-06", 4.578, 4.694, 5.22, 5.146, 4.477, 4.458, 4.225, 4.484, 5.425, 4.864, 6.073],
  ["2026-07-13", 4.796, 4.894, 5.189, 5.204, 4.748, 4.659, 4.546, 4.6, 5.55, 5.052, 6.126],
  ["2026-07-20", 5.134, 5.194, 5.399, 5.37, 5.107, 4.988, 4.942, 4.935, 5.877, 5.362, 6.471],
  ["2026-07-27", 5.313, 5.354, 5.518, 5.579, 5.255, 5.196, 5.087, 5.141, 6.067, 5.545, 6.67],
  ["2026-08-03", 5.348, 5.299, 5.549, 5.587, 5.168, 5.262, 5.141, 5.285, 6.13, 5.623, 6.716],
  ["2026-08-10", 5.257, 5.193, 5.514, 5.535, 5.034, 5.181, 5.044, 5.271, 6.033, 5.526, 6.618],
  ["2026-08-17", 5.454, 5.34, 5.545, 5.652, 5.204, 5.435, 5.237, 5.427, 6.203, 5.699, 6.785],
  ["2026-08-24", 5.652, 5.498, 5.716, 5.84, 5.35, 5.636, 5.481, 5.537, 6.407, 5.859, 7.04],
  ["2026-08-31", 5.599, 5.448, 5.736, 5.838, 5.276, 5.571, 5.36, 5.555, 6.497, 5.872, 7.218],
  ["2026-09-07", 5.967, 5.744, 5.99, 6.051, 5.605, 5.946, 5.754, 5.805, 6.987, 6.314, 7.764],
  ["2026-09-14", 6.285, 6.158, 6.202, 6.312, 6.096, 6.25, 6.027, 6.066, 7.25, 6.566, 8.039],
  ["2026-09-21", 6.529, 6.268, 6.517, 6.546, 6.139, 6.68, 6.177, 6.34, 7.456, 6.791, 8.246],
  ["2026-09-28", 6.382, 6.137, 6.51, 6.531, 5.953, 6.526, 5.955, 6.407, 7.357, 6.643, 8.181],
  ["2026-10-05", 6.199, 5.951, 6.476, 6.485, 5.699, 6.286, 5.819, 6.267, 7.229, 6.49, 8.082],
  ["2026-10-12", 6.179, 5.908, 6.441, 6.471, 5.645, 6.259, 5.809, 6.302, 7.24, 6.503, 8.091],
  ["2026-10-19", 6.276, 5.984, 6.47, 6.508, 5.74, 6.352, 5.903, 6.422, 7.394, 6.659, 8.242],
  ["2026-10-26", 6.352, 6.079, 6.421, 6.496, 5.89, 6.48, 5.951, 6.521, 7.329, 6.614, 8.155],
  ["2026-11-02", 6.292, 6.025, 6.416, 6.486, 5.814, 6.402, 5.912, 6.445, 7.272, 6.575, 8.076],
  ["2026-11-09", 6.127, 5.92, 6.349, 6.412, 5.694, 6.201, 5.741, 6.206, 7.11, 6.429, 7.897],
  ["2026-11-16", 5.937, 5.782, 6.225, 6.309, 5.541, 5.967, 5.547, 6.011, 6.948, 6.269, 7.733],
  ["2026-11-23", 5.695, 5.619, 6.064, 6.146, 5.378, 5.671, 5.294, 5.772, 6.709, 6.079, 7.436],
  ["2026-11-30", 5.474, 5.449, 5.868, 5.945, 5.223, 5.388, 5.104, 5.528, 6.501, 5.91, 7.184],
  ["2026-12-07", 5.286, 5.327, 5.774, 5.831, 5.094, 5.161, 4.943, 5.247, 6.258, 5.666, 6.942],
  ["2026-12-14", 5.015, 5.155, 5.636, 5.675, 4.913, 4.828, 4.713, 4.892, 5.894, 5.35, 6.522],
  ["2026-12-21", 4.786, 4.955, 5.404, 5.469, 4.718, 4.603, 4.438, 4.695, 5.68, 5.15, 6.293],
];


export const regionNames = {
  us: "United States", east: "East Coast", ne: "New England", central: "Central Atlantic",
  lower: "Lower Atlantic", midwest: "Midwest", gulf: "Gulf Coast", rocky: "Rocky Mountains",
  west: "West Coast", westEx: "West Coast excluding California", ca: "California",
} as const;
export type Region = keyof typeof regionNames;
export const regionKeys = Object.keys(regionNames) as Region[];
export const mapRegions: Region[] = ["ne","central","lower","midwest","gulf","rocky","westEx","ca"];
export const sourceUrl = "https://agtransport.usda.gov/Fuel/Weekly-On-Highway-Diesel-Fuel-Prices/x88w-atzp/about_data";
export const eiaUrl = "https://www.eia.gov/dnav/pet/pet_pri_gnd_a_epd2d_pte_dpgal_w.htm";
export const feedUrl = "https://agtransport.usda.gov/resource/x88w-atzp.json?$select=date,region,diesel_price&$order=date%20DESC%2Cregion%20ASC&$limit=583";
export type Week = { date: string; prices: Record<Region, number> };
export type DieselData = { weeks: Week[]; source: "feed" | "snapshot" };
const regionAliases: Record<string, Region> = {
  "us":"us", "u.s.":"us", "united states":"us", "east coast":"east", "new england":"ne",
  "central atlantic":"central", "lower atlantic":"lower", "midwest":"midwest", "gulf coast":"gulf",
  "rocky mountains":"rocky", "rocky mountain":"rocky", "west coast":"west",
  "west coast exc california":"westEx", "west coast excluding california":"westEx",
  "west coast less california":"westEx", "california":"ca",
};
export const snapshot: Week[] = snapshotRows.map(([date,...prices]) => ({
  date, prices: Object.fromEntries(regionKeys.map((key,i) => [key,prices[i]])) as Record<Region,number>,
}));
function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10) === value;
}
/** Keep only complete, non-conflicting weekly observations. Never approximate missing prices. */
export function parseDieselFeed(input: unknown): Week[] {
  if (!Array.isArray(input)) return [];
  const groups = new Map<string, Partial<Record<Region,number>>>();
  const invalid = new Set<string>();
  for (const row of input) {
    if (!row || typeof row !== "object") continue;
    const date = typeof row.date === "string" ? row.date.slice(0,10) : "";
    const region = typeof row.region === "string" ? regionAliases[row.region.trim().toLowerCase()] : undefined;
    if (!validDate(date) || !region || !regionKeys.includes(region)) continue;
    if (typeof row.diesel_price !== "number" && (typeof row.diesel_price !== "string" || !row.diesel_price.trim())) continue;
    const price = Number(row.diesel_price);
    if (!Number.isFinite(price) || price <= 0 || price > 50) { invalid.add(date); continue; }
    const group = groups.get(date) ?? {};
    if (group[region] !== undefined && group[region] !== price) invalid.add(date);
    group[region] = price;
    groups.set(date,group);
  }
  return [...groups].filter(([date,prices]) => !invalid.has(date) && regionKeys.every(key => prices[key] !== undefined))
    .map(([date,prices]) => ({date,prices:prices as Record<Region,number>}))
    .sort((a,b)=>a.date.localeCompare(b.date));
}
export function chooseDieselData(input: unknown, today: string): DieselData {
  const incoming = parseDieselFeed(input).filter(week=>week.date<=today);
  if (!incoming.length || incoming.at(-1)!.date < snapshot.at(-1)!.date) return {weeks:snapshot,source:"snapshot"};
  const merged = new Map(snapshot.map(week=>[week.date,week]));
  for (const week of incoming) merged.set(week.date,week);
  return {weeks:[...merged.values()].filter(week=>week.date<=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(-53),source:"feed"};
}
export type StateTile = { code: string; name: string; region: Region | null; x: number; y: number };
const tiles: [string,string,Region|null,number,number][] = [
  ["AK","Alaska",null,1,1],["ME","Maine","ne",12,1],
  ["VT","Vermont","ne",10,2],["NH","New Hampshire","ne",11,2],
  ["WA","Washington","westEx",1,3],["MT","Montana","rocky",3,3],["ND","North Dakota","midwest",4,3],["MN","Minnesota","midwest",5,3],["WI","Wisconsin","midwest",6,3],["MI","Michigan","midwest",7,3],["NY","New York","central",10,3],["MA","Massachusetts","ne",11,3],
  ["OR","Oregon","westEx",1,4],["ID","Idaho","rocky",2,4],["WY","Wyoming","rocky",3,4],["SD","South Dakota","midwest",4,4],["IA","Iowa","midwest",5,4],["IL","Illinois","midwest",6,4],["IN","Indiana","midwest",7,4],["OH","Ohio","midwest",8,4],["PA","Pennsylvania","central",9,4],["NJ","New Jersey","central",10,4],["CT","Connecticut","ne",11,4],["RI","Rhode Island","ne",12,4],
  ["CA","California","ca",1,5],["NV","Nevada","westEx",2,5],["UT","Utah","rocky",3,5],["CO","Colorado","rocky",4,5],["NE","Nebraska","midwest",5,5],["MO","Missouri","midwest",6,5],["KY","Kentucky","midwest",7,5],["WV","West Virginia","lower",8,5],["VA","Virginia","lower",9,5],["MD","Maryland","central",10,5],["DE","Delaware","central",11,5],
  ["AZ","Arizona","westEx",2,6],["NM","New Mexico","gulf",3,6],["KS","Kansas","midwest",5,6],["AR","Arkansas","gulf",6,6],["TN","Tennessee","midwest",7,6],["NC","North Carolina","lower",9,6],["SC","South Carolina","lower",10,6],["DC","District of Columbia","central",11,6],
  ["HI","Hawaii",null,1,7],["OK","Oklahoma","midwest",5,7],["LA","Louisiana","gulf",6,7],["MS","Mississippi","gulf",7,7],["AL","Alabama","gulf",8,7],["GA","Georgia","lower",9,7],
  ["TX","Texas","gulf",5,8],["FL","Florida","lower",10,8],
];
export const states: StateTile[] = tiles.map(([code,name,region,x,y])=>({code,name,region,x,y}));
export const sortedStates = [...states].sort((a,b)=>a.name.localeCompare(b.name));
export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"}).format(new Date(value+"T00:00:00Z"));
}
export const priceText = (value: number) => "$"+value.toFixed(3);
export function priceBand(price: number | null): number {
  if (price === null) return 4;
  return price < 4.5 ? 0 : price < 5 ? 1 : price < 6 ? 2 : 3;
}
export function surcharge(price: number, base: number, mpg: number, miles: number) {
  if (![price,base,mpg,miles].every(Number.isFinite) || price<0 || base<0 || mpg<=0 || miles<0) return null;
  const rate = Math.max(0,(price-base)/mpg);
  const total = rate*miles;
  return Number.isFinite(total) ? {rate,total} : null;
}
/** Compare actual observation dates; a missing week must not be replaced by another period. */
export function weekAtOffset(weeks: Week[], current: Week, offset: number): Week | undefined {
  const date = new Date(current.date+"T00:00:00Z");
  date.setUTCDate(date.getUTCDate()-7*offset);
  return weeks.find(week=>week.date===date.toISOString().slice(0,10));
}
export function previousWeek(weeks: Week[], current: Week): Week | undefined {
  return weekAtOffset(weeks,current,1);
}
export function priceChange(weeks: Week[], current: Week, region: Region, offset: number) {
  const previous=weekAtOffset(weeks,current,offset);
  if(!previous) return null;
  const difference=current.prices[region]-previous.prices[region];
  return {difference,percent:100*difference/previous.prices[region],previous:previous.prices[region],date:previous.date};
}
export function compareFuel(priceA: number,priceB: number,gallons: number) {
  if(![priceA,priceB,gallons].every(Number.isFinite)||priceA<0||priceB<0||gallons<0||gallons>100000) return null;
  return {costA:priceA*gallons,costB:priceB*gallons,difference:Math.abs(priceA-priceB)*gallons};
}
