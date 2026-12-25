import { gait } from "./motion.js";

// Hair shadow, base, sunlight, jacket, midtone, highlight, accent, shoulder radius, leg length.
const ink = "#302538",
	cream = "#fff1ce",
	gold = "#ffca67",
	rose = "#e98c79";
const looks = [
	["#542f32", "#914a34", "#ce7845", "#365877", "#6d95b0", "#f7e8bc", "#c15e41", 7, 6],
	["#655f79", "#b3b2c2", "#e9e5df", "#222138", "#39394c", "#635d73", "#db9054", 8, 9],
	["#634588", "#a17bc9", "#e3baff", "#8b596e", "#cb8383", "#fff0ce", "#569caa", 7, 5],
	["#1f304c", "#264e78", "#5387a5", "#375583", "#679ec6", "#b8e4ee", "#e5f5fc", 6, 7],
	["#873a2c", "#d66532", "#ffac54", "#94563d", "#d5a270", "#ffe1af", "#934348", 8, 7],
	["#372336", "#5d3743", "#9d5c55", "#682843", "#ae4960", "#f4c685", "#ffe4af", 7, 7],
];
const coats = [
	["#682843", "#ae4960", "#f4c685"],
	["#244668", "#4c7895", "#a3cfda"],
	["#634337", "#a7754e", "#ffd383"],
	["#534169", "#926a9a", "#ffcad9"],
];
const skins = ["#ffd0a2", "#ecac7a", "#b87551", "#865141"];
export function attire(p, season, minute) {
	const out =
		p.y > 304 ||
		(p.y < 0 && p.x >= 204 && p.x <= 350 && p.y < -40) ||
		(p.x >= 1260 && p.y < 78) ||
		(p.y >= 40 && p.y <= 60 && p.x >= 264 && p.x <= 388) ||
		(p.x > 1556 && p.y >= 0) ||
		(p.trip?.arrived != null &&
			["cinema", "cinemaLeft", "cinemaRight", "terrace", "stars"].includes(p.trip.destination));
	if (out) return season === 3 ? "围巾和冬衣" : "出门外套";
	if (p.m === "tucked" || ((minute < 400 || minute >= 1320) && !p.social)) return "睡衣";
	return "常服";
}
export function mood(p, time) {
	if (p.m === "sleep" || p.m === "tucked") return "困了";
	if (time < p.waving || p.m === "pet" || p.m === "talk" || p.m === "rest") return "笑了";
	if (p.m === "think" || p.m === "wait" || p.m === "listen") return "出神";
	if (p.surprise > time) return "惊讶";
	if (p.m === "idle" && (time + p.i * 3) % 17 > 14) return "出神";
	return "自在";
}
function palette(p) {
	const i = p.owner ? 5 : p.i,
		values = [...looks[i]];
	if (p.owner) {
		values.splice(3, 3, ...coats[p.coat]);
		values.splice(0, 3, ...looks[[5, 0, 1, 2, 3, 4][p.hair]].slice(0, 3));
	}
	return values;
}
// The same wardrobe is used by the map sprite and its separately drawn portrait.
export function residents({ r, box, oval, drink }) {
	function draw(c, p, time, season, minute) {
		const i = p.owner ? 5 : p.i,
			style = p.owner ? [5, 0, 1, 2, 3, 4][p.hair] : i,
			[dark, hair, shine, trim, fabric, edge, accent, w, legs] = palette(p),
			skin = skins[p.skin || 0];
		const outfit = attire(p, season, minute),
			pj = outfit === "睡衣",
			winter = outfit === "围巾和冬衣",
			out = winter || outfit === "出门外套";
		const walking = p.m === "walk",
			seated = p.sit > 0,
			face = seated ? "back" : p.face,
			back = face === "back" || face === "away",
			side = face === "side",
			diagonal = face === "away" || face === "near",
			dir = p.dir || 1;
		const g = gait(i % 5, p.stride || 0, p.climb),
			tick = time + i * 2.46,
			pose = mood(p, time),
			gesture = tick % 9,
			blink = (tick + 0.74) % 3.67 < 0.14,
			rest = p.m === "rest" || p.m === "pet";
		const arm = walking ? g.arm : 0,
			bob = walking ? g.bob : Math.sin(tick * 2.3) > 0.3 ? 1 : 0,
			base = -legs - bob - (seated ? 3 : rest ? -3 : 0),
			neck = base - 11,
			head = neck - 7,
			body = pj ? edge : out ? trim : fabric,
			sleeve = pj ? edge : out ? fabric : i === 0 || i === 2 || i === 4 ? edge : fabric;
		c.save();
		c.translate(Math.round(p.x), Math.round(p.y));
		c.scale(dir, 1);
		for (const d of [-1, 1]) {
			const u = d * (side ? 1 : 3) + (walking && face !== "front" && face !== "back" ? g.swing * d : 0),
				v = (walking ? Math.min(0, g.lift * d) : 0) - (seated ? 4 : 0);
			box(
				u - 3,
				base - 1,
				6,
				Math.max(5, v - base + 2),
				pj ? fabric : i === 4 ? "#70453a" : i === 0 ? trim : "#3b3848",
			);
			r(u - 2, v - 2, 5, 2, i === 3 || pj ? cream : "#8d5846");
			if (side) r(u + 2, v - 1, 2, 2, i === 3 ? cream : ink);
		}
		box(-w, neck - 1, w * 2 + 1, 14, body);
		r(-w + 1, neck + 2, 2, 10, trim);
		r(1 - w, base, 2 * w - 1, 1, trim);
		if (pj) {
			for (let j = 0; j < 3; j++) r(-w + 2, neck + j * 4, 2 * w - 3, 1, fabric);
			r(0, neck, 1, 11, cream);
		} else if (out) {
			r(-w + 1, base - 1, w * 2 - 1, 2, fabric);
			if (!back) for (let k = 0; k < 3; k++) r(1, neck + 2 + k * 3, 2, 2, gold);
		} else if (i === 0) {
			r(-5, neck, 11, 4, edge);
			for (const d of [-1, 1]) {
				r(d * 4 - 1, neck, 3, 7, trim);
				r(d * 4, neck + 5, 1, 1, gold);
			}
			box(-3, base - 5, 7, 6, trim);
			if (!back) r(2, base - 8, 2, 6, gold);
		} else if (i === 1) {
			r(-6, neck, 13, 3, ink);
			r(-5, neck + 2, 10, 1, edge);
			r(-5, base - 1, 11, 1, edge);
		} else if (i === 2) {
			for (const d of [-1, 1]) r(4 * d - 1, neck, 2, 6, trim);
			r(-5, base - 4, 11, 4, edge);
			r(-4, base - 4, 3, 2, accent);
			r(1, base - 2, 2, 2, "#d95355");
		} else if (i === 3) {
			box(-6, neck - 1, 13, 7, edge);
			r(-4, neck + 2, 9, 3, trim);
			if (!back) for (const u of [-3, 3]) r(u, neck + 3, 1, 5, cream);
		} else {
			r(-3, neck, 7, 12, edge);
			if (!back) {
				r(0, neck, 1, 11, trim);
				for (let j = 0; j < 3; j++) r(1, neck + 2 + j * 3, 1, 1, ink);
			}
			if (i === 4) box(-7, base - 5, 6, 7, accent);
		}
		const sway = walking ? g.sway : 0;
		c.save();
		c.translate(
			diagonal ? 2 : side ? 1 : 0,
			head + (i === 1 && (p.m === "listen" || seated || p.m === "rest") ? Math.round(Math.sin(time * 4)) : 0),
		);
		// Soft outline and a separate rear layer for long hair.
		if (i === 2 && !walking && !seated && gesture > 5) c.translate(Math.round(2 * Math.sin(gesture)), 1);
		if (style === 2 || style === 5) {
			for (const d of [-1, 1]) {
				const u = d * 8 + sway;
				box(u - 3, -4, 7, 17, dark);
				r(u - 2, -2, 4, 13, hair);
				r(u - 1, 5, 3, 4, shine);
			}
		}
		box(-10, -10, 21, 17, dark);
		box(-8, -12, 17, 5, hair);
		r(-8, -9, 17, 9, hair);
		if (style === 0) {
			for (const [u, v] of [
				[-9, -5],
				[-6, -9],
				[-2, -11],
				[3, -10],
				[8, -7],
				[9, -3],
			]) {
				oval(u, v, 4, 4, ink);
				oval(u, v, 3, 3, hair);
				r(u - 2, v - 2, 3, 1, shine);
			}
		}
		if (style === 4) {
			for (const [u, v] of [
				[-8, -6],
				[-4, -10],
				[1, -12],
				[6, -10],
				[9, -5],
			]) {
				oval(u, v, 4, 4, ink);
				oval(u, v, 3, 3, hair);
				r(u - 2, v - 2, 4, 1, shine);
			}
			for (let k = 0; k < 6; k++) {
				r(3 + k, -12 - k * 0.5, 3, 2, shine);
				r(-7 + k, -8 + k * 0.5, 4, 1, shine);
			}
		}
		if (style === 1) {
			for (const [u, v] of [
				[-10, -10],
				[-5, -13],
				[1, -15],
				[7, -12],
				[11, -8],
			])
				for (let j = 0; j < 6; j++) r(u - j * 0.45, v + j, j + 1, 1, j < 2 ? shine : hair);
		}
		if (style === 2) {
			for (const d of [-1, 1]) {
				oval(d * 9, -8, 4, 5, dark);
				oval(d * 9, -9, 3, 3, hair);
				r(d * 9 - 1, -11, 3, 1, shine);
			}
		}
		if (style === 3) {
			r(-8, -10, 16, 5, hair);
			r(-5, -12, 8, 3, hair);
			r(-3, -13, 5, 2, shine);
			r(-9, -7, 6, 2, shine);
		}
		if (style === 5) {
			box(-9, -12, 19, 6, hair);
			r(-6, -11, 9, 1, shine);
		}
		const fx = side ? 5 : diagonal ? 2 : 0;
		if (!back) {
			const left = side ? -1 : fx - 8;
			box(left, -5, side ? 13 : 17, 13, skin);
			r(left + 2, 6, side ? 8 : 12, 1, p.skin ? skin : "#ec9c78");
			r(left + 1, -5, side ? 11 : 15, 2, hair);
			for (let j = 0; j < 3; j++) {
				const u = left + 1 + j * (side ? 3 : 5);
				r(u, -5, 3, style === 3 ? 3 : 3 + ((style + j) % 3), hair);
				r(u, -6, 2, 1, shine);
			}
			const eyes = side ? [8] : [fx - 4, fx + 4];
			for (const u of eyes) {
				if (style === 3) {
					box(u - 3, -2, 7, 7, "#c6dfe8");
					r(u - 2, -1, 5, 5, skin);
					r(u - 2, -1, 2, 1, cream);
				}
				if (blink || pose === "困了" || pose === "笑了") {
					r(u - 1, 2, 3, 1, ink);
					if (pose === "笑了") r(u, 1, 2, 1, ink);
				} else {
					r(u, pose === "出神" ? 2 : 0, 2, pose === "出神" ? 2 : 4, ink);
					r(u, 0, 1, 1, cream);
				}
				r(u - 1, 4, 3, 1, p.skin ? "#dd8968" : rose);
			}
			if (style === 3 && !side) r(fx - 1, 1, 3, 1, ink);
			r(side ? 9 : fx - 1, 5, pose === "笑了" ? 4 : 2, pose === "惊讶" ? 2 : 1, "#914945");
			if (side) box(-3, 0, 5, 5, skin);
		} else {
			r(-8, -6, 17, 9, hair);
			if (style === 0) {
				r(-9, -3, 3, 3, dark);
				r(4, -5, 5, 2, dark);
			}
			if (style === 4)
				for (let j = 0; j < 5; j++) {
					r(-6 + j, -3 - j, 5, 1, shine);
					r(j, 1 - j, 5, 1, dark);
				}
			if (style === 2 || style === 5) {
				for (const d of [-1, 1]) {
					r(d * 8 - 2, -3, 4, 12, hair);
					r(d * 8 - 2, 6, 4, 5, shine);
					r(d * 8 - 2, 9, 4, 2, style === 2 ? "#f7c5e7" : dark);
				}
			}
			for (let k = -7; k <= 6; k += 4) r(k, 2, 3, 3 + ((k + 7) % 3), hair);
			if (style !== 4) r(-6, -7, 8, 1, shine);
			if (diagonal) r(8, 0, 3, 5, skin);
		}
		if (style === 1) {
			r(-9, -9, 2, 8, ink);
			r(-7, -11, 15, 2, ink);
			if (!side) r(8, -9, 2, 8, ink);
			for (const u of side ? [-3] : [-9, 9]) {
				box(u - 2, -3, 6, 9, ink);
				r(u, -1, 2, 5, gold);
				r(u, 0, 1, 3, trim);
			}
		}
		if (style === 2 && !back) {
			for (let j = 0; j < 7; j++) r(-8 + j, -7 + Math.abs(3 - j), 1, 7 - 2 * Math.abs(3 - j), gold);
			r(-6, -5, 3, 3, cream);
		}
		if (i === 5) {
			r(-9, -6, 4, 3, accent);
			r(-8, -7, 2, 5, gold);
		}
		c.restore();
		if (winter) {
			box(-w - 1, neck - 1, 2 * w + 3, 5, accent);
			r(-w, neck, w * 2, 1, cream);
			r(-w - 1, neck + 2, 4, 8 + sway, accent);
			r(-w - 1, neck + 8 + sway, 4, 1, cream);
		}
		const animate = !walking && !seated && !rest && ["idle", "listen", "think", "talk", "wait"].includes(p.m);
		for (const d of [-1, 1]) {
			if (side && d === 1) continue;
			const lead = side || d === 1;
			const wave = lead && p.waving > time,
				act = !p.reaching && lead && animate && (gesture > 6 || (i === 3 && gesture > 2 && gesture < 4)),
				armX = side ? -1 : d * w,
				handX =
					lead && p.reaching
						? w + 6
						: wave
							? w + 4 + Math.round(Math.sin(time * 9) * 2)
							: act
								? [8 + Math.sin(time * 11) * 2, -1, 10, gesture < 4 ? 3 : 5, 1, 4][i]
								: armX + arm * d,
				handY =
					lead && p.reaching
						? neck + (p.knocking ? -7 + Math.sin(time * 12) * 3 : 3)
						: wave
							? neck - 6
							: act
								? neck + [-7, 9, 2, gesture < 4 ? 0 : -4, 2, 4][i] + Math.sin(time * 5) * 1.5
								: neck + 9 + (walking && !side ? arm * d * 0.45 : 0);
			for (let j = 0; j < 5; j++) {
				const a = j / 5;
				box(armX + (handX - armX) * a - 2, neck + 3 + (handY - neck - 3) * a - 2, 6, 6, sleeve);
			}
			for (let k = 0; k < 6; k++) {
				const a = k / 6;
				r(armX + (handX - armX) * a - 1, neck + 2 + (handY - neck - 3) * a, 4, 4, sleeve);
			}
			if (i === 1 && act) {
				r(handX - 3, handY, 7, 2, ink);
				r(handX - 1, handY - 1, 4, 1, edge);
			} else box(handX - 2, handY - 2, 5, 5, skin);
			if (i === 0 && gesture > 3 && gesture < 5 && !walking && !seated) {
				r(handX - 2, handY - 4 + Math.sin(gesture * 6), 6, 3, cream);
				r(handX - 2, handY - 4 + Math.sin(gesture * 6), 6, 1, trim);
			}
			if (act && i === 2) {
				r(handX, handY - 9, 1, 10, ink);
				r(handX - 1, handY - 11, 3, 4, accent);
			}
			if (i === 0 && act) r(handX - 2, handY + 3, 5, 2, cream);
		}
		if (p.m === "coffee" && i < 5) drink(i, 10, base - 4);
		if (i === 4 && p.m === "idle" && !seated) {
			box(-7, base - 5, 7, 8, accent);
			r(-6, base - 4, 5, 1, cream);
		}
		c.restore();
	}
	return draw;
}
// A separate 96-pixel illustration, not a crop from the floor canvas.
export function portrait(canvas, p, time, season, minute) {
	if (canvas.width !== 96 || canvas.height !== 96) canvas.width = canvas.height = 96;
	const c = canvas.getContext("2d"),
		i = p.owner ? 5 : p.i,
		style = p.owner ? [5, 0, 1, 2, 3, 4][p.hair] : i,
		[dark, hair, shine, trim, fabric, edge, accent] = palette(p),
		skin = skins[p.skin || 0],
		cheek = p.skin ? "#c77a66" : "#f29878",
		outfit = attire(p, season, minute),
		m = mood(p, time);
	const R = (x, y, w, h, col) => {
		c.fillStyle = col;
		c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
	};
	const O = (x, y, w, h, col) => {
		for (let j = -h; j <= h; j++) {
			const a = Math.round(w * Math.sqrt(1 - (j * j) / (h + 0.3) ** 2));
			R(x - a, y + j, 2 * a + 1, 1, col);
		}
	};
	const P = (points, color) => {
		const ys = points.map((a) => a[1]);
		for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
			const cuts = [];
			points.forEach(([x, a], j) => {
				const [u, b] = points[(j + 1) % points.length];
				if ((a <= y && b > y) || (b <= y && a > y)) cuts.push(Math.round(x + ((u - x) * (y - a)) / (b - a)));
			});
			cuts.sort((a, b) => a - b);
			for (let j = 0; j < cuts.length; j += 2) R(cuts[j], y, cuts[j + 1] - cuts[j], 1, color);
		}
	};
	const night = minute < 350 || minute > 1160;
	R(0, 0, 96, 96, night ? "#242744" : trim);
	O(48, 45, 43, 43, night ? "#494269" : fabric);
	O(48, 45, 39, 39, night ? "#625777" : edge);
	for (let j = 0; j < 50; j++) {
		const x = (j * 61 + 22) % 96,
			y = (j * 11 + 5) % 96;
		R(x, y, j % 3 ? 1 : 2, 1, cream);
		if (j % 5 === 0) {
			R(x - 1, y, 4, 1, gold);
			R(x, y - 2, 1, 5, cream);
		}
	}
	const long = style === 2 || style === 5;
	O(47, 38, 31, 30, ink);
	O(47, 38, 29, 28, dark);
	if (long)
		for (const d of [-1, 1]) {
			O(48 + d * 25, 54, 11, 31, ink);
			O(48 + d * 25, 54, 9, 30, dark);
			O(48 + d * 26, 54, 6, 24, hair);
			R(47 + d * 26, 49, 3, 20, shine);
		}
	if (style === 2)
		for (const d of [-1, 1]) {
			O(48 + 26 * d, 22, 12, 14, ink);
			O(48 + 26 * d, 21, 11, 12, hair);
			O(48 + 25 * d, 19, 9, 8, shine);
			R(45 + 26 * d, 13, 6, 2, cream);
		}
	const cloth = outfit === "睡衣" ? edge : outfit === "常服" ? fabric : trim;
	O(48, 97, 36, 27, ink);
	O(48, 97, 34, 25, cloth);
	O(48, 77, 15, 10, trim);
	R(41, 63, 14, 15, cheek);
	R(43, 70, 12, 7, skin);
	for (const d of [-1, 1]) {
		O(48 + 24 * d, 51, 6, 7, ink);
		O(48 + 24 * d, 51, 5, 6, skin);
		O(48 + 24 * d, 51, 3, 4, cheek);
		if (outfit === "睡衣") {
			for (let n = 0; n < 4; n++) R(48 + 20 * d - 5, 80 + n * 5, 12, 2, fabric);
		} else if (i === 0) {
			R(48 + 17 * d - 7, 77, 13, 19, cream);
			R(48 + 14 * d - 4, 77, 8, 19, trim);
			O(48 + 14 * d, 87, 2, 2, gold);
		} else if (i === 3) {
			O(48 + 14 * d, 78, 15, 10, trim);
			O(48 + 14 * d, 78, 12, 8, edge);
			R(48 + 6 * d, 80, 2, 13, cream);
			R(48 + 6 * d, 92, 2, 3, ink);
		} else if (i !== 1) {
			P(
				[
					[48, 96],
					[48 + 19 * d, 76],
					[48 + 11 * d, 70],
					[48, 80],
				],
				edge,
			);
			R(48 + 18 * d, 82, 3, 14, trim);
		}
	}
	if (i === 1 || outfit === "围巾和冬衣") {
		for (let j = 0; j < 4; j++)
			O(48, 75 + 3 * j, 22, 6, outfit === "围巾和冬衣" ? (j % 2 ? accent : gold) : j % 2 ? ink : trim);
	}
	if (i === 0) {
		R(54, 85, 4, 10, gold);
		R(54, 84, 4, 2, rose);
		R(38, 91, 20, 5, trim);
	}
	if (i === 2)
		for (const [x, y, col] of [
			[38, 88, accent],
			[60, 92, "#cc5360"],
			[28, 85, gold],
		])
			O(x, y, 3, 2, col);
	if (i === 4) {
		R(58, 82, 17, 14, ink);
		R(59, 83, 15, 13, accent);
		R(62, 83, 1, 13, gold);
		R(65, 86, 6, 3, cream);
	}
	if (i === 5) {
		O(48, 86, 5, 5, trim);
		O(48, 86, 3, 3, gold);
		R(47, 84, 2, 2, cream);
	}
	O(48, 45, 25, 26, ink);
	O(48, 44, 24, 25, cheek);
	O(48, 43, 23, 24, skin);
	R(42, 65, 12, 3, skin);
	for (const d of [-1, 1]) {
		const x = 48 + 11 * d;
		R(x - 4, 39, 9, 2, dark);
		O(x + d * 4, 56, 5, 2, cheek);
		if (m === "困了" || m === "笑了" || (time + 0.74 + i * 2.46) % 3.67 < 0.14) {
			R(x - 4, 49, 9, 2, ink);
			R(x - 2, m === "笑了" ? 47 : 51, 5, 2, ink);
		} else {
			const a = m === "出神" ? 3 : 0;
			R(x - 4, 45 + a, 9, 8 - a, cream);
			R(x - 3, 44 + a, 7, 10 - a, ink);
			R(x - 2, 50 + a * 0.4, 5, 3 - a * 0.4, dark);
			R(x - 2, 50 + a * 0.4, 4, 2, shine);
			R(x - 1, 45 + a, 3, 3, cream);
			R(x - 5, 44 + a, 10, 2, ink);
			R(x + 3 * d, 43 + a, 2, 2, ink);
		}
		if (style === 3) {
			O(x, 49, 10, 10, "#29384a");
			O(x, 49, 8, 8, skin);
			R(x - 4, 45, 8, 9, cream);
			R(x - 3, 44, 6, 10, ink);
			R(x - 2, 50, 4, 3, shine);
			R(x - 1, 45, 2, 2, cream);
			if (m === "笑了" || m === "困了" || (time + 0.74 + i * 2.46) % 3.67 < 0.14) {
				R(x - 5, 44, 10, 11, skin);
				R(x - 4, 49, 8, 2, ink);
			}
			R(x - 6, 44, 2, 3, cream);
			R(x - 4, 42, 2, 2, cream);
			R(46, 48, 4, 2, ink);
		}
	}
	R(47, 54, 2, 2, cheek);
	if (m === "惊讶") O(48, 61, 3, 3, dark);
	else {
		R(45, 61, 7, 2, "#894347");
		if (m === "自在" && i !== 1) {
			R(44, 60, 2, 2, "#894347");
			R(51, 60, 2, 2, "#894347");
		}
		if (i === 0 || i === 4) for (const x of [29, 32, 64, 67]) R(x, 54 + (x % 3), 1, 1, "#a95843");
		if (m === "笑了") {
			R(43, 59, 11, 3, "#894347");
			R(45, 59, 7, 1, cream);
			R(46, 61, 5, 2, rose);
		}
	}
	O(47, 24, 26, 15, dark);
	O(46, 23, 25, 14, hair);
	if (style === 4) {
		for (const [x, y, w, h] of [
			[18, 32, 6, 10],
			[74, 35, 6, 11],
			[63, 18, 15, 11],
			[45, 15, 19, 11],
			[27, 23, 12, 12],
		]) {
			O(x, y, w, h, ink);
			O(x, y, w - 1, h - 1, hair);
			O(x - 3, y - 3, Math.max(1, w - 6), 3, shine);
		}
		P(
			[
				[47, 13],
				[61, 1],
				[56, 10],
				[69, 5],
				[63, 18],
			],
			ink,
		);
		P(
			[
				[49, 14],
				[59, 4],
				[55, 13],
				[66, 7],
				[61, 18],
			],
			hair,
		);
		P(
			[
				[25, 23],
				[67, 13],
				[55, 27],
				[33, 34],
			],
			hair,
		);
	}
	const curls = style === 0;
	if (curls)
		for (const [x, y, a] of [
			[23, 33, 9],
			[27, 22, 10],
			[36, 16, 10],
			[49, 13, 10],
			[60, 17, 10],
			[68, 23, 9],
			[73, 33, 7],
		]) {
			O(x, y, a, a, ink);
			O(x, y, a - 1, a - 1, hair);
			O(x - 2, y - 3, a - 5, 2, shine);
			R(x - 4, y - 5, 3, 1, cream);
		}
	if (style === 1)
		for (const [x, y] of [
			[13, 21],
			[22, 7],
			[41, 2],
			[62, 3],
			[81, 16],
		]) {
			P(
				[
					[x, y],
					[x + 12, 17],
					[50, 32],
					[x - 3, 30],
				],
				dark,
			);
			P(
				[
					[x, y + 2],
					[x + 10, 19],
					[50, 30],
					[x, 27],
				],
				hair,
			);
			R(x, 14 + (y >> 1), 4, 1, shine);
		}
	const bangs = [
		[38, 32, 39, 34, 30],
		[37, 44, 35, 40, 34],
		[35, 31, 37, 30, 36],
		[38, 34, 31, 29, 34],
		[33, 40, 34, 36, 37],
		[36, 35, 30, 27, 28],
	][style];
	for (let k = 0; k < 5; k++) {
		const x = 21 + k * 10,
			y = bangs[k],
			s = style === 3 ? -4 : style === 1 ? 1 : 6;
		P(
			[
				[x, 22],
				[x + 15, 22],
				[x + 12, 31],
				[x + s, y + 2],
			],
			dark,
		);
		P(
			[
				[x, 20],
				[x + 14, 20],
				[x + 11, 29],
				[x + s, y],
			],
			hair,
		);
		R(x + 2, style === 4 ? 30 - k * 2 : 23 + (k % 2) * 2, style === 4 ? 11 : 8, style === 4 ? 2 : 3, shine);
		if (style !== 4) R(x + 4, 22 + (k % 2) * 2, 4, 1, cream);
	}
	for (const d of [-1, 1]) {
		const x = 48 + d * 24;
		P(
			[
				[x - 4, 28],
				[x + 5, 27],
				[x + 3, 43],
				[x, 50],
				[x - 4, 40],
			],
			dark,
		);
		R(x - 2, 30, 4, 11, hair);
		if (style === 1) {
			R(x + d * 4 - 3, 23, 6, 20, ink);
			O(x + d * 3, 48, 8, 12, ink);
			O(x + d * 3, 48, 6, 10, trim);
			O(x + d * 3, 48, 4, 8, gold);
			O(x + d * 3, 48, 3, 6, dark);
			R(x + d * 3 - 1, 44, 2, 7, cream);
		}
	}
	if (style === 2 || i === 5) {
		const x = style === 2 ? 69 : 25;
		P(
			[
				[x, 22],
				[x + 3, 28],
				[x + 10, 28],
				[x + 4, 33],
				[x + 6, 40],
				[x, 36],
				[x - 6, 40],
				[x - 4, 33],
				[x - 10, 28],
				[x - 3, 28],
			],
			gold,
		);
		O(x, 31, 3, 3, cream);
	}
	for (const d of [0, 95]) {
		R(d, 0, 1, 96, gold);
		R(0, d, 96, 1, gold);
	}
}
