import { nul, num, obj, Server, type Static, union } from "@earendil-works/pi-roam/v1";
import { aiOfficePlugin as plugin } from "./plugin.ts";
export const OfficeApp = plugin.app("app");
export const ForecastValue = union([nul(), obj({ at: num(), degrees: num(), code: num(), day: num() })]);
export type Weather = Static<typeof ForecastValue>;
export const Forecast = plugin.remote("forecast", {
	version: 1,
	params: {},
	admission: obj({}),
	hostAddress: () => Server(),
	state: { weather: ForecastValue },
	methods: {},
});
