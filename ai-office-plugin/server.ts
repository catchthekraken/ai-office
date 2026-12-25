import { defineFacet } from "@earendil-works/pi-roam/v1";
import { admitOwner } from "@earendil-works/pi-roam/v1/server";
import { Forecast, type Weather } from "./contract.ts";
import { beijing } from "./weather.server.ts";
export default defineFacet((host) => {
	host.serve(
		Forecast,
		(_params, _principal, _admitted, self) => {
			const weather = self.writable<Weather>(null);
			self.open(
				async (ctx) => {
					async function refresh() {
						const next = await beijing();
						if (!ctx.abortSignal?.aborted) weather.set(next);
					}
					void refresh();
					return setInterval(() => void refresh(), 300000);
				},
				(timer) => clearInterval(timer),
			);
			return { weather: self.derive([weather], ([v]) => v) };
		},
		{ admit: admitOwner },
	);
});
