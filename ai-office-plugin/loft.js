import { stairTop } from "./motion.js";

// The loft is drawn in the same world coordinates as the garden and stairs.
const fabrics = [
	["#315745", "#729f80", "#c2d5ab"],
	["#373248", "#62587e", "#cda8aa"],
	["#50415f", "#927da4", "#efbcf1"],
	["#325267", "#55879a", "#83e3e6"],
	["#763e39", "#b9704c", "#e6c38e"],
];
export function loft({ r, oval, tile, haze, pot, shadow, vine, rug, cup }) {
	const ink = "#2c2936",
		oak = "#51383a",
		honey = "#d4af78",
		cream = "#fff2cc";
	function post(x, y, h) {
		tile(x - 4, y, 9, h, ink, "#61453e", "#a67e5b");
		r(x + 1, y + 1, 1, h - 3, "#ad5a39");
		for (const v of [y, y + h - 5]) tile(x - 5, v, 11, 5, oak, "#886146", honey);
	}
	function lantern(x, y) {
		r(x, y - 10, 1, 11, ink);
		tile(x - 4, y, 9, 12, oak, "#cc542c", honey);
		r(x - 2, y + 2, 5, 8, "#ffcf67");
		r(x, y + 2, 1, 8, cream);
		r(x, y + 12, 1, 4, honey);
		haze(x, y + 5, 16, "#ffb43780");
	}
	function planks(x, y, w, h, tones) {
		for (let j = 0; j < h; j += 8) {
			r(x, y + j, w, 8, ink);
			r(x, y + j + 1, w, 7, tones[(j / 8) % tones.length]);
			r(x, y + j + 1, w, 1, "#ffe39640");
			for (let u = x + ((j * 3) % 47); u < x + w - 3; u += 47) {
				r(u, y + j, 1, 8, "#341d3459");
				r(u + 2, y + j + 3, 1, 1, "#ffeabb80");
			}
		}
	}
	function beam(x, y, w) {
		tile(x, y, w, 13, ink, "#713b37", honey);
		r(x + 1, y + 4, w - 2, 3, "#805345");
		r(x, y + 11, w, 3, ink);
		for (let u = x + 12; u < x + w - 5; u += 48) {
			r(u, y + 2, 5, 9, ink);
			r(u + 2, y + 4, 1, 2, honey);
		}
	}
	function rail(x, y, w) {
		for (let j = x; j < x + w; j += 10) {
			r(j, y - 16, 4, 17, ink);
			r(j + 1, y - 15, 1, 14, "#ac7d55");
		}
		tile(x - 1, y - 19, w + 3, 5, ink, "#7a5243", honey);
		for (let j = x; j <= x + w; j += 40) post(j, y - 22, 24);
	}
	function reading() {
		rug(414, 236, 130, 64, "#564251", "#e6b871");
		for (let i = 0; i < 3; i++) {
			const x = 427 + i * 39;
			tile(x, 205, 39, 40, ink, "#5c3238", honey);
			for (let j = 0; j < 2; j++) {
				const y = 224 + j * 19;
				r(x + 1, y, 37, 3, "#be6742");
				for (let k = 0; k < 7; k++) {
					const h = 8 + ((k * 7 + j + i) % 8);
					tile(
						x + 3 + k * 5,
						y - h,
						5,
						h,
						ink,
						["#bc4f41", "#477977", "#cf9057", "#8a6e85"][(i + j + k) % 4],
						cream,
					);
				}
			}
		}
		tile(421, 226, 106, 43, ink, "#435674", "#a7b9ca");
		tile(422, 248, 105, 25, ink, "#607b94", "#d6ccad");
		// Velvet cushions, tufted seat and a folded checked blanket.
		for (let i = 0; i < 3; i++) {
			const x = 432 + i * 27;
			tile(x, 251, 27, 18, "#34405b", "#748ca6", "#c0cfd5");
			r(x + 1, 265, 25, 3, "#4d6079");
			r(x + 12, 257, 2, 2, "#374864");
			r(x + 13, 259, 2, 1, "#a8ceb4");
		}
		for (let i = 0; i < 3; i++) {
			const x = 444 + 30 * i,
				y = 240 + (i % 2) * 4;
			oval(x, y + 4, 12, 8, "#18394280");
			for (let v = -9; v <= 9; v++) {
				const w = 11 - Math.max(0, Math.abs(v) - 6);
				r(x - w, y + v, w * 2 + 1, 1, ink);
				if (Math.abs(v) < 9) r(x - w + 1, y + v, w * 2 - 1, 1, [honey, "#da6149", "#f9db9f"][i]);
				if (v === -7) r(x - 8, y + v, 17, 1, cream);
				if (v === 7) r(x - 8, y + v, 17, 1, "#b15542");
			}
			for (let j = -4; j <= 4; j++) {
				const d = 5 - Math.abs(j);
				r(x - d, y + j, d * 2 + 1, 1, i === 2 ? "#607b94" : cream);
				if (d > 2) r(x - d + 2, y + j, d * 2 - 3, 1, i === 1 ? honey : "#c45d3c");
			}
		}
		for (let j = 0; j < 19; j++)
			for (let k = 0; k < 19; k++)
				r(
					433 + j,
					253 + k,
					1,
					1,
					["#b55442", "#d97a53", "#f9cf83", "#b55442"][((j >> 2) % 2) + 2 * ((k >> 2) % 2)],
				);
		for (let j = 0; j < 10; j++) r(433 + j * 2, 272, 1, 3, cream);
		for (const x of [420, 516]) {
			tile(x, 241, 14, 33, ink, "#874633", honey);
			tile(x + 1, 241, 12, 16, oak, "#d68951", cream);
			r(x + 3, 260, 8, 10, "#603838");
		}
		shadow(493, 286, 33, 9);
		oval(493, 282, 32, 11, ink);
		oval(493, 280, 32, 11, "#874236");
		oval(493, 276, 32, 11, honey);
		oval(493, 276, 30, 10, "#cf7944");
		oval(482, 277, 8, 3, oak);
		oval(482, 276, 8, 3, cream);
		cup(482, 275);
		for (let j = 0; j < 2; j++) {
			const x = 493 + 11 * j;
			tile(x, 269, 12, 14, oak, "#edbd78", cream);
			r(x + 1, 270, 10, 10, cream);
			for (let k = 0; k < 3; k++) r(x + 2, 272 + 3 * k, 7 - ((k + j) % 3), 1, "#bd7d5e");
		}
		r(504, 270, 1, 12, "#bf834a");
		r(506, 279, 2, 6, "#a53337");
		// Articulated lamp above the reading seat.
		oval(413, 256, 8, 3, ink);
		r(411, 205, 4, 52, ink);
		r(412, 205, 1, 51, honey);
		for (let i = 0; i < 20; i++) r(412 + i, 205 - i * 0.5, 3, 3, honey);
		for (let j = 0; j < 11; j++) r(425 - j * 0.6, 195 + j, 13 + j, 1, j % 3 ? "#d77837" : honey);
		r(420, 205, 24, 2, cream);
		pot(532, 272, 1.1);
	}
	function roseWindow(night) {
		const x = 1128,
			y = -106;
		for (const d of [-1, 1]) {
			const u = x + d * 62;
			for (let j = 0; j < 5; j++) {
				const v = -145 + j * 17;
				for (let a = -8; a <= 8; a++) {
					const w = 9 - Math.abs(a);
					r(u - w, v + a, 2 * w, 1, ink);
					if (w > 1) r(u - w + 1, v + a, 2 * w - 2, 1, ["#276576", "#328e88", "#5ab895"][j % 3]);
					if (w > 5) r(u - 2, v + a, 4, 1, j % 2 ? honey : cream);
				}
			}
			const z = x + 87 * d;
			tile(z - 6, -169, 13, 108, ink, "#314a57", honey);
			for (let j = 0; j < 5; j++) tile(z - 3, -163 + j * 20, 7, 17, ink, "#377876", "#85b9a2");
		}
		for (const [size, color] of [
			[45, ink],
			[43, honey],
			[41, oak],
			[39, ink],
			[37, night ? "#243257" : "#2f5e76"],
		])
			oval(x, y, size, size, color);
		// Twelve leaded petals. Quantize each pane to the world pixel grid.
		for (let v = -37; v <= 37; v++)
			for (let u = -37; u <= 37; u++) {
				const d = Math.hypot(u, v);
				if (d > 37 || d < 10) continue;
				const a = Math.atan2(v, u) * 6,
					petal = Math.abs(Math.sin(a));
				let color = ink;
				if (d > 33) color = petal < 0.19 ? ink : petal > 0.96 ? cream : "#41938e";
				else if (d < 32 && petal > 0.12) {
					const alt = Math.cos(a) > 0;
					color =
						petal > 0.9 && d > 15 && d < 27
							? cream
							: alt
								? d > 25
									? "#db6446"
									: "#ffab51"
								: d > 25
									? "#27769a"
									: "#62c7be";
					if (petal < Math.abs(d - 21) * 0.07) color = night ? "#37436a" : "#5078a0";
				}
				r(x + u, y + v, 1, 1, color);
			}
		oval(x, y, 11, 11, ink);
		oval(x, y, 9, 9, honey);
		oval(x, y, 7, 7, "#af453f");
		for (let j = -6; j <= 6; j++) {
			const a = 1 + Math.floor(5 / (1 + Math.abs(j)));
			r(x - a, y + j, a * 2 + 1, 1, cream);
		}
		haze(x, y, night ? 64 : 40, night ? "#ffbc596a" : "#ffdd7c40");
	}
	function stairGallery() {
		const x = 1054;
		tile(x - 13, 24, 27, 61, ink, oak, honey);
		tile(x - 10, 48, 21, 34, ink, "#412339", "#bc6a38");
		tile(x - 17, 81, 35, 6, ink, oak, honey);
		oval(x, 34, 18, 18, ink);
		oval(x, 34, 16, 16, honey);
		oval(x, 34, 14, 14, oak);
		oval(x, 34, 13, 13, cream);
		for (let j = 0; j < 12; j++)
			r(x + Math.cos((j * Math.PI) / 6) * 10, 34 + Math.sin((j * Math.PI) / 6) * 10, 2, 2, ink);
		for (let i = 0; i < 2; i++) {
			const u = i ? 1189 : 1079,
				v = i ? -33 : 32;
			tile(u, v, 29, 26, ink, oak, honey);
			tile(u + 2, v + 2, 25, 22, honey, cream, cream);
			r(u + 4, v + 4, 21, 18, i ? "#626790" : "#7fc6ca");
			oval(u + 17, v + 10, 4, 4, i ? cream : "#ffbb54");
			for (let k = 0; k < 21; k++) {
				const h = 4 + Math.sin(k * 0.31 + i) * 3;
				r(u + 4 + k, v + 22 - h, 1, h, i ? "#303b61" : "#38726f");
				r(u + 4 + k, v + 21, 1, 1, honey);
			}
		}
		rug(1180, 20, 54, 76, "#744759", honey);
		for (let j = 0; j < 3; j++) {
			const y = 35 + j * 22;
			for (let k = -8; k <= 8; k++) {
				const w = 9 - Math.abs(k);
				r(1207 - w, y + k, 2 * w, 1, honey);
				if (w > 2) r(1209 - w, y + k, 2 * w - 4, 1, "#983f46");
			}
		}
	}
	function pendulum(t, minute) {
		const x = 1054;
		for (const [a, l] of [
			[(minute * Math.PI) / 360, 6],
			[(minute * Math.PI) / 30, 9],
		])
			for (let i = 0; i < l; i++) r(x + Math.sin(a) * i, 34 - Math.cos(a) * i, 2, 2, ink);
		const swing = Math.sin(t * 3) * 0.22;
		for (let i = 0; i < 21; i++) r(x + i * swing, 51 + i, 1, 1, honey);
		oval(x + 21 * swing, 72, 4, 4, honey);
		oval(x + 21 * swing, 71, 2, 2, cream);
	}
	function stairs(night) {
		planks(1008, -192, 240, 512, ["#443944", "#4c3e46", "#483c43"]);
		// Three tall panes above the return landing.
		for (let j = 0; j < 3; j++) {
			const x = 1052 + j * 51;
			tile(x, -164, 50, 114, ink, "#a5523b", honey);
			tile(x + 4, -160, 42, 105, oak, night ? "#253660" : "#72c8db", cream);
			for (let k = 0; k < 38; k++) {
				const h = Math.round(19 + Math.cos((k + j * 38) * 0.12) * 9);
				r(x + 6 + k, -57 - h, 1, h, night ? "#132b49" : "#38827a");
				r(x + 6 + k, -135 + ((k * 19) % 42), 1, 1, cream);
			}
			for (let v = 0; v < 3; v++) r(x + 4, -139 + v * 30, 42, 3, oak);
			r(x + 24, -160, 3, 104, oak);
		}
		for (let j = 0; j < 3; j++) {
			const x = 1079 + j * 49;
			r(x, -184, 1, 39, ink);
			r(x - 1, -154, 3, 6, honey);
			oval(x, -146, 4, 5, "#ffd585");
			r(x - 1, -148, 2, 4, cream);
			haze(x, -146, 19, "#ffbc55aa");
		}
		roseWindow(night);
		beam(1008, -190, 240);
		beam(1043, -53, 170);
		for (const x of [1023, 1227]) {
			post(x, -183, 492);
			vine(x + 7, -172, 49);
			lantern(x + 7, -111);
		}
		for (let j = 0; j < 9; j++) {
			const x = 1040 + 21 * j,
				y = -170 + Math.sin(j * 0.39) * 12;
			r(x, y, 2, 6, oak);
			oval(x, y + 6, 2, 3, cream);
			haze(x, y + 6, 12, "#ffbe577a");
		}
		// A glazed end wall, amber lamps and a separate oak floor beneath the stairs.
		planks(1008, 189, 235, 120, ["#886751", "#815e4f", "#93715a"]);
		planks(1002, 253, 78, 56, ["#70534a", "#856453"]);
		rug(934, 266, 143, 30, "#635064", "#eead65");
		post(1004, 215, 38);
		post(1004, 300, 14);
		vine(1006, 222, 27);
		lantern(1018, 235);
		tile(1083, 137, 154, 54, ink, "#a6503b", honey);
		for (let i = 0; i < 4; i++) {
			const u = 1089 + i * 36;
			tile(u, 142, 35, 44, ink, night ? "#243858" : "#82ccd2", cream);
			for (let j = 0; j < 31; j++) {
				const h = 9 + Math.sin((j + i * 31) * 0.21) * 4;
				r(u + 2 + j, 183 - h, 1, h, night ? "#16434b" : "#3e8e78");
				r(u + 2 + j, 148 + ((j * 9 + i * 5) % 21), 1, 1, cream);
			}
			r(u + 2, 160, 31, 2, oak);
			r(u + 16, 142, 2, 43, oak);
		}
		beam(1080, 181, 160);
		// Pleated bistro curtains; keep the middle of the window clear for tea-party flags.
		for (const d of [-1, 1]) {
			const x = 1160 + d * 72;
			for (let j = 0; j < 42; j++) {
				const w = 5 + Math.floor(Math.abs(j - 27) * 0.45);
				for (let k = 0; k < w; k++)
					r(
						x - d * k,
						140 + j,
						1,
						1,
						k === w - 1 ? cream : ["#812f3c", "#ae4140", "#d45840", "#eb7652", "#c94a38"][k % 5],
					);
			}
			tile(x - (d === 1 ? 6 : 1), 165, 9, 4, oak, honey, cream);
		}
		for (let j = 0; j < 12; j++) {
			const x = 1088 + j * 12;
			for (let k = 0; k < 12; k++) {
				const h = 6 + Math.sin((k * Math.PI) / 11) * 3;
				r(x + k, 137, 1, h, j % 2 ? "#eec184" : "#ba4941");
				r(x + k, 137 + h, 1, 1, cream);
			}
		}
		tile(1085, 134, 151, 4, ink, oak, honey);
		for (const x of [1109, 1160, 1211]) {
			const y = x === 1160 ? 158 : 151;
			r(x - 1, 137, 3, y - 137, ink);
			r(x, 137, 1, y - 137, honey);
			tile(x - 4, y - 5, 9, 6, ink, oak, honey);
			oval(x, y + 9, 6, 4, cream);
			for (let j = 0; j < 10; j++) {
				const w = 5 + Math.floor(j * 0.86);
				r(x - w, y + j, w * 2 + 1, 1, ink);
				for (let k = 1 - w; k < w; k++)
					r(
						x + k,
						y + j,
						1,
						1,
						Math.abs(k) <= 1 ? "#77b49d" : Math.abs(k) === Math.floor(w * 0.55) ? "#24414b" : "#34736f",
					);
			}
			tile(x - 14, y + 8, 29, 4, ink, "#cc713f", honey);
			r(x - 10, y + 11, 21, 1, cream);
			haze(x, y + 11, 27, "#ffc35f9c");
		}
		tile(1020, 184, 57, 18, oak, "#624b45", honey);
		for (let j = 0; j < 3; j++) {
			const u = 1022 + 18 * j;
			tile(u, 185, 18, 16, ink, "#976e58", cream);
			r(u + 6, 197, 6, 2, honey);
		}
		vine(1237, 137, 32);
		planks(1168, 0, 76, 112, ["#816250", "#745343"]);
		beam(1168, 112, 76);
		stairGallery();

		for (const upper of [false, true])
			for (let j = 0; j < 20; j++) {
				const x = 1008 + j * 8,
					y = stairTop(x, upper);
				r(x, y + 29, 8, 30, "#321e31");
				r(x, y + 36, 8, 18, "#59403c");
				r(x, y + 47, 8, 4, "#81624e");
				r(x, y - 5, 8, 49, "#664439");
				r(x + 1, y - 5, 7, 48, "#af8560");
				r(x + 1, y - 5, 7, 2, cream);
				r(x, y + 5, 8, 31, j % 2 ? "#884a52" : "#97565b");
				r(x + (upper ? 6 : 0), y + 5, 2, 31, "#522f40");
				for (const v of [7, 33]) r(x + 2, y + v, 6, 1, honey);
				if (j % 2 === 0) r(x, y - 19, 3, 18, oak);
				for (let k = 0; k < 8; k++) {
					const v = y - 21 + (upper ? 1 : -1) * Math.floor(k / 2);
					r(x + k, v, 1, 5, ink);
					r(x + k, v + 1, 1, 2, honey);
				}
				if (j % 7 === 2) lantern(x, y - 35);
			}
	}
	function front() {
		rail(1170, 112, 70);
		for (const upper of [true, false])
			for (let j = 0; j < 20; j++) {
				const x = 1008 + j * 8,
					y = stairTop(x, upper);
				r(x, y + 26, 3, 18, ink);
				r(x + 1, y + 26, 1, 17, honey);
				for (let k = 0; k < 8; k++) {
					const v = y + 24 + (upper ? 1 : -1) * Math.floor(k / 2);
					r(x + k, v, 1, 5, ink);
					r(x + k, v + 1, 1, 2, honey);
				}
			}
		r(44, -4, 963, 11, "#25132a70");
		beam(44, -14, 964);
		for (let x = 8; x < 990; x += 128) {
			rail(x === 8 ? 46 : x, -15, x === 8 ? 52 : 90);
			if (x !== 8) vine(x + 8, -18, 15);
			lantern(x + 80, -26);
		}
	}
	function alcove(x, i) {
		const [dark, , hi] = fabrics[i];
		const left = 368 + 128 * i,
			u = x - left > 46 ? left + 19 : left + 97;
		tile(u - 13, 27, 27, 65, ink, dark, honey);
		if (i === 0 || i === 4) {
			for (let j = 0; j < 3; j++) {
				const y = 46 + j * 18;
				r(u - 12, y, 24, 3, honey);
				for (let k = 0; k < 5; k++)
					tile(
						u - 10 + k * 4,
						y - 12 + ((k + j) % 4),
						4,
						12 - ((k + j) % 4),
						ink,
						[hi, "#df6950", "#52a99d", honey][(k + j) % 4],
						cream,
					);
			}
		}
		if (i === 1) {
			for (let j = 0; j < 2; j++) {
				oval(u, 44 + 26 * j, 11, 11, ink);
				oval(u, 44 + 26 * j, 8, 8, "#413953");
				oval(u, 44 + 26 * j, 4, 4, j ? hi : honey);
				r(u - 5, 39 + j * 26, 4, 1, cream);
			}
		}
		if (i === 2) {
			tile(u - 11, 35, 23, 30, oak, "#efac7c", cream);
			oval(u + 4, 44, 4, 4, honey);
			for (let j = 0; j < 19; j++) {
				const h = 6 + Math.sin(j * 0.4) * 4;
				r(u - 9 + j, 63 - h, 1, h, "#47627b");
			}
			pot(u, 87, 0.85);
		}
		if (i === 3) {
			tile(u - 11, 36, 23, 38, ink, "#216880", "#6ac9db");
			for (let k = 0; k < 4; k++) {
				oval(u - 5 + (k % 2) * 9, 43 + 7 * k, 3, 1, honey);
				r(u - 8 + (k % 2) * 9, 42 + 7 * k, 1, 3, cream);
			}
		}
		rug(left + 14, 110, 93, 18, dark, hi);
		post(left, 4, 105);
		vine(left + 7, 12, 28 + i * 3);
		pot(u, 105, 0.75);
		if (i === 0) {
			tile(u - 11, 26, 23, 43, ink, "#2e625b", honey);
			for (let j = 0; j < 3; j++) {
				const v = 32 + j * 11;
				r(u - 8, v, 17, 1, hi);
				r(u - 7 + j * 5, v - 2, 3, 5, honey);
				oval(u + 6 - j * 4, v, 2, 2, cream);
			}
		}
		if (i === 4) {
			for (let k = 0; k < 4; k++) tile(u - 14, 94 - k * 5, 24, 5, ink, k % 2 ? hi : "#437763", cream);
		}
	}
	function keepsake(x, i) {
		tile(x - 11, 70, 22, 22, oak, "#a95036", honey);
		tile(x - 12, 68, 24, 7, oak, "#cf7950", cream);
		tile(x - 8, 78, 16, 10, ink, "#9d5341", honey);
		r(x - 2, 81, 4, 2, honey);
		if (i === 0) {
			// The tin friend with its little brass wheels.
			for (const u of [-4, 4]) oval(x + u, 69, 2, 2, ink);
			tile(x - 6, 60, 13, 8, ink, "#50b795", cream);
			tile(x - 8, 51, 17, 11, ink, "#abe5c5", cream);
			r(x - 6, 54, 13, 5, ink);
			for (const u of [-3, 3]) r(x + u, 55, 2, 2, "#70ffd7");
			r(x, 48, 1, 4, ink);
			r(x - 1, 47, 3, 2, "#ff724b");
		} else if (i === 1) {
			// A worn stylus in a velvet-lined case, with one record behind it.
			oval(x, 54, 10, 10, ink);
			oval(x, 54, 8, 8, "#575069");
			oval(x, 54, 7, 7, "#251f39");
			oval(x, 54, 3, 3, "#f97a59");
			r(x, 54, 1, 1, cream);
			tile(x - 10, 61, 21, 10, oak, "#522c4c", honey);
			tile(x - 7, 62, 10, 5, ink, "#f6b354", cream);
			for (let j = 0; j < 5; j++) r(x + 1 + j, 64 + j, 2, 1, cream);
			r(x + 5, 68, 2, 2, "#ff6951");
		} else if (i === 2) {
			oval(x, 61, 8, 8, "#61448c");
			oval(x, 59, 7, 6, "#9874cf");
			r(x - 5, 56, 3, 2, cream);
			r(x - 4, 61, 9, 1, cream);
			r(x, 57, 1, 9, cream);
			r(x - 7, 68, 15, 3, honey);
		} else if (i === 3) {
			oval(x, 62, 9, 8, ink);
			oval(x, 62, 8, 7, "#3299c5");
			r(x - 6, 55, 13, 2, cream);
			oval(x + 1, 62, 3, 1, honey);
			r(x - 3, 61, 2, 3, "#ff8250");
			r(x - 5, 58, 1, 3, cream);
			r(x + 4, 65, 2, 3, "#92db63");
		} else {
			for (let k = 0; k < 3; k++)
				tile(x - 9 + (k % 2), 65 - 4 * k, 17, 5, oak, [honey, "#53887b", "#c74c40"][k], cream);
			r(x + 3, 57, 2, 9, "#ffbf47");
			r(x - 6, 51, 2, 6, "#517253");
			oval(x - 6, 49, 3, 3, "#ffd162");
		}
	}
	// Hand-stitched bedspreads, also used when a resident turns in.
	const stitches = [
		["....#....", "....#....", ".#######.", "#.......#", "#.#...#.#", "#.......#", "#..###..#", ".#######."],
		[".....###.", "....####.", "....#..#.", "....#..#.", "....#.##.", "..###.##.", ".####....", ".###....."],
		["....#....", "...###...", "...###...", ".#######.", "###...###", ".#######.", "...###...", "....#...."],
		["....#....", "..#####.#", ".#######.", "##.######", ".#######.", "..#####.#", "....#...."],
		["......###", ".....###.", "....###..", "...####..", "...##....", "..##.....", ".#.......", "########."],
	];
	function crest(x, y, i, color) {
		for (const [v, line] of stitches[i].entries())
			for (let u = 0; u < line.length; u++) if (line[u] === "#") r(x - 9 + u * 2, y - 8 + v * 2, 2, 2, color);
	}
	function quilt(x, y, i, lift = 0) {
		const [dark, main, hi] = fabrics[i];
		tile(x - 19, y - 31 - lift, 39, 28 + lift, dark, main, hi);
		r(x - 16, y - 30 - lift, 33, 4, cream);
		for (const d of [-1, 1]) {
			for (let j = 0; j < 4; j++) {
				const v = y - 23 + j * 5;
				r(x + d * 14 - 1, v, 3, 1, hi);
				r(x + d * 14, v - 1, 1, 3, hi);
			}
			r(x + d * 11, y - 26 - lift, 1, 19 + lift, dark);
			r(x + d * 16, y - 26 - lift, 1, 19 + lift, hi);
		}
		oval(x, y - 17, 10, 9, `${dark}75`);
		crest(x + 1, y - 16, i, dark);
		crest(x, y - 17, i, cream);
		r(x - 18, y - 7, 37, 2, hi);
		tile(x - 21, y - 5, 43, 8, oak, "#9a5036", honey);
	}
	function nest(x, y, i, night) {
		const [dark, main, hi] = fabrics[i];
		r(x - 26, 6, 70, 60, dark);
		for (let u = -24; u < 42; u += 6) r(x + u, 6, 1, 56, `${main}65`);
		// A small leaded skylight, two tied-back curtains and an oak bed.
		tile(x - 17, 16, 35, 32, ink, "#a85838", honey);
		r(x - 14, 19, 29, 26, night ? "#283569" : "#8cd3eb");
		for (let k = 0; k < 5; k++) r(x - 12 + ((k * 7) % 24), 22 + ((k * 11) % 10), 1, 1, cream);
		for (let j = 0; j < 27; j++) {
			const d = 6 + Math.sin((j + i * 5) / 5) * 2;
			r(x - 13 + j, 44 - d, 1, d, night ? "#17284c" : "#468d85");
		}
		r(x - 1, 18, 3, 26, oak);
		r(x - 14, 32, 29, 2, oak);
		for (const d of [-1, 1])
			for (let v = 0; v < 27; v++) {
				const a = 3 + Math.floor(Math.abs(v - 17) * 0.4);
				r(x + (d === 1 ? 18 - a : -17), 18 + v, a, 1, main);
				r(x + (d === 1 ? 18 - a : -18 + a), 18 + v, 1, 1, hi);
			}
		if (i === 1 || i === 3) {
			oval(x, 30, 19, 18, ink);
			oval(x, 30, 17, 16, honey);
			oval(x, 30, 15, 14, night ? "#263562" : "#7bc7d4");
			for (let k = 0; k < 6; k++) r(x - 10 + k * 4, 31 + Math.sin(k) * 4, 3, 2, cream);
			r(x - 1, 16, 3, 28, oak);
			r(x - 15, 29, 30, 3, oak);
		}
		if (i === 2) {
			for (let j = 0; j < 2; j++) {
				const u = x - 22 + j * 42;
				post(u, 40, 66);
				r(u - 2, 31, 5, 59, main);
				r(u, 31, 1, 56, hi);
			}
			for (let j = 0; j < 45; j++) {
				const v = 30 + 7 * Math.sin(j / 14);
				r(x - 22 + j, v, 1, 8, main);
				r(x - 22 + j, v + 7, 1, 2, cream);
			}
		}
		shadow(x, y, 24, 5);
		tile(x - 21, y - 60, 43, 61, ink, "#995036", honey);
		tile(x - 18, y - 55, 37, 45, dark, "#e3ad86", cream);
		tile(x - 14, y - 51, 29, 16, "#b97954", "#ffe5ae", cream);
		r(x - 10, y - 40, 21, 1, "#e6aa78");
		if (i === 4 || i === 0) {
			oval(x - 8, 65, 5, 5, main);
			oval(x - 12, 60, 2, 2, main);
			oval(x - 4, 60, 2, 2, main);
			r(x - 10, 64, 1, 1, ink);
			r(x - 6, 64, 1, 1, ink);
			r(x - 9, 66, 3, 2, cream);
		}
		quilt(x, y, i);
		keepsake(x + 32, i);

		if (night) {
			r(x + 31, 14, 1, 10, ink);
			tile(x + 27, 24, 9, 12, oak, "#65483e", "#9b7250");
			r(x + 29, 26, 5, 8, "#887157");
			r(x + 31, 36, 1, 4, honey);
		} else lantern(x + 31, 24);
		vine(x + 21, 5, 14 + i * 2);
		for (let j = 0; j < 2; j++) tile(x + 26 + j * 7, 101, 6, 9, dark, main, hi);
	}
	// A slide projector on the observation deck: the drawings are imaginary, not astronomical data.
	const slides = [
		{
			name: "年糕座",
			points: [
				[-21, 5],
				[-23, -17],
				[-12, -10],
				[1, -11],
				[12, -18],
				[15, 4],
				[10, 12],
				[-9, 14],
				[-21, 5],
				[-27, 11],
				[-37, 10],
				[-40, 1],
				[-34, -3],
			],
			extra: [
				[-13, 0],
				[5, 0],
				[-4, 5],
			],
		},
		{
			name: "归舟座",
			points: [
				[-39, 5],
				[38, 5],
				[25, 15],
				[-24, 15],
				[-39, 5],
				[-3, 1],
				[-3, -23],
				[-26, 1],
				[-3, 1],
				[19, 0],
				[1, -16],
				[1, 4],
			],
			extra: [
				[27, -12],
				[33, -18],
				[-37, -10],
			],
		},
		{
			name: "热茶座",
			points: [
				[-23, -5],
				[19, -5],
				[17, 10],
				[9, 17],
				[-12, 17],
				[-20, 10],
				[-23, -5],
				[19, -5],
				[29, -5],
				[32, 2],
				[27, 8],
				[18, 8],
			],
			extra: [
				[-10, -11],
				[-13, -16],
				[-10, -21],
				[6, -12],
				[4, -18],
				[7, -24],
			],
		},
		{
			name: "小屋座",
			points: [
				[-33, -1],
				[-2, -23],
				[29, -1],
				[21, -1],
				[21, 17],
				[3, 17],
				[3, 4],
				[-9, 4],
				[-9, 17],
				[-25, 17],
				[-25, -1],
				[-33, -1],
			],
			extra: [
				[11, 6],
				[30, -20],
				[-35, -14],
			],
		},
	];
	let slide = 0,
		changed = -10;
	function project(time) {
		slide = (slide + 1) % slides.length;
		changed = time;
		return slides[slide].name;
	}
	function gallery(c) {
		// Copper roof, skylights and open passages to the deck.
		for (let y = 172; y < 345; y += 9) {
			r(1088, y, 365, 9, "#292437");
			r(1088, y + 1, 365, 8, y % 2 ? "#48415b" : "#403956");
			r(1088, y + 1, 365, 1, "#6b5872");
			for (let x = 1100 + (y % 5) * 12; x < 1450; x += 61) r(x, y, 1, 9, ink);
		}
		for (const [x, len] of [
			[1089, 93],
			[1241, 50],
			[1349, 98],
		]) {
			tile(x, 171, len, 29, ink, "#325568", "#9e7864");
			for (let j = 3; j < len - 15; j += 14) {
				tile(x + j, 173, 15, 23, "#293f51", "#598392", "#89c9c2");
				for (let k = 0; k < 7; k++) r(x + j + 4 + k, 183 - k, 1, 5, "#cff5dd63");
			}
			tile(x, 196, len, 5, oak, "#bc7243", honey);
			post(x, 169, 34);
			post(x + len, 169, 34);
			for (let u = x + 6; u < x + len - 4; u += 19) vine(u, 171, 10 + (u % 13));
		}
		for (const x of [1190, 1233, 1299, 1340]) lantern(x, 174);
		c.save();
		c.translate(28, 0);
		// A fixed telescope, brass finder and focus wheel.
		oval(1350, 258, 31, 9, "#231d3599");
		for (const d of [-1, 0, 1])
			for (let j = 0; j < 33; j++) {
				const u = 1349 + d * j * 0.62;
				r(u - 1, 229 + j - (d === 0 ? 6 : 0), 4, 2, ink);
				r(u, 229 + j - (d === 0 ? 6 : 0), 1, 1, honey);
			}
		for (let j = -21; j < 27; j++) {
			const v = 223 - j * 0.48;
			const band = j % 15 === 0 || j % 15 === 1;
			const size = j > 11 ? 15 : j > -12 ? 12 : 7;
			r(1350 + j, v - size, 1, size + 3, ink);
			r(1350 + j, v - size + 2, 1, size - 1, band ? "#ffad49" : j > 11 ? "#c4d2ca" : "#39808b");
			r(1350 + j, v - size + 3, 1, 2, cream);
		}
		oval(1377, 203, 5, 10, ink);
		oval(1378, 202, 4, 9, "#df9453");
		oval(1379, 202, 3, 7, "#215470");
		r(1379, 198, 2, 4, "#76e9ee");
		oval(1350, 228, 7, 7, ink);
		oval(1350, 228, 5, 5, honey);
		oval(1350, 228, 2, 2, oak);
		c.restore();
		// Atlas cabinet with rolls of hand-painted charts.
		tile(1400, 226, 41, 56, ink, "#9c5535", honey);
		for (let j = 0; j < 3; j++) {
			tile(1403, 231 + j * 15, 35, 14, oak, "#c57742", honey);
			r(1417, 236 + j * 15, 8, 2, ink);
			r(1418, 236 + j * 15, 6, 1, honey);
		}
		for (let k = 0; k < 3; k++) {
			tile(1405 + k * 3, 222 - k * 5, 26, 6, ink, ["#4d9295", "#9f4637", "#6c5d88"][k], cream);
			r(1408 + k * 3, 224 - k * 5, 20, 2, cream);
		}
		pot(1434, 215, 0.75);
		// Recessed ceiling of the star deck, seen here as a blue circular projection mat.
		oval(1345, 267, 56, 39, ink);
		oval(1345, 265, 56, 38, "#b07747");
		oval(1345, 265, 54, 37, "#15213c");
		oval(1345, 265, 49, 33, "#31436c");
		oval(1345, 265, 48, 32, "#1f2c51");
		for (let i = 0; i < 48; i++) {
			const a = (Math.PI * i) / 24;
			r(1345 + 51 * Math.cos(a), 265 + 34 * Math.sin(a), i % 6 ? 1 : 2, i % 6 ? 1 : 2, honey);
		}
		for (let i = 0; i < 63; i++) {
			const a = i * 2.4,
				d = 5 + i * 0.65;
			r(1345 + Math.cos(a) * d, 265 + Math.sin(a) * d * 0.64, 1, 1, "#94bcea6e");
		}
		pot(1399, 294, 1.13);
	}
	function shimmer(time, night, still) {
		const s = slides[slide],
			f = still ? 0 : time;
		const progress = still ? 1 : Math.min(1, (time - changed) / 2.2);
		for (let j = 1; j < s.points.length && j <= 1 + progress * s.points.length; j++) {
			const [x, y] = s.points[j - 1],
				[u, v] = s.points[j];
			const n = Math.ceil(Math.hypot(x - u, y - v));
			for (let k = 0; k < n; k++) r(1345 + x + ((u - x) * k) / n, 265 + y + ((v - y) * k) / n, 1, 1, "#84afe8a8");
		}
		for (const [j, [x, y]] of [...s.points, ...s.extra].entries()) {
			if (j > progress * (s.points.length + s.extra.length)) break;
			const u = 1345 + x,
				v = 265 + y;
			r(u - 1, v, 3, 1, honey);
			r(u, v - 1, 1, 3, cream);
			if (Math.sin(f * 2 + j) > 0.24) haze(u, v, 6, "#ffe59d96");
		}
		if (night) {
			haze(1407, 201, 33, "#54d0fb8e");
			haze(1345, 265, 72, "#72afff44");
		}
	}

	function paint(c, map, night) {
		r(0, -192, 1248, 192, night ? "#21345a" : "#508794");
		for (let j = 0; j < 1248; j += 2) {
			const d = 5 + Math.sin(j * 0.05) * 4;
			r(j, -192, 2, d, night ? "#32517b" : "#75bec1");
		}
		c.save();
		c.translate(-1088, -356);
		gallery(c);
		c.restore();
		planks(362, -173, 646, 152, ["#755b52", "#836959", "#786053"]);
		rug(369, -52, 633, 29, "#724653", honey);
		c.save();
		c.translate(0, -184);
		for (const [i, [x]] of map.beds.entries()) {
			const [dark, main, hi] = fabrics[i],
				left = 369 + i * 128;
			tile(left, 6, 127, 98, ink, dark, honey);
			for (let j = 0; j < 10; j++) {
				const u = left + 2 + j * 12;
				r(u, 7, 11, 73, `${main}53`);
				for (let k = 0; k < 5; k++) {
					const v = 15 + k * 13;
					r(u + 5, v, 1, 5, `${hi}6b`);
					r(u + 3, v + 2, 5, 1, `${hi}6b`);
				}
				tile(u, 81, 13, 21, dark, main, hi);
				r(u + 2, 85, 9, 14, `${dark}9b`);
			}
			r(left, 77, 126, 4, oak);
			r(left, 77, 126, 1, honey);
			r(left, 102, 126, 2, honey);
			nest(x, 108, i, night);
			alcove(x, i);
			for (let j = -22; j <= 22; j++) {
				const y = 10 + Math.floor(4 * Math.abs(Math.sin(j * 0.14)));
				r(x + j, 7, 1, y - 6, main);
				r(x + j, y, 1, 1, hi);
				if ((j + 20) % 8 === 0) r(x + j, y + 1, 1, 3, honey);
			}
			for (const d of [-1, 1]) {
				const u = left + 61 + 32 * d;
				for (let k = -4; k <= 4; k++) {
					const h = 5 - Math.abs(k);
					r(u + k, 119 - h, 1, 2 * h, hi);
					if (h > 2) r(u + k, 121 - h, 1, 2 * h - 4, dark);
				}
			}
		}
		c.restore();
		beam(362, -192, 650);
		for (let x = 368; x <= 1008; x += 128) {
			post(x, -186, 109);
			for (let j = 0; j < 17; j++) {
				r(x + j - 20, -180 + j, 7, 3, oak);
				r(x + 16 - j, -180 + j, 7, 3, oak);
			}
			vine(x + 5, -180, 25);
		}
		stairs(night);
	}
	return { pendulum, paint, quilt, shimmer, project, front, reading };
}
