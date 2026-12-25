// The east wing shares the studio floor and camera. Only moving details are repainted.
export function eastWing({ r, box, tile, oval, pot, rand, rug, shelf, cup, vine, haze, leaf, shadow }) {
	const ink = "#302037",
		brass = "#ffc675",
		cream = "#fff0be",
		mahogany = "#68353b",
		jade = "#57dec2";
	function post(x, y, h) {
		tile(x - 5, y, 11, h, mahogany, "#745544", brass);
		for (const v of [y, y + h - 6]) tile(x - 7, v, 15, 7, ink, mahogany, brass);
		r(x + 1, y + 8, 2, h - 16, "#582d36");
	}
	function fireplace() {
		for (let j = 0; j < 12; j++)
			for (let k = 0; k < 5; k++)
				tile(
					630 + k * 11 + (j % 2) * 3,
					4 + j * 6,
					12,
					7,
					mahogany,
					["#81543e", "#9e6748", "#865241"][rand(3)],
					"#d2834f",
				);
		tile(626, 38, 62, 44, mahogany, "#984531", "#cc7140");
		tile(623, 34, 68, 7, mahogany, "#c98147", brass);
		box(635, 48, 44, 30, ink, mahogany);
		oval(657, 52, 20, 8, ink);
		tile(624, 76, 66, 7, ink, "#aa6042", brass);
		for (const x of [629, 676]) tile(x, 43, 7, 34, mahogany, "#ee9851", brass);
		tile(643, 8, 28, 25, mahogany, brass, cream);
		r(646, 11, 22, 19, "#546284");
		oval(659, 17, 4, 4, "#ffda89");
		for (let j = 0; j < 22; j++) {
			const h = Math.floor(6 + 4 * Math.sin(j * 0.46));
			r(646 + j, 30 - h, 1, h, "#214353");
		}
		for (const x of [633, 680]) {
			r(x - 2, 26, 5, 8, cream);
			oval(x, 24, 1, 2, brass);
			haze(x, 24, 10, "#ffaa537f");
		}
	}
	function armchair(x, y) {
		shadow(x, y, 23);
		tile(x - 20, y - 36, 41, 35, mahogany, "#a43946", "#ff9669");
		tile(x - 17, y - 33, 35, 19, "#972f42", "#d9524c", "#f98461");
		for (let j = 0; j < 4; j++) r(x - 13 + j * 8, y - 26, 2, 2, "#912e42");
		tile(x - 18, y - 14, 37, 14, mahogany, "#de694c", "#ff9c61");
		for (const u of [x - 23, x + 15]) tile(u, y - 21, 9, 22, mahogany, "#a93b48", "#ec7454");
		tile(x - 11, y - 21, 16, 13, "#8a5a45", "#f7c987", cream);
		r(x - 7, y - 16, 8, 2, "#b85140");
	}
	function cabinet(x, a) {
		shadow(x, 111, 20);
		tile(x - 17, 47, 35, 65, ink, "#352d54", a);
		tile(x - 18, 44, 37, 10, ink, a, cream);
		for (let k = 0; k < 5; k++) r(x - 11 + k * 5, 48, 3, 3, ink);
		r(x - 14, 56, 29, 24, ink);
		tile(x - 19, 80, 39, 11, ink, "#504579", a);
		r(x - 10, 76, 2, 8, ink);
		oval(x - 9, 76, 2, 2, "#ff5163");
		for (let k = 0; k < 3; k++) r(x + k * 5, 84, 3, 2, k % 2 ? jade : brass);
		tile(x - 6, 94, 13, 10, ink, "#242238", a);
		r(x - 2, 98, 5, 1, brass);
		for (const u of [x - 15, x + 13]) r(u, 91, 2, 17, a);
	}
	function billiards() {
		shadow(938, 129, 55, 7);
		for (const u of [897, 971]) tile(u, 115, 9, 18, ink, mahogany, brass);
		tile(888, 79, 100, 46, ink, mahogany, brass);
		tile(887, 77, 102, 45, mahogany, "#bd6536", brass);
		box(893, 82, 90, 35, "#268578", "#11525c");
		r(896, 84, 84, 1, "#62c59b");
		for (const u of [894, 938, 981]) for (const y of [82, 116]) oval(u, y, 3, 2, ink);
		for (let i = 0; i < 4; i++)
			for (let k = 0; k <= i; k++) {
				const x = 950 + 4 * i,
					y = 99 + 5 * k - i * 2;
				oval(x, y, 2, 2, [cream, "#ff8247", "#303551", brass, "#ec5260"][i + (k % 2)]);
				r(x - 1, y - 1, 1, 1, cream);
			}
		oval(922, 99, 2, 2, cream);
		for (let j = 0; j < 28; j++) r(891 + j, 109 - j * 0.34, 2, 1, brass);
		for (const x of [914, 961]) {
			r(x, 0, 2, 33, ink);
			for (let j = 0; j < 9; j++) r(x - 3 - j, 31 + j, 7 + 2 * j, 1, j < 7 ? "#248374" : ink);
			oval(x, 40, 8, 2, cream);
			haze(x, 42, 32, "#ffdd827d");
		}
	}
	function partition(x, end) {
		tile(x, 176, end - x, 36, "#164958", "#3a8c88", "#97ddc4");
		for (let u = x + 2; u < end - 12; u += 14) {
			tile(u, 178, 14, 29, "#27515b", "#88c4b5", cream);
			for (let j = 0; j < 7; j++) r(u + 2 + j, 191 - j, 1, 4, "#ceeee66e");
			leaf(u + 6, 199, 1, 1);
		}
		tile(x - 1, 206, end - x + 2, 8, mahogany, "#905641", brass);
		for (const u of [x, end]) post(u, 174, 42);
		for (let u = x + 8; u < end; u += 19) vine(u, 175, 7 + rand(12));
	}
	function planter(x, y) {
		shadow(x, y, 24);
		tile(x - 22, y - 17, 45, 17, "#533039", "#b45b3b", "#ffb867");
		for (let i = 0; i < 6; i++) r(x - 19 + 7 * i, y - 13, 2, 12, "#883f38");
		tile(x - 24, y - 21, 49, 7, mahogany, "#e38048", brass);
		for (let j = 0; j < 19; j++) {
			const u = x - 19 + rand(39),
				v = y - 21 - rand(19);
			r(u, v, 1, y - v - 16, "#336747");
			leaf(u, v + 1, j % 2 ? -1 : 1, rand(3));
			if (j % 2) {
				oval(u, v, 3, 3, ["#ff7468", "#fdb53f", "#ffe2e5", "#d493ff"][rand(4)]);
				r(u - 1, v - 1, 2, 2, brass);
			}
		}
	}
	function garden() {
		for (let j = 0; j < 11; j++)
			for (let k = 0; k < 27; k++)
				tile(
					561 + k * 17,
					205 + j * 11,
					18,
					12,
					"#547775",
					["#90a488", "#879f88", "#b4ae8b", "#7fa290"][rand(4)],
					"#d4c696",
				);
		for (const x of [574, 592, 950, 975, 993]) {
			const y = (x > 900 ? 229 : 273) + rand(24);
			r(x - 2, y - 58, 5, 60, mahogany);
			for (let i = 0; i < 21; i++) {
				const u = x - 14 + rand(30),
					v = y - 30 - rand(42);
				oval(u, v, 10, 8, "#21594f");
				oval(u, v - 3, 9, 6, "#388257");
				leaf(u, v - 7, 1, 1);
				if (i % 3 === 0) oval(u + 4, v, 2, 3, "#ffa34a");
			}
		}
		for (const x of [600, 964]) planter(x, x > 900 ? 250 : 294);

		oval(820, 271, 42, 24, "#284d54");
		oval(820, 268, 41, 23, "#dbbb88");
		oval(820, 268, 38, 21, "#207482");
		oval(820, 266, 35, 18, "#299799");
		for (let j = 0; j < 33; j++) {
			const a = j * 0.19,
				x = 820 + 40 * Math.cos(a),
				y = 268 + 22 * Math.sin(a);
			oval(x, y, 5, 3, "#516868");
			oval(x, y - 2, 4, 2, "#a6b7a1");
		}
		for (const [x, y] of [
			[797, 259],
			[805, 255],
			[843, 276],
			[835, 280],
		]) {
			oval(x, y, 6, 3, "#3d6552");
			oval(x, y - 1, 5, 3, "#82b453");
			oval(x, y - 3, 2, 2, "#ffd1d4");
		}
		pot(782, 290, 1.2);
		pot(859, 257, 0.93);

		partition(562, 604);
		partition(713, 804);
		partition(946, 998);
		for (const x of [608, 709, 809, 942]) {
			r(x, 171, 2, 17, ink);
			tile(x - 4, 184, 10, 14, mahogany, "#f5643e", brass);
			r(x - 1, 186, 4, 10, "#ffeb87");
			haze(x, 192, 21, "#ffb144a8");
		}
	}
	function paint() {
		r(561, 6, 194, 65, "#4e433c");
		r(761, 6, 242, 65, "#2a3641");
		for (let x = 766; x < 1000; x += 14) r(x, 9, 2, 56, "#384651");
		for (let y = 69; y < 176; y += 12)
			for (let x = 762; x < 1000; x += 12) r(x, y, 12, 12, ((x - 762 + y - 69) / 12) % 2 ? "#504c5d" : "#444251");
		for (const x of [567, 690]) shelf(x, 74);
		fireplace();
		rug(576, 89, 161, 61, "#694553", "#d7bc8c");
		armchair(602, 124);
		armchair(710, 124);
		for (const x of [632, 680]) {
			tile(x - 7, 109, 15, 13, mahogany, "#bc7645", brass);
			cup(x, 113);
		}
		for (const x of [573, 738]) pot(x, 113, 0.73);
		cabinet(799, "#ff6ca8");
		cabinet(842, "#42e1e3");
		billiards();
		for (let j = 0; j < 16; j++) {
			const x = 779 + rand(209),
				y = 16 + rand(29);
			r(x, y, 5, 1, j % 2 ? jade : brass);
			r(x + 2, y - 2, 1, 5, cream);
		}
		garden();
		for (const x of [558, 758]) {
			post(x, 2, 141);
			post(x, 219, 98);
			vine(x + 2, 19, 43);
			vine(x - 5, 27, 16);
			tile(x - 7, 135, 15, 9, ink, "#c76d39", brass);
		}
	}
	function animate(t, night, boost, age) {
		for (let i = 0; i < 9; i++) {
			const x = 640 + 4 * i,
				h = 7 + Math.round(6 * Math.sin(t * 6 + i * 2)) + Math.round(6 * Math.sin(i * 0.4));
			for (let j = 0; j < h; j++)
				r(
					x + Math.sin(j * 0.4 + t * 5),
					74 - j,
					4,
					1,
					j < h * 0.4 ? "#fff78a" : j < h * 0.7 ? "#ffac23" : "#f34c21",
				);
		}
		haze(657, 69, 44 + 3 * Math.sin(t * 4), "#ff8b358c");
		for (let i = 0; i < 4; i++) r(644 + i * 8, 68 - ((i * 7 + t * 12) % 24), 1, 2, brass);
		for (let j = 0; j < 2; j++) {
			const x = 799 + 43 * j;
			for (let i = 0; i < 10; i++)
				r(x - 11 + ((i * 11) % 22), 58 + ((i * 7 + t * (boost ? 26 : 9)) % 17), 1, 1, cream);
			const u = x + Math.sin(t * (boost ? 6 : 2) + j) * 8;
			for (let k = 0; k < 4; k++) r(u - k, 69 + k, 1 + k * 2, 1, j ? jade : "#ff68a8");
			r(u, 73, 1, 2, brass);
			if (night || boost) haze(x, 66, 34, j ? "#36ffdf66" : "#ff59d562");
		}
		const fed = Math.max(0, Math.min(1, age * 1.5, (6 - age) * 0.7));
		if (fed) {
			for (let i = 0; i < 8; i++) r(815 + i * 1.4, 265 + Math.sin(i * 3 + t) * 3, 1, 1, brass);
			for (let i = 0; i < 28; i++) {
				const a = i * 0.224,
					d = 9 + ((age * 7) % 14);
				r(820 + Math.sin(a) * d, 268 + Math.cos(a) * d * 0.52, 2, 1, "#bcfcfaba");
			}
		}
		for (let i = 0; i < 4; i++) {
			const a = t * 0.7 + 1.57 * i,
				x = 820 + (21 - 13 * fed) * Math.sin(a),
				y = 268 + (9 - 4 * fed) * Math.cos(a);
			oval(x, y, 5, 2, i % 2 ? cream : "#ff9d39");
			r(x - 2, y - 2, 4, 3, "#f35a35");
			r(x - 6 * Math.sign(Math.cos(a)), y - 1, 2, 3, cream);
		}
		for (let i = 0; i < 14; i++) {
			const x = 577 + ((i * 53) % 407) + Math.sin(t + i) * 7,
				y = 236 + ((i * 67) % 61) + Math.cos(i + t) * 6;
			r(x, y, 2, 2, cream);
			haze(x, y, 7, "#fff2509c");
		}
	}
	return { paint, animate };
}
