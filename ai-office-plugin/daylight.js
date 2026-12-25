// Local-time keyframes: sky stops, lamp intensity, direction of window light, warmth.
const stops = [
	[0, ["#181735", "#252b62", "#525489", "#9b6a8b"], 1, -0.6, 0],
	[300, ["#292954", "#4a5388", "#b77692", "#ffbf99"], 0.85, -0.7, 0.14],
	[390, ["#8ca1d4", "#ffd8ba", "#ffeaac", "#fcd8a8"], 0.15, -0.73, 0.2],
	[520, ["#52bddf", "#a3e8f2", "#fff5c3", "#ffe7a1"], 0, -0.44, 0.05],
	[735, ["#45b8eb", "#95e5f2", "#d7ffff", "#fff0b9"], 0, -0.03, 0],
	[960, ["#7dbbd8", "#ffe091", "#ffbc77", "#fd9659"], 0.04, 0.34, 0.12],
	[1060, ["#8468aa", "#f88b74", "#ffca72", "#fda06b"], 0.23, 0.61, 0.32],
	[1125, ["#444a8e", "#bd71a6", "#ff8992", "#f1b488"], 0.57, 0.72, 0.19],
	[1200, ["#272951", "#4b4c84", "#9466a2", "#ed9889"], 0.83, 0.6, 0.06],
	[1380, ["#181735", "#252b62", "#525489", "#9b6a8b"], 1, 0.3, 0],
	[1440, ["#181735", "#252b62", "#525489", "#9b6a8b"], 1, -0.6, 0],
];
export function daylight(m) {
	const n = stops.findIndex((a) => a[0] > m),
		a = stops[n - 1],
		b = stops[n];
	const f = (m - a[0]) / (b[0] - a[0]);
	const mix = (x, y) => x + (y - x) * f;
	const sky = a[1].map((s, j) => {
		const v = [1, 3, 5].map((k) =>
			Math.round(mix(parseInt(s.slice(k, k + 2), 16), parseInt(b[1][j].slice(k, k + 2), 16))),
		);
		return `rgb(${v.join(",")})`;
	});
	return { sky, shade: mix(a[2], b[2]), slope: mix(a[3], b[3]), warmth: mix(a[4], b[4]) };
}
