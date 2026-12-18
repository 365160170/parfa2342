import { PERFUMES, DETAILS, OCCASIONS } from "./data.js";

const WEATHERS = ["cold", "mild", "hot"];

export const occasionById = id => OCCASIONS.find(o => o.id === id) || OCCASIONS[0];

// Puntaje del archivo original, sin valoraciones personales ni rotación (se quitó el registro).
export function rank(ctx) {
  const o = occasionById(ctx.occasion);
  const wi = WEATHERS.indexOf(ctx.weather), mi = ctx.moment === "day" ? 0 : 1;
  const { impact, space, scent: style } = ctx;
  const pool = o.id === "gym" ? PERFUMES.filter(p => o.ids.includes(p.id)) : PERFUMES;
  const max = 12 + 15 + 6 + (impact !== "any" ? 7 : 0) + (style !== "any" ? 6 : 0) + (space === "close" ? 10 : space === "outdoor" ? 4 : 0);
  return pool.map(p => {
    const d = DETAILS[p.id], i = o.ids.indexOf(p.id);
    const occ = i < 0 ? 0 : Math.max(2, 12 - i * 1.1);
    const clim = p.weather[wi] || 0, tm = p.time[mi];
    const fit = impact === "any" ? 0 : d.impact.includes(impact) ? 7 : 0;
    const sc = style === "any" ? 0 : d.style.includes(style) ? 6 : 0;
    const room = space === "close" ? (6 - d.strength) * 2 : space === "outdoor" ? d.strength * .8 : 0;
    const penalty = clim === 0 ? 30 : clim === 1 ? 6 : 0;
    const score = occ + clim * 3 + tm * 1.2 + fit + sc + room - penalty;
    const why = [
      clim >= 4 ? "Encaja con la temperatura" : clim <= 1 ? "Menos adecuado para este clima" : "Clima aceptable",
      i >= 0 ? "Adecuado para tu plan" : "Menos habitual para esta ocasión",
      tm >= 4 ? "Buen ajuste al horario" : "Horario menos ideal"
    ];
    if (impact !== "any") why.push(fit ? "Coincide con la impresión buscada" : "No coincide con el efecto preferido");
    if (style !== "any") why.push(sc ? "Coincide con el estilo elegido" : "Otro estilo olfativo");
    if (space === "close" && d.strength >= 4) why.push("Aplicación muy moderada en interior");
    return { p, score, pct: Math.max(0, Math.min(100, Math.round(score / max * 100))), why, clim };
  }).sort((a, b) => b.score - a.score);
}

export function dose(p, ctx) {
  if (ctx.occasion === "gym") return "0–1";
  if (ctx.space === "close" || (ctx.weather === "hot" && DETAILS[p.id].strength >= 4)) return "1–2";
  return p.spray;
}

export const weatherBucket = t => t < 17 ? "cold" : t > 25 ? "hot" : "mild";
export const monthWeather = date => [11, 0, 1].includes(date.getMonth()) ? "cold" : date.getMonth() >= 3 && date.getMonth() <= 8 ? "hot" : "mild";
export const defaultMoment = date => date.getHours() >= 6 && date.getHours() < 18 ? "day" : "night";
