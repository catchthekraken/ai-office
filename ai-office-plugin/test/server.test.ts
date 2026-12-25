import assert from "node:assert/strict";
import { it } from "node:test";

it("rejects old or invalid weather", async () => {
	const { parseWeather } = await import("../weather.server.ts");
	const now = Date.now(),
		data = { time: Math.floor(now / 1000), temperature_2m: -2, weather_code: 3, is_day: 0 };
	assert.equal(parseWeather(data, now)?.degrees, -2);
	assert.equal(parseWeather(data, now + 3600000), null);
	assert.equal(parseWeather({ ...data, temperature_2m: "x" }, now), null);
});
