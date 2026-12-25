import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { AppsIcon, appView, useHeld } from "@earendil-works/pi-roam/v1/web";
import { useLayoutEffect, useRef } from "react";
import { Forecast, OfficeApp } from "./contract.ts";
import { messages } from "./messages.ts";
import { mount } from "./office.js";

const READ = ["weather"] as const;
export default defineFacet((_host, self) => {
	appView(self, { id: OfficeApp, title: messages.message("app"), icon: AppsIcon, component: Office });
	self.contribute(Translations, messages.translations);
});
function Office() {
	const ref = useRef<HTMLDivElement>(null);
	const scene = useRef<ReturnType<typeof mount> | null>(null);
	const hold = useHeld(Forecast, {}, READ);
	const forecast = hold.kind === "ready" ? hold.held.data.weather : null;
	useLayoutEffect(() => {
		const el = ref.current!;
		const game = mount(el.shadowRoot ?? el.attachShadow({ mode: "open" }));
		scene.current = game;
		return () => {
			game.destroy();
			scene.current = null;
		};
	}, []);
	useLayoutEffect(() => {
		scene.current?.setWeather(forecast);
	}, [forecast]);
	return <div ref={ref} style={{ height: "100%", width: "100%", overflow: "auto", containerType: "size" }} />;
}
