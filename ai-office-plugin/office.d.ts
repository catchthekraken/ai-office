import type { Weather } from "./contract.ts";
export function mount(root: ShadowRoot): { setWeather(value: Weather): void; destroy(): void };
