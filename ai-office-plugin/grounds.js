// East extension: upper terrace at the landing, lower entry off the dining room.
import { courtyard, worldWidth, yardStops } from "./courtyard.js";
export const outings = {
	cinema: [1368, 20],
	cinemaLeft: [1336, 20],
	cinemaRight: [1400, 20],
	terrace: [1500, 12],
	bath: [1356, 196],
	laundry: [1492, 196],
	porch: [1540, 288], // Keep the doorway beside the returning owner free.
	...yardStops,
};
export function eastFloor(x, y) {
	if (x > worldWidth - 16 || y > 304) return false;
	if (x < 1260) return (y >= 28 && y <= 68) || (y >= 266 && y <= 304);
	if (x < 1556) {
		if (y <= 68) return y >= 10 && (y >= 28 || (x >= 1320 && x < 1412 && y >= 20) || (x >= 1472 && x <= 1540));
		if (y < 182) return false;
		if (y <= 206) return x > 1296 && x < 1550 && (x < 1412 || x > 1432);
		if (y < 234) return (x >= 1336 && x <= 1376) || (x >= 1472 && x <= 1512);
		if (y < 272) return x >= 1332 && x <= 1512 && !(x > 1376 && x < 1468) && !(x > 1468 && y > 245 && y < 266);
		return true;
	}
	return y >= 260;
}
export function grounds({ r, oval, tile, rug, pot, haze, shadow }) {
	const ink = "#322438",
		wood = "#694134",
		oak = "#9e6040",
		honey = "#e4a663",
		ivory = "#ffedc1",
		blue = "#506385";
	let seed = 42;
	const pick = (n) => {
		seed = (seed * 16807) % 2147483647;
		return seed % n;
	};
	const beam = (x, y, w, h) => tile(x, y, w, h, ink, oak, honey);
	function planks(x, y, w, h) {
		for (let j = 0; j < h; j += 8) {
			r(x, y + j, w, 8, wood);
			r(x, y + j, w, 7, ["#986952", "#845849", "#925e4c"][pick(3)]);
			r(x, y + j, w, 1, "#b78364");
			for (let i = pick(49); i < w; i += 49) {
				r(x + i, y + j, 1, 7, wood);
				r(x + i + 2, y + j + 2, 1, 1, honey);
			}
		}
	}
	function fence(x, y, n) {
		for (let j = 0; j < n; j++) {
			const u = x + j * 12;
			beam(u, y, 9, 28);
			r(u + 2, y - 2, 5, 3, honey);
		}
		for (const k of [5, 21]) beam(x - 1, y + k, n * 12, 5);
	}
	function lamp(x, y) {
		beam(x - 2, y, 5, 42);
		tile(x - 7, y - 13, 15, 20, ink, oak, honey);
		tile(x - 5, y - 11, 11, 15, wood, "#ffbf5b", ivory);
		r(x - 1, y - 10, 2, 12, ivory);
		beam(x - 9, y - 15, 19, 4);
		r(x - 3, y - 18, 7, 3, ink);
	}
	function tree(x, y, s, season) {
		const palette = [
			["#823f58", "#c35d77", "#ec8ba0", "#ffbdc4", "#fff1d8"],
			["#254a4b", "#42705c", "#7b954f", "#a8bc5a", "#d6db80"],
			["#783d37", "#b94e30", "#df792e", "#f1a83c", "#ffe188"],
			["#35415b", "#53637e", "#7795ad", "#c0d7e1", "#fff9e9"],
		][season];
		shadow(x, y, s, 11);
		for (let j = 0; j < s * 1.55; j++) {
			const u = x + Math.sin(j * 0.055) * 4,
				w = Math.max(4, s * 0.19 - j * 0.065);
			r(u - w, y - j, w * 2, 2, wood);
			r(u - w + 2, y - j, 3, 1, oak);
			if (j > s * 0.55) for (const d of [-1, 1]) r(u + d * (j - s * 0.55) * 0.66, y - j, 6, 2, wood);
		}
		for (let j = 0; j < 62; j++) {
			const a = j * 2.4,
				b = Math.sqrt(j / 62),
				u = x + Math.cos(a) * s * b,
				v = y - s * 1.6 + Math.sin(a) * s * 0.64 * b,
				k = 9 + pick(12);
			oval(u, v, k, k * 0.72, palette[0]);
			oval(u, v - 3, k - 1, k * 0.68, palette[1]);
			oval(u - 2, v - 6, k - 3, k * 0.49, palette[2]);
			for (let h = 0; h < 16; h++) r(u + pick(k * 2) - k, v - pick(12) - 3, 2 + pick(4), 2, palette[2 + pick(3)]);
		}
	}
	const court = courtyard({ r, oval, tile, shadow, pot, haze, rug, beam, planks, fence, lamp, pick });
	function serviceLane(season, night) {
		r(1560, -192, 80, 512, night ? "#243554" : "#5c93a5");
		for (let j = 0; j < 216; j++) r(1568 + pick(66), -192 + pick(214), 3 + pick(9), 1, "#c9f9ff54");
		r(1560, 24, 80, 296, ["#a6af65", "#839855", "#bb8749", "#cedbe1"][season]);
		fence(1563, 6, 7);
		tree(1627, 87, 37, season);
		planks(1563, 261, 79, 59);
		for (let i = 0; i < 100; i++) r(1564 + pick(78), 100 + pick(151), 4, 1, "#68554040");
	}
	function terrace(night) {
		r(1248, -192, 320, 270, night ? "#323656" : "#cfa878");
		planks(1248, -32, 320, 112);
		for (let j = 0; j < 8; j++) {
			const x = 1252 + 39 * j;
			tile(x, -183, 40, 148, ink, night ? "#344668" : "#91c4ce", ivory);
			for (let k = 0; k < 37; k++) {
				const h = 43 + Math.sin((x + k) * 0.05) * 24 + Math.cos((x + k) * 0.11) * 6;
				r(x + 1 + k, -38 - h, 1, h, night ? "#223954" : "#558389");
				r(x + 1 + k, -60, 1, 22, night ? "#2b4860" : "#73aebf");
			}
			for (let k = 0; k < 5; k++) r(x + 4 + pick(26), -56 + pick(14), 8, 1, "#fff7ea88");
			beam(x, -180, 4, 150);
		}
		beam(1248, -192, 320, 11);
		beam(1248, -36, 320, 10);
		beam(1248, 70, 320, 11);
		beam(1560, -191, 8, 270);
		for (let x = 1260; x < 1560; x += 16) {
			r(x, -182, 1, 7 + (x % 9), wood);
			oval(x, -174 + (x % 9), 2, 3, ivory);
		}
		rug(1296, -15, 157, 78, "#804453", honey);
		rug(1300, -11, 149, 70, "#583947", "#e6bc94");
		for (const x of [1287, 1438]) {
			tile(x, -102, 19, 72, ink, wood, honey);
			for (const y of [-85, -51]) {
				oval(x + 9, y, 8, 9, ink);
				oval(x + 9, y, 5, 6, "#655064");
				oval(x + 9, y, 2, 2, ivory);
			}
		}
		beam(1302, -160, 142, 9);
		tile(1307, -151, 132, 95, ink, "#e3c79c", ivory);
		for (let j = 0; j < 2; j++) {
			const x = 1296 + j * 111;
			tile(x, 0, 24, 26, ink, "#be7251", honey);
		}
		tile(1306, -25, 112, 49, ink, "#964c43", "#ffab76");
		for (let j = 0; j < 4; j++) {
			const x = 1309 + 27 * j;
			tile(x, -22, 27, 27, wood, "#be6953", "#efb085");
			tile(x, 5, 27, 14, wood, "#e28c64", ivory);
			r(x + 12, -10, 3, 3, honey);
		}
		for (const x of [1280, 1462]) {
			lamp(x, -48);
			oval(x, -59, 14, 6, honey);
			r(x - 9, -68, 19, 7, ivory);
		}
		tile(1472, -26, 74, 32, ink, blue, ivory);
		for (let j = 0; j < 5; j++) beam(1474, -22 + 5 * j, 70, 5);
		beam(1470, 0, 78, 9);
		pot(1545, -39, 1.1);
		for (const x of [1456, 1508, 1537]) pot(x, 65, 0.76);
		for (let j = 0; j < 3; j++) {
			const x = 1305 + j * 40;
			tile(x, -14, 19, 17, ink, j === 1 ? blue : ivory, honey);
			oval(x + 9, -6, 4, 4, oak);
			r(x + 7, -7, 4, 2, honey);
		}
		for (const x of [1254, 1547])
			for (let j = 0; j < 140; j++) {
				const a = 8 + Math.floor(Math.abs(93 - j) * 0.22);
				r(x === 1254 ? x : x - a, -179 + j, a, 1, j % 13 ? "#843d49" : "#a85c53");
				r(x === 1254 ? x + a : x - a, -179 + j, 2, 1, honey);
			}
	}
	function hall() {
		planks(1248, 82, 320, 240);
		for (let j = 0; j < 11; j++)
			for (let k = 0; k < 26; k++)
				tile(
					1250 + k * 12,
					84 + 12 * j,
					13,
					13,
					"#736263",
					k < 14 ? ((j + k) % 2 ? "#99b5bc" : "#b8ced0") : (j + k) % 2 ? "#ecd7bc" : "#d5b389",
					ivory,
				);
		for (const x of [1248, 1417, 1558]) beam(x, 80, 8, x === 1417 ? 138 : 177);
		// Basin, mirror, enamel bathtub and WC.
		tile(1300, 91, 46, 44, ink, oak, honey);
		tile(1304, 95, 38, 35, ink, "#99bdcf", ivory);
		for (let j = 0; j < 21; j++) r(1308 + j, 122 - j, 4, 2, ivory);
		tile(1296, 143, 48, 35, wood, oak, honey);
		for (const x of [1299, 1321]) {
			tile(x, 149, 21, 26, wood, "#b77a52", honey);
			r(x + 9, 153, 4, 2, ink);
		}
		tile(1292, 137, 56, 10, wood, ivory, "#fffaeb");
		oval(1320, 139, 16, 4, blue);
		oval(1320, 138, 13, 3, "#bce1e9");
		r(1319, 130, 3, 9, ink);
		r(1319, 129, 9, 3, ink);
		tile(1350, 142, 60, 34, ink, "#d5d8c7", ivory);
		for (const x of [1354, 1401]) beam(x, 175, 6, 5);
		r(1353, 170, 54, 3, "#99b6b8");
		r(1354, 151, 4, 17, ivory);
		oval(1380, 143, 30, 9, ink);
		oval(1380, 142, 29, 8, ivory);
		oval(1380, 142, 25, 5, "#75bec4");
		for (let j = 0; j < 7; j++) oval(1364 + j * 6, 140 + pick(4), 3, 2, ivory);
		beam(1352, 100, 54, 4);
		for (let j = 0; j < 3; j++) tile(1356 + 16 * j, 101, 14, 23, wood, j === 1 ? "#a76154" : ivory, honey);
		tile(1261, 135, 25, 22, ink, ivory, "#ffffff");
		tile(1265, 157, 18, 19, ink, "#d6cbc4", ivory);
		oval(1274, 157, 15, 7, ink);
		oval(1274, 156, 14, 6, ivory);
		oval(1274, 156, 10, 4, blue);
		for (const x of [1433, 1483]) {
			tile(x, 122, 48, 56, ink, "#c1c7cc", ivory);
			r(x + 4, 126, 39, 6, blue);
			r(x + 30, 127, 7, 3, "#8be5ca");
			for (const [a, b] of [
				[19, ink],
				[17, "#96949f"],
				[14, "#344360"],
			])
				oval(x + 24, 154, a, a, b);
		}
		beam(1430, 111, 122, 9);
		for (let j = 0; j < 8; j++)
			tile(1434 + j * 14, 93 + (j % 3) * 3, 10, 19 - (j % 3) * 3, wood, [ivory, blue, "#c98369"][j % 3], ivory);
		tile(1522, 163, 30, 22, wood, "#c58652", honey);
		for (let j = 0; j < 6; j++) r(1525 + j * 5, 165, 2, 18, wood);
		for (let j = 0; j < 4; j++) oval(1524 + j * 7, 162, 5, 4, j % 2 ? ivory : blue);
		for (const [x, w] of [
			[1250, 85],
			[1378, 93],
			[1514, 52],
		])
			beam(x, 211, w, 9);
		rug(1302, 267, 238, 47, "#73404a", "#edbe8d");
		rug(1306, 271, 230, 39, "#8e534c", "#c18b60");
		// Pantry, preparation island and pots, shoe bench, umbrella stand, coat hooks.
		tile(1252, 201, 39, 65, ink, "#9db7bc", ivory);
		r(1255, 204, 3, 59, "#c7e0d6");
		r(1287, 204, 3, 59, "#788397");
		r(1256, 260, 30, 3, "#536774");
		r(1254, 225, 35, 3, ink);
		r(1281, 232, 3, 17, wood);
		r(1260, 209, 10, 11, ivory);
		r(1263, 207, 4, 4, "#c65740");
		tile(1383, 238, 80, 29, ink, oak, honey);
		tile(1380, 232, 86, 10, wood, ivory, "#fff7e4");
		for (let j = 0; j < 3; j++) {
			tile(1386 + 25 * j, 244, 24, 20, wood, "#ba7753", honey);
			r(1395 + 25 * j, 247, 5, 2, ink);
		}
		for (let j = 0; j < 4; j++) tile(1386 + j * 10, 221, 8, 12, ink, [blue, ivory, "#ba6554", "#76908b"][j], honey);
		oval(1446, 231, 12, 5, wood);
		for (let j = 0; j < 5; j++) oval(1438 + j * 4, 227 + pick(4), 4, 4, j % 2 ? "#e78736" : "#be4931");
		beam(1514, 244, 42, 25);
		for (let j = 0; j < 4; j++) {
			oval(1519 + j * 10, 261, 4, 3, ink);
			r(1516 + j * 10, 258, 6, 2, ivory);
		}
		for (const x of [1522, 1541]) {
			r(x, 216, 2, 12, wood);
			tile(x - 7, 225, 16, 20, ink, x === 1522 ? blue : "#b85332", honey);
			r(x, 226, 2, 17, ivory);
		}
		tile(1304, 243, 24, 23, wood, oak, honey);
		for (let j = 0; j < 3; j++) {
			r(1307 + j * 8, 220, 2, 24, ink);
			oval(1309 + j * 8, 221, 3, 2, honey);
			r(1306 + j * 8, 230, 5, 18, [blue, "#ce5c41", ivory][j]);
		}
		for (const x of [1557, 1572]) beam(x, 212, 7, 45);
		beam(1557, 306, 22, 10);
		lamp(1583, 213);
	}
	function paint(season, night, collected = 0) {
		seed = 107;
		serviceLane(season, night);
		terrace(night);
		hall();
		court.paint(season, night, collected);
		for (const y of [28, 266]) {
			planks(1233, y, 27, 40);
			for (const k of [y - 4, y + 40]) beam(1233, k, 27, 5);
		}
	}
	const doors = new Map();
	let running = false,
		film = 0;
	function slide(id, near, dt, still) {
		let a = doors.get(id) ?? 0;
		a = still ? Number(near) : Math.max(0, Math.min(1, a + (near ? 1 : -1) * dt * 3));
		doors.set(id, a);
		return a;
	}
	function animate(t, dt, actors, night, still, season, weather) {
		const near = (x, y, d) => actors.some((p) => Math.hypot(x - p.x, y - p.y) < d);
		const opening = slide("entry", near(1568, 284, 56), dt, still);
		const y = 242 - opening * 53;
		tile(1555, y, 20, 64, ink, oak, honey);
		tile(1558, y + 6, 14, 30, wood, "#74a1ac", ivory);
		r(1564, y + 7, 2, 27, wood);
		r(1558, y + 18, 14, 2, wood);
		oval(1570, y + 42, 2, 2, honey);
		for (const x of [1356, 1492]) {
			const a = slide(
				x,
				actors.some((p) => p.path.length > 0 && Math.hypot(p.x - x, p.y - 213) < 38),
				dt,
				still,
			);
			for (const d of [-1, 1]) {
				const u = x + (d > 0 ? 0 : -22) + d * 21 * a;
				tile(u, 177, 22, 43, ink, wood, honey);
				for (let j = 0; j < 3; j++) tile(u + 3, 180 + j * 10, 16, 10, wood, "#bfccbf", ivory);
				r(u + 10, 181, 2, 28, oak);
			}
		}
		for (const x of [1457, 1507]) {
			const a = running || near(1492, 196, 22) ? t * 3 : 1;
			for (let j = 0; j < 4; j++)
				oval(x + Math.sin(a + j) * 7, 154 + Math.cos(a + j) * 7, 5, 4, [ivory, "#7ca9be", "#e59581", blue][j]);
			r(x - 9, 146, 3, 4, ivory);
		}
		for (let j = 0; j < 4; j++) {
			const v = (t * 6 + j * 13) % 31;
			r(1363 + j * 10 + Math.sin(v * 0.5) * 2, 139 - v, 2, 5, "#fffaee9c");
		}
		// A silent, original lantern-slide film.
		const scene = film ? Math.floor(t / 8) % 3 : 0;
		r(1312, -145, 122, 82, ["#344165", "#bc795e", "#4d8ba1"][scene]);
		oval(1408, -125, 10, 10, ivory);
		for (let j = 0; j < 122; j++) {
			const h = 16 + Math.sin(j * 0.1) * 8 + Math.cos(j * 0.04) * 9;
			r(1312 + j, -87 - h, 1, h, "#283247");
		}
		r(1312, -88, 122, 25, "#416888");
		for (let j = 0; j < 70; j++)
			r(1312 + ((j * 33 + (film ? t * 3 : 0)) % 117), -87 + ((j * 7) % 23), 4, 1, "#edded375");
		const ship = 1329 + (film ? (t * 8) % 89 : 34);
		for (let j = 0; j < 16; j++) r(ship, -102 + j, j, 1, ivory);
		r(ship - 9, -84, 26, 4, honey);
		r(ship, -104, 1, 22, wood);
		if (film) haze(1370, -100, 95, "#ffeebb4a");
		court.animate(t, actors, night, season, weather);
		if (night)
			for (const [x, y] of [
				[1584, 205],
				[1280, -55],
				[1462, -55],
			])
				haze(x, y, 49, "#ffbd636d");
	}
	return {
		railing: court.railing,
		drawTree(x, y, k, season) {
			seed = x * 17 + y * 13;
			tree(k + 24, k * 3, k, season);
		},
		play() {
			film = true;
		},
		paint,
		animate,
		sway: court.sway,
		toggle() {
			running = !running;
			return running;
		},
		project() {
			film = !film;
			return film;
		},
	};
}
