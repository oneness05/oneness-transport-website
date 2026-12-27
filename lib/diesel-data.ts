import { chooseDieselData, feedUrl, type DieselData } from "./diesel-prices";
export async function getDieselData(): Promise<DieselData> {
  const today = new Date().toISOString().slice(0,10);
  try {
    const response = await fetch(feedUrl, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Diesel feed unavailable");
    return chooseDieselData(await response.json(), today);
  } catch {
    return chooseDieselData(null, today);
  }
}
