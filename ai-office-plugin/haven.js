// The west bay beside the lift is part of the same cutaway as the star deck.
export const spreads = [
	["暮蓝", "#33446b", "#627da8", "#accde2"],
	["杏桃", "#8c4843", "#ca7553", "#ffce96"],
	["藤紫", "#584565", "#9b78a4", "#f0c7eb"],
];
export const treasures = ["空着", "雏菊", "贝壳", "小帆船"];
export function haven({ r, oval, tile, shadow, haze, rug }) {
	const ink = "#302438",
		wood = "#754638",
		gold = "#efb569",
		cream = "#fff0c9";
	function shell() {
		tile(0, -192, 152, 127, ink, "#b98a67", gold);
		for (let x = 4; x < 150; x += 6) {
			r(x, -189, 2, 119, "#cfaa80");
			r(x + 2, -189, 1, 119, "#ab775d");
		}
		for (let j = 0; j < 7; j++) {
			r(1, -80 + j * 9, 149, 8, j % 2 ? "#846557" : "#8a6b5c");
			r(1, -80 + j * 9, 149, 1, "#af876c");
		}
		tile(1, -192, 151, 9, ink, wood, gold);
		tile(145, -185, 7, 143, ink, wood, gold);
		rug(47, -87, 95, 45, "#874957", "#e7b989");
		rug(50, -84, 89, 39, "#693e50", "#bc7658");
		for (const [x, w] of [
			[0, 88],
			[132, 20],
		]) {
			tile(x, -59, w, 17, ink, wood, gold);
			for (let j = 3; j < w - 4; j += 7) r(x + j, -55, 4, 11, "#a06749");
			tile(x - 1, -61, w + 2, 6, ink, "#9e5d3a", gold);
		}
		for (const x of [0, 83, 131, 145]) tile(x, -67, 7, 25, ink, wood, gold);
		r(90, -48, 41, 3, gold);
		r(90, -45, 41, 2, wood);
		rug(0, -41, 152, 22, "#714650", "#c89469");
		tile(6, -183, 99, 57, ink, wood, gold);
		tile(4, -134, 102, 6, ink, "#925a3e", gold);
		tile(109, -178, 33, 41, ink, wood, gold);
		tile(111, -176, 29, 36, ink, "#694044", "#c39261");
		tile(87, -107, 24, 28, ink, wood, gold);
		tile(85, -109, 28, 7, ink, "#af6d45", gold);
		for (const y of [-101, -91]) {
			tile(89, y, 20, 10, ink, "#905838", gold);
			r(97, y + 3, 4, 2, gold);
		}
		// A low bookcase and an indigo cushion reserved for the real cat.
		tile(114, -114, 27, 36, ink, wood, gold);
		tile(116, -111, 23, 29, ink, "#463043", "#d19564");
		r(116, -98, 23, 3, gold);
		for (let j = 0; j < 5; j++)
			tile(118 + j * 4, -92 + (j % 2), 4, 10 - (j % 2), wood, ["#579ba3", "#d28a54", "#cf6460"][j % 3], cream);
		oval(116, -61, 18, 8, ink);
		oval(116, -63, 17, 8, "#dc9353");
		oval(116, -63, 14, 6, "#583750");
		oval(116, -64, 12, 4, "#997686");
		r(104, -59, 24, 2, "#ffbe6e");
		for (const d of [-1, 1]) {
			r(116 + d * 12, -71, 5, 6, "#e19954");
			r(116 + d * 12 + 1, -70, 3, 3, "#a34d34");
		}
		// Hanging lamp above the bedside ledge.
		r(96, -183, 1, 47, ink);
		for (let j = 0; j < 9; j++) {
			r(91 - j * 0.5, -138 + j, 11 + j, 1, ink);
			r(92 - j * 0.5, -138 + j, 9 + j, 1, j % 3 ? gold : "#d28647");
		}
		oval(96, -129, 5, 2, cream);
	}
	function furnish(c, vista, decor, frames, books, season, f, night) {
		const [, dark, cloth, edge] = spreads[decor.bed];
		// This is a live crop, including the same bridge, weather, train and boats.
		c.drawImage(vista, 153, vista.height - 95, 145, 79, 10, -180, 91, 46);
		for (const x of [38, 71]) {
			r(x, -181, 3, 47, wood);
			r(x, -180, 1, 46, gold);
		}
		r(10, -166, 91, 2, wood);
		for (const side of [-1, 1])
			for (let j = 0; j < 46; j++) {
				const w = 4 + Math.floor(Math.abs(27 - j) * 0.34 + Math.sin(f * 1.2 + j * 0.14) * 1.5);
				const x = side === 1 ? 103 - w : 8;
				r(x, -180 + j, w, 1, cream);
				r(x + 2, -180 + j, 2, 1, "#d2ae92");
				r(x + w - 3, -180 + j, 1, 1, "#e6b782");
				if (j === 26 || j === 27) r(x, -180 + j, w, 1, dark);
			}
		shadow(48, -76, 38, 6);
		tile(11, -126, 74, 52, ink, wood, gold);
		tile(14, -122, 68, 43, ink, "#bd8150", gold);
		for (const x of [17, 49]) {
			tile(x, -119, 30, 14, "#a86650", cream, "#fff9eb");
			r(x + 3, -108, 24, 1, "#dcad85");
		}
		tile(12, -105, 72, 29, ink, cloth, edge);
		r(14, -103, 68, 5, cream);
		r(15, -83, 66, 2, edge);
		for (let j = 0; j < 7; j++) {
			const x = 18 + j * 10;
			r(x, -98, 1, 15, dark);
			for (let k = 0; k < 4; k++) r(x + 2 + k, -93 + Math.abs(2 - k), 2, 2, edge);
		}
		for (const d of [-1, 1]) {
			oval(48 + d * 3, -93, 3, 3, cream);
			for (let j = 0; j < 6; j++) r(42 + j, -92 + j, 13 - 2 * j, 1, cream);
		}
		tile(10, -78, 76, 6, ink, wood, gold);
		if (decor.item === 1) {
			for (let j = -1; j <= 1; j++) {
				r(98 + j * 3, -121 + Math.abs(j) * 3, 1, 10, "#37604d");
				oval(98 + j * 5, -122 + Math.abs(j) * 3, 3, 3, cream);
				oval(98 + j * 5, -122 + Math.abs(j) * 3, 1, 1, gold);
			}
			tile(93, -115, 11, 8, ink, "#639499", cream);
		}
		if (decor.item === 2) {
			oval(98, -112, 9, 5, ink);
			oval(98, -113, 8, 5, "#ffc6a6");
			for (let j = -2; j <= 2; j++) for (let k = 0; k < 6; k++) r(98 + j * k * 0.6, -109 - k, 1, 1, cream);
		}
		if (decor.item === 3) {
			r(97, -124, 2, 14, ink);
			for (let j = 0; j < 10; j++) r(99, -122 + j, j, 1, cream);
			tile(89, -113, 19, 6, ink, "#b5543b", gold);
		}
		// Calendar, contact prints and books appear as the household accumulates memories.
		tile(116, -134, 19, 16, ink, cream, "#df7054");
		r(117, -133, 17, 4, "#c85242");
		for (let j = 0; j < 8; j++)
			r(120 + (j % 4) * 3, -127 + Math.floor(j / 4) * 4, 2, 2, j === season ? "#eb6742" : wood);
		for (let j = 0; j < 4; j++) {
			const x = 113 + (j % 2) * 13,
				y = -172 + Math.floor(j / 2) * 15;
			r(x, y, 12, 13, cream);
			r(x + 1, y + 1, 10, 9, "#875b4d");
			if (frames[j]) c.drawImage(frames[j], x + 1, y + 1, 10, 9);
			r(x + 5, y - 1, 2, 3, gold);
		}
		for (const j of books) tile(118 + j * 6, -110, 6, 13, ink, ["#677bad", "#48a698", "#ba634c"][j], cream);
		if (night) haze(96, -128, 32, "#ffb339bd");
	}
	function foyer() {
		// Separate shaft housing, timber party wall and brass floor indicator.
		tile(0, -192, 48, 127, ink, "#4b3a40", gold);
		for (let x = 4; x < 47; x += 6) r(x, -187, 2, 116, "#654b46");
		tile(2, -191, 46, 9, ink, wood, gold);
		tile(5, -181, 37, 92, ink, wood, gold);
		tile(8, -179, 31, 87, ink, "#233547", "#c49258");
		for (const x of [12, 32]) {
			tile(x, -175, 4, 80, ink, "#a6643d", gold);
			r(x + 1, -173, 1, 76, gold);
		}
		for (let j = 0; j < 5; j++) {
			const y = -174 + j * 15;
			for (let k = 0; k < 14; k++) r(17 + k, y + k, 2, 2, "#49616a");
		}
		tile(3, -89, 40, 24, ink, wood, gold);
		tile(9, -86, 28, 18, ink, "#253142", gold);
		for (const x of [19, 25]) {
			r(x, -82, 2, 10, cream);
			r(x - 1, -82, 4, 1, cream);
			r(x - 1, -73, 4, 1, cream);
		}
		tile(45, -192, 9, 152, ink, wood, gold);
		r(48, -188, 2, 145, "#b2734a");
	}
	// The owner reaches the foot of the bed on the shared walkable lane.
	// Only the left pillow is occupied; the cat can curl up beside it.
	function cover(decor, progress, t) {
		const [, dark, cloth, edge] = spreads[decor.bed];
		const top = Math.round(-75 - 27 * progress + Math.sin(t * 1.9) * progress);
		const h = -76 - top;
		if (h < 2) return;
		r(69, top, 31, h, cloth);
		r(68, top + 2, 2, h - 1, dark);
		r(99, top + 2, 2, h - 1, dark);
		r(71, top - 2, 27, 4, cream);
		r(69, top, 31, 2, cream);
		r(71, top + 2, 27, 1, edge);
		for (const x of [73, 83, 93])
			if (h > 9) {
				r(x, top + 4, 1, h - 6, dark);
				r(x + 1, top + 4, 1, h - 6, edge);
			}
		if (h > 20) {
			for (const d of [-3, 3]) oval(100 + d, -93, 3, 3, cream);
			for (let j = 0; j < 6; j++) r(94 + j, -92 + j, 13 - 2 * j, 1, cream);
		}
		r(68, -78, 33, 2, gold);
	}
	return { shell, furnish, foyer, cover };
}
