// Coordinates are feet on the ground plane. Keep water, porch openings and
// the projected footprints here so rendering and path finding share them.
export const worldWidth = 1640,
	worldHeight = 960,
	groundHeight = 672;
export const yardStops = {
	swing: [664, 512],
	dock: [288, 640],
	orchard: [552, 468],
	teaHouse: [1448, 448],
	gate: [1080, 616],
	eastWalk: [1596, 500],
	veranda: [368, 360],
};
const doors = [
	[252, 292],
	[880, 924],
];
const openings = [
	[252, 312],
	[512, 580],
	[876, 944],
	[1104, 1172],
];
const within = (x, pairs) => pairs.some(([a, b]) => x >= a && x <= b);
const bank = (x) => Math.round(520 + x * 0.105 + 19 * Math.sin(x / 91) + 7 * Math.cos(x / 33));
export const trees = [
	[56, 476, 55],
	[156, 494, 49],
	[440, 480, 47],
	[783, 485, 52],
	[1012, 494, 49],
	[1190, 535, 47],
	[1590, 628, 26],
	[864, 606, 36],
];
export function gardenFloor(x, y) {
	if (x < 16 || x > 1616 || y > 656) return false;
	if (y < 340) return x >= 1584 || within(x, doors);
	if (x >= 1244 && x < 1576 && y < 524) {
		if (x < 1272) return y >= 436 && y <= 480;
		if (x > 1544) return false;
		if (y > 490) return false;
		if (y < 406) return false;
		if (y < 436) return x >= 1368 && x <= 1460;
		return !(x >= 1464 && x <= 1532 && y <= 475);
	}
	if (x >= 1576 && y <= 528) return x >= 1584 && x <= 1612;
	if (y < 380) return x <= 1228;
	if (y < 406) return within(x, openings);
	if (x >= 260 && x <= 316 && y >= 494) return y <= 644;
	if (y > bank(x) - 18 && x < 965) return false;
	if (x >= 965 && y > 616) return x >= 1052 && x <= 1112;
	if (trees.some(([u, v]) => Math.abs(u - x) <= 32 && Math.abs(v - y) <= 22)) return false;
	if (x >= 612 && x <= 712 && y >= 443 && y < 510) return false;
	if (x >= 1244 && x <= 1472 && y >= 524 && y <= 580) return false;
	if (x >= 926 && x <= 988 && y >= 548 && y <= 588) return false;
	return true;
}
export function courtyard({ r, oval, tile, shadow, pot, haze, rug, beam, planks, fence, lamp, pick }) {
	const ink = "#30263a",
		oak = "#754538",
		gold = "#e7af70",
		cream = "#fff2c9";
	function bush(x, y, k, season) {
		const colors = [
			["#875261", "#bd7882", "#fca89b"],
			["#295044", "#477643", "#a8bc61"],
			["#773933", "#c15e35", "#e9a33c"],
			["#374662", "#728ca4", "#ebf6fa"],
		][season];
		for (let j = 0; j < k; j++) {
			const a = x + pick(26) - 12,
				b = y - pick(10);
			oval(a, b, 8, 6, colors[0]);
			oval(a, b - 3, 7, 5, colors[1]);
			oval(a - 1, b - 5, 6, 3, colors[2]);
			r(a - 2, b - 7, 3, 1, cream);
		}
	}
	function trail(x, y, u, v, n) {
		for (let i = 0; i <= n; i++) {
			const a = x + ((u - x) * i) / n + Math.sin(i * 0.87) * 3,
				b = y + ((v - y) * i) / n;
			for (let j = -1; j <= 1; j++) {
				const m = a + j * (Math.abs(y - v) > Math.abs(x - u) ? 15 : 4) + pick(6),
					l = b + j * (Math.abs(y - v) > Math.abs(x - u) ? 1 : 9) + pick(4);
				oval(m, l, 10, 6, "#73574a");
				oval(m, l - 2, 10, 5, ["#b9997d", "#c9aa89", "#c7b09a"][pick(3)]);
				r(m - 6, l - 5, 9, 1, "#ffdfac");
				r(m - 2, l - 2, 4, 1, "#9e7e67");
			}
		}
	}
	function hillside(season, night, collected) {
		const grass = ["#a4ac62", "#809452", "#bf8246", "#c9d8e5"][season];
		r(0, 312, 1640, 360, grass);
		for (let j = 0; j < 7500; j++) {
			const x = pick(1640),
				y = 320 + pick(353);
			r(x, y, 3 + pick(6), 1, j % 2 ? "#59384922" : "#fff3c535");
			if (j % 20 === 0 && season !== 3) {
				r(x, y - 4, 1, 4, "#605e34");
				oval(x, y - 4, 2, 1, [cream, "#e79561", "#ffda72"][pick(3)]);
			}
		}
		for (let x = 0; x < 984; x++) {
			const y = bank(x) + Math.max(0, x - 922) ** 2 * 0.046;
			r(x, y, 1, 174, night ? "#203a58" : "#497e92");
			r(x, y, 1, 18, "#2b525f");
			r(x, y - 4, 1, 15, "#65434a");
			r(x, y - 7, 1, 6, "#8e6554");
			r(x, y - 9, 1, 4, season === 3 ? "#edf6ff" : "#706b3b");
			if (x % 11 === 0) r(x, y, 1, 10, ink);
		}
		for (let j = 0; j < 1600; j++) {
			const x = pick(920),
				y = bank(x) + 18 + pick(139);
			r(x, y, 2 + pick(13), 1, j % 2 ? "#d3f6ff33" : "#10294244");
		}
		for (let j = 0; j < 98; j++) {
			const x = pick(920);
			if (Math.abs(x - 288) < 52) continue;
			const y = bank(x) - 10;
			oval(x, y + 9, 7, 4, "#54474c");
			oval(x, y + 7, 6, 3, "#958178");
			for (let k = 0; k < 4; k++) r(x + k * 2, y - pick(9), 2, 9, season === 3 ? "#e3eefb" : "#666735");
		}
		trail(275, 392, 285, 516, 11);
		trail(546, 393, 548, 475, 7);
		trail(280, 486, 552, 488, 16);
		trail(551, 485, 892, 539, 21);
		trail(906, 388, 896, 530, 13);
		trail(891, 532, 1085, 545, 11);
		trail(1082, 541, 1082, 678, 13);
		trail(1081, 550, 1238, 455, 12);
		trail(1136, 405, 1130, 506, 8);
		// A pier projects out over the bend, rather than terminating at the map edge.
		for (let i = 0; i < 15; i++) {
			const y = 508 + 10 * i;
			beam(245, y, 86, 11);
			r(248, y + 5, 80, 1, "#bd855c");
			for (const x of [251, 322]) r(x, y + 3, 2, 2, ink);
		}
		for (const x of [244, 326]) {
			for (let j = 0; j < 4; j++) {
				const y = 511 + 44 * j;
				beam(x, y - 16, 9, 33);
				oval(x + 4, y - 15, 6, 3, gold);
				oval(x + 4, y - 15, 3, 1, oak);
				r(x, y + 17, 9, 5, "#20324a77");
			}
			lamp(x + 4, 608);
		}
		for (const [x, n] of [
			[984, 5],
			[1126, 42],
		])
			fence(x, 615, n);
		for (const x of [1039, 1117]) {
			beam(x, 568, 12, 80);
			lamp(x + 6, 567);
		}
		for (let j = 0; j < 9; j++) {
			beam(1023 + j * 2, 555 + j, 121 - j * 4, 3);
			r(1024 + j * 2, 556 + j, 117 - j * 4, 1, "#4d5368");
		}
		for (let j = 0; j < 55; j++) {
			const a = 1234 - j * 1.2;
			r(a, 404 + j, 1574 - a, 1, "#3d22312b");
		}
		for (const x of [1252, 1460]) beam(x, 523, 6, 49);
		for (let j = 0; j < 209; j++) r(1254 + j, 529 + Math.sin(j / 66) * 6, 1, 2, ink);
		for (let j = collected; j < 7; j++) {
			const x = 1260 + j * 27,
				y = 530 + Math.sin(j * 0.46) * 6;
			tile(x, y, 22, j % 2 ? 37 : 29, oak, [cream, "#d98471", "#a1b6cc"][j % 3], cream);
			r(x + 3, y - 3, 2, 6, gold);
			r(x + 16, y - 3, 2, 6, gold);
			r(x + 4, y + 6, 2, 18, "#8e695750");
		}
		for (let i = 0; i < 3; i++) {
			beam(928, 541 + i * 13, 61, 14);
			for (let j = 0; j < 9; j++) {
				const x = 931 + j * 6,
					y = 540 + i * 13;
				oval(x, y, 5, 5, season === 3 ? "#cbe2eb" : "#586039");
				oval(x, y - 4, 3, 3, season === 3 ? "#f2fbff" : j % 2 ? "#df7647" : "#ffd27b");
			}
		}
		for (const x of [321, 579, 859, 1176]) lamp(x, 385);
		for (const x of [344, 730, 1210]) lamp(x, 492);
	}
	function porch(season) {
		// Recess the front wall behind the floor. Only the openings cross the rail.
		r(0, 319, 1250, 83, ink);
		planks(0, 320, 1248, 72);
		for (const [x, u] of doors) {
			planks(x - 4, 307, u - x + 8, 24);
			for (const a of [x - 8, u + 1]) beam(a, 302, 7, 26);
		}
		r(0, 319, 1248, 18, "#30192849");
		r(0, 320, 1248, 7, "#28202a66");
		for (const [x, w] of [
			[0, 249],
			[295, 582],
			[927, 321],
		]) {
			beam(x, 307, w, 14);
			r(x, 317, w, 7, "#382634");
			r(x, 320, w, 2, "#b66f48");
			for (let i = x + 12; i < x + w - 15; i += 52) r(i, 311, 4, 3, gold);
		}
		for (const [x, u] of openings) {
			for (let j = 0; j < 5; j++) {
				beam(x - 5 - j * 2, 381 + j * 6, u - x + 9 + j * 4, 7);
				r(x - j, 383 + j * 6, u - x + 2 * j, 1, "#d89355");
			}
		}
		for (const [x, w] of [
			[0, 242],
			[324, 175],
			[592, 270],
			[956, 135],
			[1185, 70],
		]) {
			beam(x, 384, w, 17);
			r(x, 392, w, 5, "#5f3933");
			r(x, 401, w, 5, "#41293a52");
			for (let i = 5; i < w - 3; i += 9) r(x + i, 371, 3, 17, oak);
			beam(x, 367, w, 6);
			for (let i = 3; i < w; i += 50) {
				beam(x + i - 2, 362, 7, 32);
				r(x + i - 1, 362, 5, 2, cream);
				if (i % 100 === 3) bush(x + i, 389, 5, season);
			}
		}
		for (const x of [13, 213, 361, 487, 624, 836, 1043, 1204]) {
			r(x - 4, 322, 12, 56, "#35183038");
			beam(x - 5, 318, 9, 26);
			beam(x - 9, 317, 17, 6);
			oval(x, 330, 5, 7, "#cf683f");
			r(x - 3, 325, 4, 9, "#ffda89");
		}
	}
	function pavilion(season) {
		// Projected hip roof over the tea pavilion, cut away below the ridge.
		for (let j = 0; j < 174; j++) r(1250 + j * 0.28, 346 + j, 325, 3, "#35254340");
		r(1244, 312, 322, 210, ink);
		planks(1250, 320, 312, 192);
		r(1248, 326, 310, 84, "#38233368");
		for (const j of [0, 1, 2, 3, 4]) {
			const x = 1260 + j * 57;

			tile(x, 350, 57, 59, ink, "#532e38", gold);
			for (let i = 0; i < 6; i++) {
				tile(x + 3 + i * 8, 353, 9, 53, oak, "#eac79b", cream);
				for (let k = 0; k < 4; k++) r(x + i * 8 + 4, 362 + k * 12, 8, 1, oak);
			}
		}
		for (const x of [1248, 1381, 1460, 1552]) {
			beam(x, 330, 11, 84);
			beam(x - 3, 403, 17, 13);
		}
		rug(1315, 411, 204, 74, "#644045", "#daa468");
		rug(1319, 415, 196, 66, "#8d5345", "#ce9068");
		for (const x of [1278, 1531]) pot(x, 422, 1.18);
		for (const d of [-1, 1]) tile(1494 + d * 23, 432, 23, 38, ink, "#5c6483", "#bdb8b0");
		oval(1492, 450, 29, 16, ink);
		oval(1492, 447, 28, 14, oak);
		oval(1492, 444, 28, 14, gold);
		oval(1492, 443, 24, 12, "#b7754b");
		oval(1491, 441, 9, 7, ink);
		oval(1491, 438, 8, 6, "#365463");
		r(1489, 431, 5, 3, cream);
		for (const x of [1476, 1509]) {
			oval(x, 447, 5, 3, cream);
			oval(x, 446, 3, 2, oak);
		}
		for (const [x, y, w] of [
			[1243, 415, 13],
			[1243, 487, 13],
			[1554, 408, 12],
		])
			beam(x, y, w, 35);
		for (let j = 0; j < 53; j++) {
			const x = 1243 + Math.round((52 - j) * 0.89),
				y = 310 + j,
				w = 1576 - x - (x - 1243);
			r(x - 2, y, w + 4, 2, ink);
			for (let k = 0; k < w; k += 12) {
				const edge = k < 4 || k > w - 12;
				r(
					x + k,
					y,
					Math.min(12, w - k),
					1,
					edge ? gold : ["#38364b", "#505171", "#62647a", "#525978", "#475372", "#3b3e58"][j % 6],
				);
				r(x + k, y, 1, 1, "#282838");
			}
		}
		beam(1280, 307, 256, 8);
		beam(1233, 363, 348, 9);
		for (let j = 0; j < 19; j++) {
			beam(1246 + j * 18, 371, 7, 6);
			r(1249 + j * 18, 371, 2, 2, cream);
		}
		for (const x of [1261, 1371, 1470, 1551]) {
			r(x, 371, 1, 9, ink);
			oval(x, 389, 7, 10, ink);
			oval(x, 388, 6, 9, "#cd5837");
			r(x - 2, 381, 4, 14, "#ffbd68");
			r(x, 397, 1, 5, gold);
		}
		for (let i = 0; i < 7; i++) {
			const x = 1250 + i * 50;
			beam(x, 493, 8, 29);
			bush(x, 518, 5, season);
		}
		beam(1244, 499, 322, 7);
		beam(1244, 515, 322, 8);
	}
	// Continue the doorstep to the gate around the outside of the tea room.
	function eastPath(season, night) {
		for (let i = 0; i < 16; i++) {
			const x = 1596 + Math.sin(i * 0.54) * 3,
				y = 334 + i * 12;
			for (const d of [-1, 1]) {
				const u = x + d * 9;
				oval(u, y, 10, 6, "#73574a");
				oval(u, y - 2, 10, 5, i % 2 ? "#ceb99e" : "#b89a7f");
				r(u - 5, y - 5, 9, 1, cream);
			}
		}
		trail(1592, 525, 1502, 597, 7);
		trail(1495, 598, 1242, 598, 15);
		trail(1232, 596, 1092, 551, 9);
		for (let i = 0; i < 4; i++) {
			beam(1567 + i * 3, 309 + i * 6, 61 - i * 6, 8);
			r(1569 + i * 3, 311 + i * 6, 56 - i * 6, 1, gold);
		}
		// A return fence turns the corner inside the visible frame.
		for (let i = 0; i < 26; i++) {
			const y = 302 + i * 13;
			beam(1626, y, 7, 14);
			r(1627, y + 1, 2, 12, gold);
			if (i % 3 === 0) {
				beam(1623, y - 8, 12, 24);
				r(1625, y - 7, 8, 3, season === 3 ? cream : gold);
			}
		}
		for (let i = 0; i < 16; i++) if (i % 3 !== 1) bush(1640, 331 + i * 21, 3, season);
		for (const [x, y] of [
			[1573, 387],
			[1570, 462],
			[1491, 542],
			[1200, 615],
			[1486, 626],
		])
			bush(x, y, 5, season);
		for (const [x, y] of [
			[1618, 347],
			[1618, 488],
			[1484, 531],
			[1208, 563],
		])
			lamp(x, y);
		for (let i = 0; i < 24; i++) {
			const u = 1252 + i * 9;
			oval(u, 575, 6, 4, "#7e634d");
			oval(u, 573, 5, 3, season === 3 ? "#e6edf2" : "#948c56");
		}
		if (night) r(1579, 336, 37, 177, "#ffbf6622");
	}
	function paint(season, night, collected = 0) {
		hillside(season, night, collected);
		porch(season);
		pavilion(season);
		eastPath(season, night);

		for (const [x, y] of [
			[45, 490],
			[132, 501],
			[426, 485],
			[492, 481],
			[765, 494],
			[801, 495],
			[1022, 502],
			[1164, 547],
			[1549, 624],
			[1592, 631],
			[873, 610],
		])
			bush(x, y, 11, season);
		// Timber A-frame with a distinct ground shadow.
		shadow(663, 514, 69, 8);
		for (let j = 0; j < 105; j++)
			for (const d of [-1, 1]) {
				const x = 660 + d * (26 + j * 0.22);
				r(x, 400 + j, 9, 2, ink);
				r(x + 2, 400 + j, 5, 2, oak);
				r(x + 3, 400 + j, 1, 2, gold);
			}
		beam(620, 397, 86, 9);
		for (let j = 0; j < 52; j++) {
			const u = pick(1628),
				y = 628 + pick(60);
			if (u < 965 || Math.abs(u - 1080) < 48) continue;
			bush(u, y, 4, season);
		}
		// Low foreground reeds on the near shore, leaving the water open.
		for (const [x, len] of [
			[0, 154],
			[484, 72],
			[632, 82],
		])
			for (let i = 0; i < len; i++) {
				const h = 6 + pick(13) + 6 * Math.cos(i * 0.1);
				r(x + i, 672 - h, 2, h + 3, i % 3 ? "#3a4646" : "#525645");
				if (i % 5 === 1) r(x + i, 669 - h, 2, 7, season === 3 ? "#dcf2ff" : "#dcb779");
			}
	}
	function animate(t, actors, night, season, weather) {
		// Reflections vary with distance from the piles and the wind.
		for (const x of [246, 330])
			for (let j = 0; j < 18; j++)
				r(x + Math.sin(t * 1.6 + j) * 5, 645 + j, 5 + Math.sin(j) * 3, 1, night ? "#ffe39894" : "#553b486a");
		for (let k = 0; k < 3; k++) {
			const x = 372 + Math.sin(t * 0.2 + k) * 27 + 54 * k,
				y = 621 + Math.sin(t * 0.52 + k) * 11;
			oval(x, y + 2, 9, 2, "#a3dfe698");
			oval(x, y, 6, 3, cream);
			oval(x + 4, y - 4, 3, 3, k === 0 ? "#375958" : cream);
			r(x + 6, y - 4, 4, 2, gold);
			r(x + 4, y - 5, 1, 1, ink);
			r(x - 4, y - 1, 6, 2, "#d79055");
		}

		for (const x of [1308, 1524]) {
			const a = Math.sin(t * 1.7 + x) * 2;
			r(x, 374, 1, 10, ink);
			oval(x, 386, 4, 4, "#b2d7e3");
			r(x - 2, 385, 2, 2, cream);
			r(x + a * 0.6, 389, 1, 5, ink);
			r(x - 1 + a, 393, 3, 8, "#da6851");
		}
		const seated = actors.some(
				(p) => p.lounge === "swing" || (p.trip?.destination === "swing" && p.trip.arrived != null),
			),
			dx = sway(t, seated);
		for (const x of [645, 683]) for (let j = 0; j < 98; j++) r(x + (dx * j) / 98, 405 + j, 2, 1, j % 4 ? oak : gold);
		beam(638 + dx, 500, 52, 9);
		tile(641 + dx, 494, 46, 8, ink, "#ae5040", cream);
		for (let j = 0; j < 100; j++) {
			const x = (j * 73 + t * 5) % 908;
			if (Math.abs(x - 286) < 53) continue;
			r(x, bank(x) + 22 + ((j * 7) % 95), 8, 1, night ? "#c1dfff66" : "#dafbff94");
		}
		for (let j = 0; j < 20; j++)
			r(210 + Math.sin(j * 13 + t) * 11, 566 + j * 5, 6 + Math.cos(j + t) * 5, 1, night ? "#ffe6aa92" : "#fffdfc80");
		for (let j = 0; j < 72; j++) {
			const v = (j * 39 + t * 7) % 171,
				u = 53 + j * 21 + Math.sin(t + j) * 9;
			if (season !== 1 && !(u > 1230 && v < 140))
				r(u, 376 + v, season === 3 ? 1 : 3, 2, ["#ffbabc", cream, "#e98336", "#fffaff"][season]);
		}
		if (season !== 3)
			for (let j = 0; j < 16; j++) {
				const x = 77 + j * 72 + Math.sin(t * 0.7 + j) * 26,
					y = 465 + Math.sin(t + j * 4) * 35;
				if (night) {
					haze(x, y, 9, "#fff7657a");
					r(x, y, 2, 2, cream);
				} else {
					for (const d of [-1, 1])
						oval(x + d * 2, y, 1 + Math.abs(Math.sin(t * 7)) * 2, 3, season === 0 ? "#e06280" : cream);
					r(x, y - 2, 1, 5, ink);
				}
			}
		if (weather >= 51) {
			const snow = [71, 73, 75, 77, 85, 86].includes(weather);
			for (let j = 0; j < 310; j++) {
				const x = (j * 43 + Math.sin(j + t) * 8) % 1638,
					y = 345 + ((j * 13 + t * (snow ? 13 : 125)) % 330);
				if (x > 1240 && y < 520) continue;
				r(x, y, 1, snow ? 1 : 5, "#e4eeff92");
			}
		}
		if (night) {
			for (const [x, y] of [
				[1618, 347],
				[1618, 488],
				[1484, 531],
				[1208, 563],
			])
				haze(x, y, 39, "#ffc76b98");
			for (const x of [13, 213, 361, 487, 624, 836, 1043, 1204]) haze(x, 331, 29, "#ff965480");
			for (const x of [321, 579, 859, 1176]) haze(x, 381, 42, "#ffbd6388");
			for (const x of [344, 730, 1210]) haze(x, 489, 47, "#ffc76b90");
			for (const x of [248, 330]) haze(x, 605, 64, "#ffcc8286");
			for (const x of [1261, 1371, 1470, 1551]) haze(x, 389, 36, "#ffad5a80");
			for (const x of [1045, 1123]) haze(x, 564, 46, "#ffbd7784");
			if (actors.some((p) => p.x > 1240 && p.y > 406 && p.y < 510)) haze(1418, 424, 143, "#ffc37577");
		}
	}
	function sway(t, occupied) {
		return Math.sin(t * 1.75) * (occupied ? 10 : 4);
	}
	function railing() {
		for (const [x, w] of [
			[0, 242],
			[324, 175],
			[592, 270],
			[956, 135],
			[1185, 59],
		]) {
			for (let i = 5; i < w - 3; i += 9) r(x + i, 371, 3, 13, oak);
			beam(x, 367, w, 6);
			for (let i = 3; i < w; i += 50) {
				beam(x + i - 2, 362, 7, 22);
				r(x + i - 1, 362, 5, 2, cream);
			}
		}
	}
	return { paint, animate, sway, railing };
}
