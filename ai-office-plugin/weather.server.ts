import type { Weather } from "./contract.ts";

const url =
	"https://api.open-meteo.com/v1/forecast?latitude=39.9042&longitude=116.4074&current=temperature_2m,weather_code,is_day&timeformat=unixtime";
let cache: Weather = null,
	refresh = 0;
export function parseWeather(raw: unknown, now: number): Weather {
	if (!raw || typeof raw !== "object") return null;
	const { time, temperature_2m: degrees, weather_code: code, is_day: day } = raw as Record<string, unknown>;
	if (
		typeof time !== "number" ||
		!Number.isInteger(time) ||
		time * 1000 > now + 60000 ||
		now - time * 1000 >= 3600000 ||
		typeof degrees !== "number" ||
		!Number.isFinite(degrees) ||
		Math.abs(degrees) > 80 ||
		typeof code !== "number" ||
		!Number.isInteger(code) ||
		code < 0 ||
		code > 99 ||
		(day !== 0 && day !== 1)
	)
		return null;
	return { at: time * 1000, degrees, code, day };
}
export async function beijing() {
	const now = Date.now();
	if (now >= refresh) {
		refresh = now + 300000;
		await fetch(url, { redirect: "error", signal: AbortSignal.timeout(5000) })
			.then(async (r) => {
				if (!r.ok) return;
				const data = (await r.json()) as { current: unknown };
				const reading = parseWeather(data.current, Date.now());
				if (reading) {
					cache = reading;
					refresh = Date.now() + 900000;
				}
			})
			.catch(() => {});
	}
	return cache && now - cache.at < 3600000 ? cache : null;
}
