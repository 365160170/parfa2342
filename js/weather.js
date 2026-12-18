import { weatherBucket, monthWeather } from "./score.js";

// Aguascalientes fijo: evita pedir permiso de ubicación cada vez.
const URL = "https://api.open-meteo.com/v1/forecast?latitude=21.8818&longitude=-102.2916&current=temperature_2m&timezone=America%2FMexico_City";

export async function getWeather({ fetchImpl = fetch, now = new Date(), timeoutMs = 4000 } = {}) {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetchImpl(URL, { signal: ctrl.signal });
    if (!res.ok) throw new Error("HTTP");
    const t = (await res.json())?.current?.temperature_2m;
    if (typeof t !== "number" || !Number.isFinite(t)) throw new Error("sin temperatura");
    return { bucket: weatherBucket(t), tempC: t, source: "api" };
  } catch {
    return { bucket: monthWeather(now), tempC: null, source: "estimate" };
  } finally {
    clearTimeout(timer);
  }
}
