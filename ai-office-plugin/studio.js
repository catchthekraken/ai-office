// A little personal space for each resident. Colours carry from the weaving
// on the floor to the seat back, even during a swivel.
const textiles = [
	["#2b4a42", "#557868", "#c3cba2"],
	["#393541", "#595267", "#bf9873"],
	["#464152", "#967e82", "#dfc69d"],
	["#273d4c", "#506e81", "#aec9c8"],
	["#61433b", "#95654d", "#dfbc8c"],
	["#753039", "#b74842", "#ffd786"],
];
export function workroom({ r, oval, tile, shadow, pot, haze }) {
	let cloth = 0,
		record = -20,
		feed = -20,
		press = -20,
		line = -1;
	const palettes = [textiles[5], ["#194548", "#377365", "#efdca1"], ["#332c56", "#665990", "#f7b3ac"]];
	const fabric = (i) => (i === 5 ? palettes[cloth] : textiles[i]);
	function weave(i, x, y) {
		const [dark, main, edge] = fabric(i);
		if (i === 1 || i === 3 || i === 5) {
			for (const [a, b, col] of [
				[53, 26, "#572e39"],
				[52, 25, edge],
				[50, 24, dark],
				[47, 22, main],
				[43, 19, dark],
				[42, 18, main],
			])
				oval(x, y - 8, a, b, col);
			for (let j = 0; j < 26; j++) {
				const u = x + 45 * Math.cos((j * Math.PI) / 13),
					v = y - 8 + 21 * Math.sin((j * Math.PI) / 13);
				r(u, v, 2, 1, edge);
			}
		} else {
			for (let j = -30; j < 14; j += 3) r(x - 52, y + j, 105, 1, edge);
			tile(x - 49, y - 34, 99, 51, dark, main, edge);
			tile(x - 46, y - 31, 93, 45, edge, dark, edge);
			tile(x - 44, y - 29, 89, 41, dark, main, main);
			for (let u = -39; u <= 39; u += 13) for (const v of [3, 6, 9]) r(x + u + Math.abs(6 - v), y + v, 3, 2, dark);
		}
		for (const d of [-1, 1])
			for (let k = 0; k < 3; k++) {
				const u = x + d * (23 + k * 7),
					v = y - 3 - (k % 2) * 3;
				r(u - 2, v, 5, 1, edge);
				r(u, v - 2, 1, 5, edge);
			}
	}
	function back(i, x, y, half = 10) {
		const [dark, main, edge] = fabric(i);
		tile(x - half, y, half * 2 + 1, 14, "#342535", main, edge);
		if (half < 6) return;
		r(x - half + 2, y + 4, half * 2 - 3, 7, dark);
		for (const d of [-1, 1]) r(x + d * (half - 2), y + 2, 1, 10, edge);
		if (i === 5) {
			r(x - 4, y + 5, 3, 3, edge);
			r(x + 1, y + 5, 3, 3, edge);
			r(x - 3, y + 7, 6, 2, edge);
			r(x - 1, y + 9, 2, 1, edge);
		} else if (i === 1) {
			oval(x, y + 7, 4, 4, "#211d2c");
			oval(x, y + 7, 2, 2, edge);
		} else if (i === 3) {
			for (let j = -4; j <= 4; j++) r(x + j, y + 7 + Math.sin(j) * 2, 1, 2, edge);
		} else {
			r(x - 3, y + 7, 7, 1, edge);
			r(x, y + 4, 1, 7, edge);
			if (i === 0) r(x - 1, y + 6, 3, 3, "#f7e3a4");
		}
	}
	function props(i, x, y) {
		const [dark, main, edge] = fabric(i);
		// Stained worktops and little things that spill beyond each desk.
		tile(x - 40, y - 5, 81, 19, dark, ["#aa825c", "#875543", "#c09c76", "#986a4f", "#98634c", "#b98962"][i], edge);
		tile(x - 22, y - 2, 45, 15, dark, main, edge);
		if (i === 0) {
			tile(x - 48, y + 4, 23, 19, "#472939", "#a0422d", "#ffaa58");
			for (let j = 0; j < 3; j++) {
				r(x - 45, y + 9 + j * 4, 17, 2, dark);
				r(x - 40, y + 9 + j * 4, 6, 1, edge);
			}
			for (const d of [-1, 1]) oval(x - 37 + d * 7, y + 24, 2, 2, dark);
		}
		if (i === 1) {
			for (const d of [-1, 1]) {
				const u = x + d * 45;
				shadow(u, y + 12, 7, 2);
				tile(u - 6, y - 14, 13, 26, "#352235", "#904734", edge);
				for (const v of [-8, 3]) {
					oval(u, y + v, 5, 5, dark);
					oval(u, y + v, 3, 3, "#211f31");
					oval(u, y + v, 1, 1, edge);
				}
			}
		}
		if (i === 2) {
			for (let j = 0; j < 5; j++) {
				const u = x - 34 - j * 2;
				tile(u, y + 14 + j * 2, 16, 4, dark, j % 2 ? edge : "#efbc8d", "#fff1be");
			}
			pot(x + 44, y + 12, 0.75);
		}
		if (i === 3) {
			tile(x - 42, y + 11, 26, 10, dark, main, edge);
			for (let j = 0; j < 3; j++) r(x - 39 + j * 7, y + 14, 4, 3, "#9bc3b7");
		}
		if (i === 4) {
			for (let j = 0; j < 6; j++)
				tile(x - 46 + (j % 3), y + 21 - 4 * j, 20, 5, dark, [main, "#548973", "#a26c80"][j % 3], edge);
			pot(x + 43, y + 14, 0.7);
		}
		if (i === 5) {
			r(x - 6, y + 15, 13, 8, main);
			r(x - 5, y + 17, 11, 1, edge);
			r(x - 2, y + 18, 5, 2, edge);
		}
	}
	function animate(map, t, still, listening) {
		const f = still ? 0 : t;
		const [a, b] = map.seats[1],
			age = t - record;
		if (age < 12 || listening) {
			const angle = still ? 0 : age * 3;
			const x = a + 8,
				y = b - 47;
			r(x + 10 * Math.cos(angle), y + 7 * Math.sin(angle), 2, 2, "#f7c981");
			r(x - 10 * Math.cos(angle), y - 7 * Math.sin(angle), 2, 1, "#aea2c8");
			if (age < 12)
				for (let j = 0; j < 4; j++) {
					const v = Math.round(1 + Math.sin(f * 3 + j));
					r(a - 35 + j * 3, b - 34 - v, 1, 2 + v, "#ffdb88");
				}
		}
		const [u, v] = map.seats[3],
			fish = u - 31 + Math.sin(f * 1.3) * 4,
			depth = v - 43 + Math.cos(f * 1.7) * (t - feed < 6 ? 3 : 1);
		oval(fish, depth, 2, 1, "#ffdb66");
		r(fish + (Math.cos(f * 1.3) > 0 ? -3 : 3), depth - 1, 1, 3, "#ff8349");
		if (t - feed < 6) {
			for (let j = 0; j < 4; j++)
				r(u - 36 + j * 3, v - 51 + (still ? 3 : ((t - feed) * 4 + j) % 8), 1, 1, "#ffe0aa");
			haze(u - 31, v - 44, 13, "#44eeee50");
		}
		const [p, q] = map.seats[4];
		if (t - press < 5) {
			const step = still ? 16 : Math.floor((t - press) * 8) % 17;
			tile(p + 8, q - 69, 25, 21, "#793732", "#ffedbf", "#fffcd4");
			for (let j = 0; j < 4; j++) r(p + 11, q - 65 + j * 3, j === 3 ? step : 15 - j, 1, "#8a5942");
			r(p + 10 + step, q - 56, 1, 2, "#e35c46");
		}
	}
	function touch(action, t) {
		if (action === "vinyl") {
			record = t;
			return "格罗克的黑胶 · 唱针轻轻落下。";
		}
		if (action === "tank") {
			feed = t;
			return "小鱼游过来吃早餐了。";
		}
		if (action === "type") {
			press = t;
			line = (line + 1) % 3;
			return [
				"纸条 · 你那份面包还在保温。",
				"纸条 · 今天的晚霞，值得停下来看看。",
				"纸条 · 年糕睡在椅子上，先别坐。",
			][line];
		}
		cloth = (cloth + 1) % 3;
		return `你的座位 · ${["柿子红", "松针绿", "暮色紫"][cloth]}`;
	}
	return { weave, back, props, animate, touch, fabric };
}
