// The range sits in the east dining room. Six place settings,
// and the centre chair on the near side stays yours.
export function hearth({ r, oval, tile, shadow, cup, pot, haze, rug }) {
	const ink = "#382434",
		wood = "#66453a",
		cream = "#fff1c7",
		gold = "#e4b678",
		green = "#2c665e";
	const dishes = ["番茄炖菜", "南瓜浓汤", "菌菇烩饭"];
	let recipe = 0,
		start = -100,
		served = true;
	function bun(x, y) {
		oval(x, y, 6, 4, "#922f22");
		oval(x, y - 1, 6, 3, "#e98235");
		oval(x - 1, y - 2, 4, 2, gold);
		for (const u of [-3, 0, 3]) r(x + u, y - 3, 1, 3, cream);
	}
	function chair(x, y, guest) {
		shadow(x, y + 4, 13, 3);
		for (const d of [-10, 8]) r(x + d, y - 9, 3, 14, ink);
		tile(x - 12, y - 16, 25, 17, ink, "#946445", gold);
		tile(x - 10, y - 14, 21, 11, wood, guest ? "#bd4944" : "#5b6d88", guest ? "#ff9870" : "#c1c8ce");
		r(x - 8, y - 6, 17, 1, guest ? "#923441" : "#38445e");
		for (const d of [-1, 1]) {
			r(x + d * 8, y - 12, 1, 7, gold);
			r(x + d * 6, y - 10, 1, 1, cream);
		}
		if (!guest) {
			for (let k = -3; k <= 3; k++) {
				const w = 4 - Math.abs(k);
				r(x - w, y - 9 + k, w * 2, 1, "#e7c68b");
				if (w > 1) r(x - w + 1, y - 9 + k, w * 2 - 2, 1, green);
			}
		}
		if (guest) {
			for (const d of [-4, 1]) r(x + d, y - 12, 4, 3, cream);
			r(x - 3, y - 10, 7, 2, cream);
			r(x - 1, y - 8, 3, 1, cream);
		}
	}
	function paint() {
		// Painted tile kickboard and a shelf of blue-and-white china.
		for (let j = 0; j < 13; j++)
			for (let i = 0; i < 6; i++) {
				const x = 1031 + i * 9,
					y = 202 + j * 4;
				r(x, y, 9, 4, "#834136");
				r(x, y, 8, 3, (i + j) % 2 ? "#d99d67" : "#ffdc93");
			}
		tile(1082, 184, 154, 13, ink, wood, gold);
		for (let i = 0; i < 7; i++) {
			const x = 1087 + i * 21;
			tile(x, 186, 19, 10, ink, wood, "#d9a875");
			r(x + 7, 189, 5, 2, gold);
			if (i % 2 === 1) {
				oval(x + 9, 179, 7, 7, ink);
				oval(x + 9, 179, 6, 6, cream);
				oval(x + 9, 179, 5, 5, "#39758b");
				oval(x + 9, 179, 4, 4, cream);
				r(x + 6, 178, 7, 2, "#438591");
				r(x + 8, 176, 3, 6, "#438591");
				r(x + 8, 178, 3, 2, gold);
			} else {
				for (let j = 0; j < 3; j++) {
					const u = x + 4 + j * 5;
					const y = 177 - (j % 2) * 4;
					r(u - 2, y, 5, 184 - y, ink);
					r(u - 1, y + 1, 3, 183 - y, j === 1 ? "#de7541" : "#6bac78");
					r(u, y - 2, 1, 3, gold);
					r(u - 1, 180, 3, 2, cream);
				}
			}
		}
		r(1084, 184, 150, 2, gold);
		// Copper pot, tiled backsplash, oven, farmhouse sink.
		shadow(1059, 243, 29, 5);
		for (let i = 0; i < 5; i++)
			for (let j = 0; j < 4; j++)
				tile(1033 + i * 9, 203 + j * 9, 10, 10, "#966144", (i + j) % 2 ? cream : "#f3bf79", cream);
		tile(1032, 220, 46, 23, ink, wood, cream);
		tile(1031, 217, 47, 8, wood, "#d78948", cream);
		tile(1034, 224, 26, 19, ink, "#c55037", gold);
		tile(1037, 230, 20, 11, ink, "#462639", "#a5442b");
		r(1038, 230, 18, 2, cream);
		for (let j = 0; j < 4; j++) oval(1039 + 5 * j, 227, 1, 1, cream);
		tile(1060, 224, 17, 18, ink, "#7f6154", "#c29569");
		r(1067, 227, 4, 1, gold);
		tile(1060, 216, 15, 7, ink, "#569ea7", "#abe3cd");
		r(1065, 208, 2, 10, cream);
		r(1066, 208, 6, 2, cream);
		r(1071, 209, 1, 3, cream);
		oval(1046, 219, 12, 3, ink);
		tile(1036, 209, 20, 10, ink, "#cc4d33", "#ffa85e");
		r(1033, 211, 26, 2, gold);
		r(1043, 206, 7, 3, ink);
		// Woven indigo border and a walnut extension table.
		rug(1094, 210, 132, 81, "#4d485c", "#ffbf61");
		rug(1099, 215, 122, 70, "#764649", "#e5c098");
		for (const x of [1124, 1160, 1196]) {
			chair(x, 220, false);
			for (const d of [-1, 1]) {
				r(x + d * 14, 276, 2, 8, cream);
				r(x + d * 14, 207, 2, 7, cream);
			}
		}
		for (const x of [1098, 1222]) {
			shadow(x, 226, 8, 3);
			pot(x, 223, 0.78);
		}
		shadow(1160, 261, 57, 12);
		for (const x of [1119, 1197]) tile(x, 248, 6, 24, ink, wood, gold);
		for (const [dy, rx, ry, color] of [
			[7, 58, 26, ink],
			[4, 57, 26, wood],
			[1, 58, 26, ink],
			[0, 57, 25, gold],
			[-1, 55, 24, "#956346"],
			[-2, 53, 23, "#c18d5f"],
		])
			oval(1160, 248 + dy, rx, ry, color);
		for (let j = -20; j <= 20; j += 5) {
			const half = Math.floor(Math.sqrt(1 - (j * j) / 1209) * 52);
			r(1160 - half, 246 + j, half * 2, 1, "#8b422e55");
		}
		for (let j = -6; j <= 6; j++) {
			const d = Math.abs(j) === 6 ? 44 : 52;
			for (let x = -d; x <= d; x++)
				r(1160 + x, 246 + j, 1, 1, (Math.floor(x / 4) + Math.floor(j / 4)) % 2 ? "#fff2c6" : "#f4c982");
		}
		for (const y of [234, 258])
			for (const x of [1128, 1160, 1192]) {
				const v = y + (x === 1160 ? (y === 234 ? -4 : 4) : 0);
				oval(x, v + 1, 10, 5, wood);
				oval(x, v, 10, 5, cream);
				oval(x, v, 8, 4, green);
				oval(x, v, 7, 3, "#ffe7af");
				r(x + 11, v - 4, 1, 9, ink);
				r(x + 13, v - 4, 1, 9, wood);
				r(x - 12, v - 3, 3, 7, x === 1160 && v > 250 ? "#ce4241" : "#387063");
				r(x - 12, v, 3, 1, gold);
			}
		for (const x of [1124, 1160, 1196]) chair(x, 288, x === 1160);
		cup(1114, 248);
		cup(1206, 248);
		for (const x of [1133, 1187]) {
			oval(x, 246, 8, 5, ink);
			oval(x, 245, 8, 4, cream);
			for (let j = 0; j < 4; j++)
				oval(x - 5 + j * 3, 245 - (j % 2), 2, 2, ["#5c963f", "#b7ca4c", "#ed5836", "#e28031"][j]);
		}
	}
	function bake(t) {
		if (t - start < 5) return false;
		start = t;
		served = false;
		return true;
	}
	function change(t) {
		if (t - start >= 5) start = -100;
		recipe = (recipe + 1) % dishes.length;
		return dishes[recipe];
	}
	function draw(t, night, still, dining) {
		const age = t - start,
			f = still ? 0 : t;
		if (age < 5) {
			haze(1047, 235, 20, "#ff9430aa");
			oval(1047, 238, 7, 1 + Math.floor(age * 0.6), "#ffad42");
		} else r(1055, 227, 2, 2, "#98e7af");
		if (night) {
			haze(1047, 220, 31, "#ffae494a");
			haze(1160, 244, 63, "#ffbd5852");
		}
		oval(1160, 248, 18, 7, ink);
		oval(1160, 246, 18, 7, green);
		oval(1160, 244, 17, 6, cream);
		if (age >= 5 && age < 45) {
			bun(1151, 245);
			bun(1169, 245);
			bun(1160, 242);
		} else {
			oval(1160, 244, 15, 5, ["#b5352d", "#cf6325", "#af6a40"][recipe]);
			oval(1160, 243, 13, 4, ["#ec5838", "#ffb534", "#f5cc79"][recipe]);
			for (let j = 0; j < 6; j++) {
				const x = 1150 + 4 * j,
					y = 242 + (j % 2) * 2;
				oval(x, y, 2, 1, j % 2 ? green : cream);
				if (recipe === 2) oval(x, y - 2, 3, 1, "#844437");
				if (recipe === 1) r(x, y + 1, 3, 1, cream);
			}
		}
		for (let j = 0; j < 3; j++) {
			const v = (f * 5 + 4 * j) % 12;
			r(1041 + 4 * j + Math.sin(v), 207 - v, 2, 2, "#fff6dda8");
			r(1152 + 7 * j + Math.sin(v), 238 - v, 1, 3, "#fff9e8b9");
		}
		if (dining)
			for (const x of [1128, 1160, 1192])
				for (const y of [234, 258]) {
					const v = y + (x === 1160 ? (y === 234 ? -4 : 4) : 0);
					oval(x, v, 6, 2, age >= 5 && age < 45 ? "#d97731" : ["#ba4033", "#f0932c", "#d7a054"][recipe]);
					r(x - 3, v - 1, 3, 1, cream);
					r(x + 1, v, 2, 1, green);
				}
		if (!served && age >= 5) {
			served = true;
			return age < 45;
		}
		return false;
	}
	return {
		paint,
		bake,
		draw,
		change,
		clear() {
			start = -100;
		},
	};
}
