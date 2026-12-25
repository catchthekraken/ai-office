import { album } from "./album.js";
import { berryPatch, gardenArt } from "./berries.js";
import { camera } from "./camera.js";
import { trees, worldHeight } from "./courtyard.js";
import { daylight } from "./daylight.js";
import { bedrooms } from "./doors.js";
import { notes, vignette } from "./everyday.js";
import { grounds, outings } from "./grounds.js";
import { haven } from "./haven.js";
import { hearth } from "./hearth.js";
import { furniture, homecoming } from "./homecoming.js";
import { encounters, rhythm, seasonalArt, storyArt } from "./homelife.js";
import { interiors } from "./interiors.js";
import { journal, keepsakes } from "./journal.js";
import { layout, style } from "./layout.js";
import { loft } from "./loft.js";
import { advance, floor, leisure, send, studio, swivel } from "./motion.js";
import { bookcase } from "./reading.js";
import { attire, mood, portrait, residents } from "./residents.js";
import { riverside } from "./riverside.js";
import { upstairs } from "./routines.js";
import { socialClock } from "./social.js";
import { workroom } from "./studio.js";
import { crossing, paperDesk, stationery } from "./voyage.js";
import { condition, message, pageAt, poster } from "./wall.js";
import { eastWing } from "./wing.js";
export function mount(root) {
	// Pi Roam disallows inline style elements. Keep styles in this shadow only.
	const sheet = new CSSStyleSheet();
	sheet.replaceSync(style);
	root.adoptedStyleSheets = [sheet];
	root.innerHTML = layout;
	const $ = (s) => root.querySelector(s),
		room = $("#room"),
		ctx = room.getContext("2d", { alpha: false, willReadFrequently: true }),
		D = $("#person"),
		wall = $("#wall"),
		K = "#302931",
		W = "#fff1cb",
		B = "#59403a",
		L = "#eac38b",
		_G = "#426653";
	let map = studio(),
		{ width: w, height: h, sofa, landing, tour } = map;
	let c = ctx,
		t = 0,
		night = false,
		minute = 550,
		sel = 0,
		seed = 123;

	function r(x, y, w, h, a) {
		c.fillStyle = a;
		c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
	}
	function box(x, y, w, h, a, b = K) {
		r(x + 1, y, w - 2, h, b);
		r(x, y + 1, w, h - 2, b);
		r(x + 1, y + 1, w - 2, h - 2, a);
	}
	function oval(x, y, w, h, a) {
		for (let j = -h; j <= h; j++) {
			const n = Math.round(w * Math.sqrt(1 - (j * j) / (h + 0.4) ** 2));
			r(x - n, y + j, n * 2 + 1, 1, a);
		}
	}
	function shadow(x, y, w, h = 4) {
		oval(x, y, w, h, "#6c32364a");
	}
	function rand(n) {
		seed = (seed * 16807) % 2147483647;
		return Math.floor((seed * n) / 2147483647);
	}
	// light, foliage and timber
	function haze(x, y, size, col, fade = "#ffb14500") {
		const g = c.createRadialGradient(x, y, 0, x, y, size);
		g.addColorStop(0, col);
		g.addColorStop(1, fade);
		r(x - size, y - size, size * 2, size * 2, g);
	}
	function beam(x, y, w, h, dx, col) {
		for (let j = 0; j < h; j++) r(x + j * dx, y + j, w, 1, col);
	}
	function tile(x, y, w, h, b, m, f) {
		box(x, y, w, h, b);
		r(x + 1, y + 1, w - 2, h - 3, m);
		r(x + 2, y + 1, w - 4, 1, f);
		r(x + 1, y + 2, 1, h - 5, f);
	}
	function leaf(x, y, d, k) {
		const a = [
			["#184643", "#347357", "#60964a", "#b3cb53"],
			["#2a4f46", "#42805a", "#79ae53", "#dada67"],
			["#1a474b", "#29645b", "#499676", "#8ed99a"],
		][k];
		for (let j = 0; j < 5; j++) {
			const n = [2, 3, 3, 2, 1][j],
				u = x + j * d;
			r(u - n, y + j, 2 * n, 2, a[0]);
			r(u - n + 1, y + j, 2 * n - 1, 1, a[2]);
			r(u, y + j, n, 1, a[1]);
		}
		r(x - 1, y, 3, 1, a[3]);
		r(x - 2, y + 1, 2, 1, a[3]);
	}
	function vine(x, y, h, d = 1) {
		for (let j = 0; j < h; j += 3) {
			const u = x + Math.round(Math.sin(j / 6) * 2);
			r(u, y + j, 2, 4, "#355440");
			leaf(u + (j % 2 ? -2 : 2), y + j, (j % 2 ? -1 : 1) * d, rand(3));
		}
	}
	function pot(x, y, s = 1) {
		const w = Math.round(6 * s),
			h = Math.round(11 * s);
		shadow(x, y, w + 2, 2);
		tile(x - w, y - h, w * 2, h + 1, "#854142", "#d9704d", "#ffb56e");
		r(x + 1, y - h + 1, Math.max(w - 2, 1), h - 2, "#ab5142");
		r(x - w + 1, y - 3, 2 * w - 2, 1, "#ffb877");
		tile(x - w - 1, y - h - 1, w * 2 + 2, 4, "#a4543d", "#fda961", W);
		if (s < 0.7) {
			for (let j = -1; j <= 1; j++) {
				const u = x + j * 3,
					v = y - h - 6 + Math.abs(j) * 2;
				oval(u, v, 2, 3, "#245041");
				r(u - 1, v - 2, 3, 4, "#70a74b");
				r(u - 1, v - 2, 1, 2, "#d4e068");
			}
			return;
		}
		for (let j = 0; j < 19; j++) {
			const d = j % 2 ? 1 : -1,
				n = rand(8) + 2,
				v = y - h - 5 - rand(14);
			for (let k = 0; k < y - h - v; k++) r(x + d * n * (1 - k / (y - h - v)), v + k, 1, 1, "#345644");
			leaf(x + d * n, v, d, rand(3));
		}
	}
	function rug(x, y, w, h, a, b) {
		shadow(x + w / 2, y + h - 2, w / 2, 3);
		for (let i = 2; i < h; i += 3) r(x - 3, y + i, w + 6, 1, b);
		box(x, y, w, h, a, "#783e40");
		box(x + 2, y + 2, w - 4, h - 4, a, b);
		box(x + 6, y + 6, w - 12, h - 12, a, b);
		for (let u = 4; u < w - 2; u += 5) for (const v of [4, h - 5]) r(x + u, y + v, 2, 1, b);
		for (let u = 12; u < w - 7; u += 14)
			for (let v = 12; v < h - 7; v += 12) {
				r(x + u - 2, y + v, 5, 1, b);
				r(x + u, y + v - 2, 1, 5, b);
				r(x + u - 1, y + v - 1, 3, 3, a);
			}
		for (let j = 1; j < h; j += 2) r(x + 1, y + j, w - 2, 1, "#39243d12");
	}
	function windowArt(x) {
		tile(x - 2, 1, 82, 58, "#713d38", "#945036", L);
		const sky = c.createLinearGradient(0, 4, 0, 50);
		light.sky.forEach((a, i) => {
			sky.addColorStop(i / 3, a);
		});
		r(x + 2, 4, 74, 49, sky);
		for (let i = 0; i < 13; i++) {
			const u = x + rand(54) + 3,
				v = 7 + rand(21);
			if (night) r(u, v, 1, 1, W);
			else {
				r(u, v, 13, 2, "#fff6d9");
				r(u + 3, v - 2, 8, 4, "#fff6d9");
				r(u + 4, v - 3, 4, 1, W);
				r(u + 2, v + 2, 16, 1, "#ffdbb9");
			}
		}
		for (let k = 0; k < 2; k++)
			for (let j = 0; j < 74; j++) {
				const v = 31 + Math.sin(x + j / 12 + 3 * k) * 4 + k * 7 + rand(2);
				r(x + 2 + j, v, 1, 53 - v, (night ? ["#454078", "#292d58"] : ["#9cc9b6", "#62a6a2"])[k]);
			}
		for (let j = 0; j < 10; j++) {
			const u = x + 6 + j * 7,
				v = 34 + rand(11);
			r(u, v, 6, 53 - v, night ? "#303259" : "#ffdcad");
			r(u, v, 2, 53 - v, night ? "#232342" : "#c58671");
			r(u - 1, v, 8, 2, "#a45757");
			for (let k = v + 4; k < 50; k += 4) r(u + 3, k, 2, 2, night ? L : "#558196");
		}
		for (let j = 0; j < 36; j++) {
			const u = x + 5 + rand(67),
				v = 46 + rand(5);
			oval(u, v, 4, 3, night ? "#203352" : "#509365");
			r(u - 2, v - 3, 4, 1, night ? "#325075" : "#a9cb56");
		}
		for (const u of [23, 50]) {
			r(x + u, 4, 4, 50, "#713d38");
			r(x + u + 1, 4, 2, 50, "#f2a55d");
			r(x + u, 4, 1, 50, W);
		}
		r(x, 22, 78, 3, B);
		r(x + 1, 22, 76, 1, W);
		tile(x - 4, 52, 86, 6, "#713734", "#c67947", "#ffe5a2");
		for (let j = 0; j < 48; j++)
			for (const k of [0, 1]) {
				const n = 5 + Math.floor(Math.abs(30 - j) * 0.32),
					u = x + (k ? 81 - n : -3);
				r(u, 5 + j, n, 1, "#667a74");
				r(u + 1, 5 + j, n - 2, 1, "#e3dabc");
				r(u + 2, 5 + j, 2, 1, "#fff3d4");
				r(u + n - 3, 5 + j, 2, 1, "#c1bb9d");
				if (j > 28 && j < 32) r(u, 5 + j, n, 1, L);
			}
		if (!night) haze(x + 40, 28, 53, "#fff2ab63");
	}
	function shelf(x, y) {
		shadow(x + 28, y + 1, 32);
		tile(x, y - 53, 56, 55, "#443639", "#695141", "#bb8f66");
		for (let j = 0; j < 3; j++) {
			const v = y - 3 - j * 16;
			r(x + 4, v - 13, 48, 13, "#462839");
			for (let i = 0; i < 11; i++) {
				const h = 7 + rand(6),
					u = x + 5 + i * 4;
				if (i >= 7 && (j + x) % 3 === 0) {
					if (i === 7) {
						tile(u, v - 10, 14, 10, "#70453d", "#bd8153", L);
						r(u + 5, v - 7, 5, 2, W);
					}
					continue;
				}
				r(u, v - h, 3, h, ["#c45152", "#eba24d", "#558f75", "#466385", "#f4be83", "#7b4254"][rand(6)]);
				r(u, v - h + 2, 3, 1, L);
				r(u, v - h, 1, h, "#fffcb82f");
				r(u, v - 2, 3, 1, "#67374e70");
			}
			r(x + 2, v, 52, 2, "#774036");
			r(x + 2, v, 52, 1, "#dc9259");
		}
		tile(x - 2, y - 56, 60, 5, B, "#b26541", L);
		vine(x + 47, y - 57, 15);
		vine(x + 52, y - 56, 9);
	}
	const attic = loft({ r, oval, tile, haze, pot, shadow, vine, rug, cup });
	const studioArt = workroom({ r, oval, tile, shadow, pot, haze });
	const patch = berryPatch(),
		berries = gardenArt({ r, oval, tile, haze, shadow });
	const kitchen = hearth({ r, oval, tile, shadow, cup, pot, haze, rug });
	const wing = eastWing({ r, box, tile, oval, pot, rand, rug, shelf, cup, vine, haze, leaf, shadow });
	let turbo = -1,
		feedAt = -100;
	// Carved at native resolution so the name also works without a CJK system font.
	function houseSign() {
		// The name is inlaid into the same walnut panelling as the letter rack.
		tile(45, 6, 201, 62, K, "#734433", "#b0794e");
		for (let x = 48; x < 242; x += 9) {
			r(x, 9, 8, 54, "#94603f");
			r(x, 9, 1, 54, "#aa744e");
			r(x + 4, 14 + (x % 13), 1, 20, "#835039");
		}
		tile(48, 10, 116, 48, K, "#633e35", "#d39560");
		tile(166, 17, 49, 29, "#452a30", "#694133", "#b7804a");
		tile(168, 19, 45, 25, "#483032", "#633d34", "#ab7850");
		for (let j = 0; j < 5; j++) r(171 + (j % 2) * 5, 23 + j * 4, 34, 1, "#be805126");
		for (const u of [169, 210]) for (const v of [20, 41]) r(u, v, 2, 2, "#a3784a");
		tile(46, 56, 199, 7, K, "#724234", "#efb878");
		for (const x of [55, 155, 231]) tile(x, 62, 6, 6, K, "#85543a", "#bf8246");
		for (const x of [172, 180, 198, 205]) {
			r(x, 61, 2, 4, "#ce9152");
			r(x - 1, 64, 4, 2, "#edc071");
		}
		function carve(x, y, d, col) {
			const line = (u, v, a, b) => r(x + u, y + v + d, a, b, col);
			// 栖
			line(3, 0, 1, 15);
			line(0, 4, 7, 1);
			for (let j = 0; j < 3; j++) {
				line(2 - j, 5 + j * 2, 1, 2);
				line(4 + j, 5 + j, 1, 2);
			}
			line(6, 1, 10, 1);
			line(9, 2, 1, 6);
			line(12, 2, 1, 7);
			line(7, 5, 9, 1);
			line(7, 5, 1, 10);
			line(15, 5, 1, 10);
			line(7, 13, 9, 1);
			line(8, 9, 1, 2);
			line(9, 8, 1, 1);
			line(12, 9, 3, 1);
			// 岸
			x += 19;
			line(7, 0, 1, 4);
			line(1, 1, 1, 3);
			line(13, 1, 1, 3);
			line(1, 3, 13, 1);
			line(2, 5, 13, 1);
			line(2, 5, 1, 6);
			line(1, 11, 1, 2);
			line(0, 13, 1, 2);
			line(5, 7, 9, 1);
			line(4, 10, 11, 1);
			line(9, 7, 1, 8);
		}
		carve(174, 24, 1, "#341e27");
		carve(174, 24, 0, "#f6d29b");
	}
	function shaft() {
		tile(4, -64, 40, 166, K, "#193544", "#b76a39");
		for (let i = 0; i < 10; i++) {
			const y = -60 + i * 16;
			r(9, y, 30, 14, i % 2 ? "#315458" : "#365f63");
			for (let j = 0; j < 14; j++) r(9 + j * 2, y + j, 2, 1, "#70999060");
		}
		for (const x of [5, 39]) {
			tile(x, -65, 5, 169, K, "#9f5337", L);
			r(x + 1, -62, 1, 161, "#ea9752");
			for (const y of [-65, -23, 9, 56, 98]) tile(x - 1, y, 7, 6, K, B, L);
		}
		for (const y of [-20, 100]) tile(7, y, 34, 4, K, B, L);
	}
	function cabin(y, front) {
		if (front) {
			tile(7, y, 34, 5, K, "#9f5139", L);
			for (const x of [9, 36]) {
				r(x, y - 37, 2, 38, K);
				r(x, y - 37, 1, 36, L);
			}
			r(11, y - 7, 25, 6, "#75e0de42");
			r(11, y - 8, 25, 1, L);
			return;
		}
		for (const x of [16, 30]) {
			r(x, -65, 2, y + 26, K);
			r(x, -65, 1, y + 26, "#bba160");
		}
		tile(8, y - 41, 32, 42, K, "#21474c", L);
		tile(11, y - 36, 26, 32, "#102e39", "#38757a", "#84c2bc");
		r(12, y - 33, 24, 26, "#284857");
		r(23, y - 35, 2, 30, "#67acaa");
		tile(7, y - 42, 34, 6, K, "#b9653d", L);
		oval(24, y - 39, 4, 2, K);
		r(22, y - 40, 5, 2, "#ffdb82");
		haze(24, y - 38, 13, "#ffb74566");
	}
	function bg() {
		const h = 320;
		seed = 46;
		r(0, 0, w, h, K);
		r(4, 4, w - 8, 65, "#c6c6ac");
		for (let x = 5; x < w - 2; x += 8) {
			r(x, 5, 2, 55, "#dfdbc1");
			r(x, 5, 1, 55, "#9fae96");
		}
		r(4, 54, w - 8, 15, "#4b3937");
		for (let x = 4; x < w - 4; x += 10) tile(x, 54, 10, 14, "#623435", "#765546", "#a37858");
		r(4, 54, w - 8, 2, L);
		for (let y = 69; y < h - 1; y += 10) {
			r(4, y, w - 8, 10, "#695046");
			for (let x = -rand(45); x < w - 4; x += 52) {
				r(x, y, 51, 9, ["#94705c", "#997761", "#92715e", "#a27d63", "#97715b"][rand(5)]);
				r(x + 1, y, 50, 1, "#b78f70");
				r(x + 1, y + 8, 49, 1, "#805e50");
				for (let j = 0; j < 7; j++)
					r(x + rand(32), y + 1 + rand(7), 3 + rand(17), 1, j % 2 ? "#eccc9724" : "#59353726");
				if (rand(4) === 1) {
					const u = x + rand(32);
					r(u, y + 4, 9, 1, "#80574a");
					r(u + 2, y + 5, 5, 1, "#cfaa80");
				}
			}
		}
		const shade = c.createLinearGradient(0, 69, 0, 100);
		shade.addColorStop(0, "#282630ae");
		shade.addColorStop(1, "#29243300");
		r(0, 69, w, 31, shade);

		for (const x of map.windows) {
			windowArt(x);
			pot(x + 12, 52, 0.52);
		}
		if (map.tall) {
			shelf(246, 73);
			pot(280, 16, 0.55);
		} else {
			shelf(495, 73);
			pot(533, 16, 0.55);
		}
		c.save();
		c.translate(sofa[0] - 322, sofa[1] - 99);
		rug(258, 86, 126, 76, "#554759", "#c7ba93");
		pot(381, 110, 0.8);
		// upholstered sofa
		shadow(321, 111, 45, 6);
		box(278, 74, 86, 38, "#785249");
		for (let i = 0; i < 3; i++) {
			const x = 281 + i * 27;
			box(x, 75, 27, 20, "#d5a56f", B);
			r(x + 2, 76, 23, 3, "#ffe0a2");
			for (const u of [6, 18])
				for (const v of [82, 89]) {
					r(x + u, v, 2, 2, "#8e5a3c");
					r(x + u, v + 2, 2, 1, L);
				}
			r(x + 1, 92, 25, 2, "#a86b45");
			box(x, 94, 27, 12, "#e5bc89", B);
			r(x + 2, 95, 23, 2, "#fff3cb");
		}
		for (const x of [275, 358]) {
			box(x, 87, 10, 23, "#b98056");
			r(x + 1, 88, 8, 5, L);
		}
		for (const x of [288, 339]) {
			tile(x, 84, 14, 14, "#966444", "#fff1bc", W);
			r(x + 2, 94, 10, 3, "#d5b38a");
			r(x + 4, 89, 6, 3, "#b96f50");
			r(x + 6, 87, 2, 7, "#b96f50");
		}
		shadow(321, 136, 25);
		box(297, 119, 48, 17, B);
		tile(296, 116, 50, 16, B, "#a07353", L);
		r(298, 118, 46, 1, L);
		r(298, 127, 46, 1, "#ad5942");
		r(301, 122, 13, 7, "#598999");
		r(302, 122, 2, 7, W);
		pot(337, 124, 0.42);
		oval(321, 126, 8, 3, B);
		oval(321, 125, 8, 3, W);
		cup(321, 125);
		for (let j = 0; j < 3; j++) {
			r(302, 124 + j * 2, 10 - j, 1, L);
		}
		r(305, 122, 2, 9, "#c65447");
		c.restore();
		if (!map.tall) {
			attic.reading();
		} else {
			pot(282, 444, 1.05);

			oval(216, 500, 25, 8, "#923e3c");
			oval(216, 498, 24, 7, "#ffb77b");
			oval(216, 498, 19, 5, "#bf704b");
			oval(236, 494, 4, 4, "#78b9ab");
		}
		for (let i = 0; i < map.desks.length; i++) desk(i);
		cafe();
		den();
		pot(18, h - 17, 0.9);
		pot(w - 17, h - 17, 0.95);
		// Frame the aisles with low greenery, outside the walking lanes.
		for (let j = 0; j < (map.tall ? 3 : 2); j++) {
			const v = 141 + 120 * j;
			for (const u of map.tall ? [12, w - 12] : [12]) {
				shadow(u, v, 8, 3);
				tile(u - 6, v - 15, 12, 17, B, "#b85736", "#ffd597");
				tile(u - 7, v - 17, 14, 5, B, "#dd8c47", L);
				for (let k = 0; k < 6; k++) leaf(u, v - 20 - k * 2, k % 2 ? -1 : 1, j % 3);
				for (let k = 0; k < 3; k++) {
					oval(u - 4 + k * 4, v - 28 - (k % 2) * 4, 2, 2, ["#ff8050", "#ffde78", "#efa4be"][j]);
					r(u - 4 + k * 4, v - 28 - (k % 2) * 4, 1, 1, W);
				}
			}
		}
		// A woven throw on one arm, with a hand-stitched border.
		const [sx, sy] = sofa;
		tile(sx + 22, sy - 8, 15, 21, "#354665", "#476982", "#a4ddd0");
		for (let k = 0; k < 3; k++) {
			r(sx + 24, sy - 5 + 6 * k, 11, 2, "#81c9b7");
			r(sx + 28, sy - 6 + 6 * k, 3, 4, W);
		}
		for (let k = 0; k < 6; k++) r(sx + 24 + k * 2, sy + 12, 1, 3, W);

		wing.paint();

		trim();
		houseSign();
		oval(229, 34, 13, 13, K);
		oval(229, 34, 12, 12, "#b67e47");
		oval(228, 34, 10, 10, "#ffebc7");
		for (const x of [245, 402]) tile(x, 0, 7, 69, K, B, L);
		for (let j = 0; j < 5; j++) {
			const y = 35 + j * 7;
			r(252, y, 150, 7, "#503435");
			r(252, y, 150, 6, j % 2 ? "#956a51" : "#805541");
			r(252, y, 150, 1, "#c18a5c");
			for (let k = 0; k < 3; k++) r(253 + (j % 2) * 19 + k * 54, y, 1, 6, "#55373a");
		}
		for (const x of [245, 302]) {
			const span = x === 245 ? 15 : 107;
			tile(x, 60, span, 9, K, B, L);
			tile(x, 55, span, 7, K, "#79543d", L);
		}
		for (const x of [256, 302]) tile(x, 46, 5, 22, K, B, L);
		for (const y of [61, 65]) r(261, y, 41, 2, "#ffe2a0");
		livedIn();
		attic.paint(c, map, night);
		kitchen.paint();
		shaft();
	}
	function cup(x, y) {
		box(x + 1, y - 5, 6, 5, W);
		box(x - 4, y - 7, 9, 8, W);
		r(x - 3, y - 6, 7, 2, B);
	}
	const names = ["小屿", "格罗克", "Gemini", "DeepSeek", "Claude"],
		colors = ["#87f5c2", "#ced7e5", "#a7baff", "#62ebdb", "#ffae7c"],
		roles = ["机器人手作迷", "黑胶唱片迷", "晚霞调色师", "小鱼饲养员", "壁炉边的读者"];
	function point(i) {
		return map.desks[i];
	}
	function chair(i, x, y, spinning = false) {
		shadow(x, y + 1, 12, 3);
		r(x - 8, y - 3, 17, 3, K);
		r(x - 2, y - 9, 4, 8, K);
		for (const d of [-8, 7]) box(x + d, y - 3, 4, 5, "#544055");
		const [dark, main, edge] = studioArt.fabric(i);
		tile(x - 11, y - 16, 23, 12, dark, main, edge);
		if (spinning) return;
		studioArt.back(i, x, y - 26);
		if (i === 4 && people[i].sit < 0.2) {
			tile(x - 10, y - 27, 15, 19, K, "#557985", "#adc4b5");
			r(x - 7, y - 25, 4, 16, "#335365");
			r(x, y - 25, 2, 15, "#8fb0ab");
			for (let j = 0; j < 17; j++) r(x - 10 - j * 0.29, y - 24 + j, 4, 1, "#47667a");
			r(x - 15, y - 9, 5, 2, W);
		}
		for (const u of [-12, 10]) tile(x + u, y - 14, 4, 6, "#191a32", "#373147", "#937168");
	}
	const drinks = ["黑糖珍珠奶茶", "热美式", "草莓鲜奶", "青柠气泡水", "桂花乌龙", "空杯"];
	function drink(i, x, y) {
		if (i === 1) {
			oval(x, y, 9, 3, K);
			oval(x, y - 1, 9, 3, "#c3955a");
			oval(x, y - 1, 7, 2, W);
			box(x + 3, y - 9, 7, 7, L);
			r(x + 5, y - 7, 3, 3, B);
			tile(x - 6, y - 11, 13, 11, K, "#344352", "#819599");
			r(x - 4, y - 4, 9, 1, "#dbb16b");
			oval(x, y - 10, 6, 3, K);
			oval(x, y - 10, 5, 2, W);
			oval(x, y - 10, 4, 1, "#49261f");
			r(x - 3, y - 10, 2, 1, "#b87946");
			return;
		}
		if (i === 5 || i === 4) {
			const body = i === 5 ? "#fff3db" : "#7aba92";
			box(x + 2, y - 7, 7, 7, body);
			r(x + 4, y - 5, 3, 3, B);
			box(x - 6, y - 9, 12, 10, body);
			oval(x, y - 8, 6, 3, K);
			oval(x, y - 8, 5, 2, W);
			oval(x, y - 8, 4, 1, i === 5 ? "#bbd4d7" : "#b55b25");
			if (i === 5) {
				r(x - 2, y - 8, 5, 1, "#f8ffff");
				r(x - 4, y - 5, 1, 4, "#b7cfd2");
			} else {
				r(x - 2, y - 8, 2, 1, L);
				r(x + 1, y - 9, 2, 1, L);
			}
			return;
		}
		const liquid = ["#de985f", "#734034", "#fa8d9a", "#64dace"][i];
		tile(x - 5, y - 13, 11, 14, K, "#d1f4eb", W);
		r(x - 3, y - 10, 7, 10, liquid);
		r(x - 4, y - 11, 1, 9, W);
		r(x - 3, y - 11, 7, 2, "#fff4cf");
		if (i === 0) {
			for (let j = 0; j < 5; j++)
				r(x - 3 + (j % 3) * 3 + (j > 2 ? 1 : 0), y - 2 - Math.floor(j / 3) * 3, 2, 2, "#432432");
			r(x - 3, y - 9, 7, 2, "#ffcd87");
		}
		if (i === 3) {
			for (let j = 0; j < 3; j++) r(x - 2 + 3 * (j % 2), y - 8 + j * 2, 2, 2, "#c5fdffaf");
		}
		if (i === 2) {
			r(x - 3, y - 8, 7, 4, "#ffd5c8");
			r(x - 2, y - 3, 2, 2, "#bd3942");
			r(x + 2, y - 4, 2, 2, "#bd3942");
		}
		tile(x - 6, y - 14, 13, 4, K, i === 0 ? "#efac60" : "#efecc9", W);
		r(x + 1, y - 19, 2, 8, K);
		r(x + 2, y - 19, 1, 6, ["#fd864a", "#73b7cc", "#ff7185", "#adf06b"][i]);
		if (i === 3) {
			oval(x - 4, y - 14, 4, 4, "#367745");
			oval(x - 4, y - 14, 3, 3, "#c6eb56");
			r(x - 4, y - 16, 1, 5, W);
		}
	}
	function writingDesk(i, x, y) {
		if (i === 5) {
			// A letter sealed with a heart, a reading lamp and an empty cup.
			shadow(x, y + 8, 21, 4);
			tile(x - 16, y - 5, 31, 18, B, "#286b65", "#90cead");
			tile(x - 12, y - 4, 24, 15, "#bf8150", "#fff0c4", W);
			for (let k = 0; k < 10; k++) {
				r(x - 10 + k, y - 2 + Math.floor(k * 0.6), 2, 1, "#d49b65");
				r(x + 8 - k, y - 2 + Math.floor(k * 0.6), 2, 1, "#d49b65");
			}
			r(x - 4, y + 1, 3, 3, "#c43e37");
			r(x, y + 1, 3, 3, "#c43e37");
			r(x - 3, y + 3, 5, 2, "#c43e37");
			r(x - 2, y + 5, 3, 1, "#c43e37");
			r(x - 1, y + 6, 1, 1, "#c43e37");
			drink(i, x + 24, y + 8);
			tile(x + 13, y - 21, 23, 14, K, "#48515b", W);
			tile(x + 15, y - 24, 8, 5, K, "#d08353", L);
			r(x + 15, y - 17, 19, 3, "#ca7542");
			oval(x + 25, y - 13, 7, 7, K);
			oval(x + 25, y - 13, 5, 5, L);
			oval(x + 25, y - 13, 4, 4, "#254257");
			r(x + 23, y - 15, 3, 2, "#97eee4");
			r(x + 31, y - 19, 3, 2, W);
			tile(x - 34, y + 1, 13, 5, K, "#30625b", L);
			r(x - 29, y - 15, 3, 17, K);
			r(x - 28, y - 15, 1, 17, L);
			for (let j = 0; j < 10; j++) {
				const d = 5 + Math.floor(j * 0.4);
				r(x - 28 - d, y - 19 + j, d * 2, 1, j === 0 ? K : "#ffae46");
				r(x - 28 - d, y - 19 + j, 2, 1, B);
				r(x - 30, y - 19 + j, 3, 1, "#ffdd71");
			}
			r(x - 37, y - 9, 18, 2, K);
			r(x - 34, y - 8, 12, 2, W);
			haze(x - 26, y - 5, 22, "#ffcc6399");
			return;
		}
		drink(i, x - 17, y + 6);
		if (i === 2) {
			// A tabletop easel and paint-stained palette.
			for (const u of [9, 33]) tile(x + u, y - 27, 3, 38, K, B, L);
			tile(x + 4, y - 32, 36, 34, B, W, L);
			tile(x + 18, y - 35, 8, 5, K, B, L);
			tile(x + 2, y + 1, 40, 4, K, B, W);
			oval(x + 21, y + 10, 13, 5, "#9f4b37");
			oval(x + 21, y + 9, 13, 5, "#ffe598");
			for (let j = 0; j < 5; j++)
				oval(
					x + 12 + j * 4,
					y + 9 - Math.sin(j * 0.8) * 2,
					1,
					1,
					["#ed4b45", "#f2912a", "#80bc53", "#529ecd", "#a368bd"][j],
				);
			tile(x - 38, y + 1, 11, 12, K, "#528694", "#a5efe9");
			for (let k = 0; k < 4; k++) {
				r(x - 37 + k * 3, y - 6 - k, 1, 11, L);
				r(x - 37 + k * 3, y - 7 - k, 2, 3, colors[k]);
			}
		} else {
			// Claude's ink-green typewriter with brass keys and a fresh sheet.
			tile(x + 3, y - 9, 37, 21, K, "#24685c", "#9fd6a6");
			tile(x + 8, y - 24, 25, 18, B, W, "#fff");
			for (let j = 0; j < 4; j++) r(x + 11, y - 21 + j * 3, 17 - (j % 2) * 4, 1, "#966f60");
			r(x + 1, y - 9, 41, 4, K);
			r(x + 5, y - 7, 33, 1, L);
			for (let j = 0; j < 3; j++) for (let k = 0; k < 8; k++) r(x + 6 + k * 4 + (j % 2), y - 2 + j * 3, 3, 2, W);
			r(x + 13, y + 7, 15, 2, L);
			for (let j = 0; j < 3; j++) tile(x - 39 + j, y + 8 - j * 4, 15, 5, B, j % 2 ? W : "#cb6d48", W);
		}
	}
	let painting = 0,
		robotAt = -10;
	function littleBot() {
		const [a, b] = point(0),
			x = a + 30,
			y = b - 55;
		const age = t - robotAt;
		for (const d of [-4, 4]) {
			if (d === 4 && event?.cat && event.begin != null) continue;
			oval(x + d, y + 12, 2, 2, K);
			r(x + d, y + 12, 1, 1, L);
		}
		if (age >= 4) return;
		const bounce = reduced?.matches ? 0 : Math.round(Math.sin(age * 6) * 2);
		r(x - 6, y - 4, 13, 6, "#203647");
		for (const d of [-3, 3]) {
			r(x + d - 1, y - 2, 3, 1, "#89ffbb");
			r(x + d, y - 3, 1, 1, "#89ffbb");
		}
		const v = y - 16 + bounce;
		r(x - 4, v, 3, 3, "#ff8367");
		r(x, v, 3, 3, "#ff8367");
		r(x - 3, v + 2, 5, 2, "#ff6656");
		r(x - 2, v + 4, 3, 1, "#ff6656");
		r(x - 1, v + 5, 1, 1, W);
		haze(x, y - 7, 13, "#ffd56966");
	}

	function paintStudy() {
		const [a, b] = point(2),
			x = a + 7,
			y = b - 68;
		const palette = [
			["#8062ae", "#fd9b72", "#ffd182", "#6e5085", "#453457"],
			["#5bbdce", "#b7e9ee", "#ffeab0", "#4c968f", "#21545e"],
			["#17274e", "#3e538a", "#ad91b4", "#27385e", "#132344"],
		][painting];
		for (let j = 0; j < 3; j++) r(x, y + j * 9, 30, 9, palette[j]);
		oval(x + 21, y + 10, 4, 4, W);
		for (let j = 0; j < 30; j++) {
			const height = 9 + Math.floor(Math.sin(j * 0.38) * 3);
			r(x + j, y + 27 - height, 1, height, palette[3]);
			r(x + j, y + 23 + Math.sin(j * 0.3) * 2, 1, 5 - Math.sin(j * 0.3) * 2, palette[4]);
		}
		r(x + 17, y + 20, 8, 1, W);
	}
	// Personal pinboards and collections sit on the back edge of each desk.
	function collection(i, x, y) {
		const accent = ["#66dbb2", "#9e97cf", "#d6a5ff", "#67dfee", "#ffab62", "#adc388"][i];
		const wood = ["#286758", "#3e3955", "#645186", "#236c81", "#99502f", "#57725e"][i];
		tile(x - 42, y - 25, 84, 23, wood, wood, accent);
		for (let u = -38; u < 40; u += 4) for (let v = -21; v < -6; v += 4) r(x + u, y + v, 1, 1, "#21163463");
		tile(x - 43, y - 7, 86, 5, B, "#995038", "#ffcd81");
		r(x - 39, y - 23, 78, 1, "#fff7b9a3");
		function print(u, v, col) {
			tile(x + u, y + v, 13, 14, B, W, W);
			r(x + u + 2, y + v + 2, 9, 8, col);
			oval(x + u + 7, y + v + 5, 2, 2, L);
			r(x + u + 4, y + v - 1, 5, 2, "#ff9971");
		}
		if (i === 0) {
			// tiny robot kit
			const u = x + 30;
			tile(u - 6, y - 13, 13, 8, wood, accent, W);
			tile(u - 8, y - 22, 17, 11, "#435957", "#e2ead7", W);
			r(u - 6, y - 20, 13, 6, "#203647");
			for (const d of [-3, 3]) r(u + d, y - 18, 2, 2, accent);
			r(u, y - 25, 1, 4, K);
			r(u - 1, y - 26, 3, 2, "#fd7541");
			r(u - 3, y - 10, 6, 2, wood);
		} else if (i === 2) {
			// colour swatches
			print(-37, -22, "#714f9d");
			for (let j = 0; j < 3; j++)
				for (let k = 0; k < 3; k++)
					r(
						x - 18 + 5 * j,
						y - 20 + 4 * k,
						4,
						3,
						["#fb876b", "#ffcf83", "#d7f484", "#a5edc5", "#75dee8", "#7284db", "#9873e1", "#e7a6ed", W][
							3 * j + k
						],
					);
		} else if (i === 3) {
			// tiny sailing boat
			r(x + 29, y - 22, 1, 14, B);
			for (let k = 0; k < 9; k++) r(x + 28 - k, y - 21 + k, k + 1, 1, W);
			for (let k = 0; k < 7; k++) r(x + 31, y - 19 + k, k + 1, 1, "#ffc054");
			r(x + 21, y - 12, 18, 3, K);
			r(x + 23, y - 11, 14, 2, "#e56b43");
			r(x + 27, y - 23, 6, 2, "#ff6846");
		} else if (i === 4) {
			// reading shelf
			for (let j = 0; j < 7; j++) {
				const h = 9 + ((j * 5) % 8),
					u = x - 37 + 5 * j;
				tile(u, y - 6 - h, 6, h, K, [L, "#519484", "#e56842", W][j % 4], W);
				r(u + 1, y - 10, 4, 1, B);
			}
		} else {
			print(-18, -22, "#6eaaa7");
			print(-2, -20, "#ed976e");
			print(14, -22, "#899f73");
			pot(x + 33, y - 5, 0.53);
		}
	}
	function cafe() {
		const [x, y] = map.bar;
		c.save();
		c.translate(x, y);
		shadow(0, 1, 49, 4);
		tile(-45, -12, 90, 17, K, "#4c3d39", L);
		r(-42, 2, 84, 2, "#9f4e39");
		for (let u = -42; u < 44; u += 14) {
			tile(u, -9, 13, 10, "#40343b", "#916448", "#d6a270");
			r(u + 2, -7, 9, 6, "#4c3d39");
			r(u + 5, -5, 3, 2, L);
		}
		tile(-47, -17, 94, 9, B, "#ba6543", L);
		r(-44, -16, 87, 2, "#ffda8d");
		// brass espresso machine, grinder and striped pastry case
		tile(-21, -34, 32, 22, K, "#a14132", "#ffb863");
		tile(-18, -28, 26, 14, K, "#492e38", "#ae654c");
		r(-16, -16, 22, 2, L);
		for (const u of [-14, 3]) {
			oval(u, -31, 2, 2, K);
			r(u, -32, 1, 2, W);
		}
		r(-11, -26, 11, 3, "#a6b6a9");
		r(-7, -24, 3, 4, L);
		r(-5, -25, 10, 2, K);
		cup(-6, -16);
		tile(-35, -25, 12, 12, K, "#425763", "#96b2b4");
		tile(-34, -32, 10, 9, K, "#874931", L);
		r(-31, -20, 4, 5, K);
		tile(14, -27, 25, 14, B, "#8fb9b1", "#e0fff4");
		r(15, -19, 23, 1, W);
		for (let j = 0; j < 3; j++)
			for (const v of [-22, -16]) {
				oval(19 + j * 7, v, 3, 2, "#ab5533");
				r(17 + j * 7, v - 1, 5, 2, L);
				r(18 + j * 7, v - 2, 2, 1, W);
			}
		for (let j = 0; j < 6; j++) r(13 + 5 * j, -29, 5, 4, j % 2 ? W : "#db5540");
		pot(-43, -15, 0.52);
		pot(43, -14, 0.43);
		oval(0, -3, 11, 7, K);
		oval(0, -3, 10, 6, L);
		oval(0, -3, 9, 5, "#763b36");
		oval(0, -3, 5, 3, "#f7c87f");
		for (let j = -3; j <= 3; j++) r(j, -3 + Math.sin(j * 0.7), 1, 1, K);
		for (const d of [-1, 1]) {
			tile(d * 49 - 3, -30, 7, 31, K, "#8d4736", L);
			oval(d * 49, -31, 4, 4, B);
			oval(d * 49, -32, 3, 3, L);
			r(d * 49 - 1, -34, 2, 4, W);
			haze(d * 49, -33, 12, "#ffb64988");
		}
		c.restore();
	}
	function den() {
		const [x, y] = map.den;
		shadow(x, y + 2, 20, 4);
		oval(x, y - 6, 17, 12, K);
		oval(x, y - 6, 16, 11, "#d46638");
		for (const d of [-1, 1]) for (let j = 0; j < 8; j++) r(x + 10 * d - j / 2, y - 20 + j, 2 + j, 1, "#f59f49");
		oval(x, y - 5, 12, 9, "#763c37");
		oval(x, y, 15, 4, "#f7a263");
		oval(x, y, 12, 3, "#dc6c50");
		oval(x + 19, y, 3, 3, "#48897d");
		r(x + 18, y - 2, 2, 1, W);
	}
	let brewed = -100;
	function steam() {
		const [x, y] = map.bar;
		const hot = t - brewed < 4;
		const time = reduced?.matches ? 0 : t;
		for (let j = 0; j < (hot ? 9 : 3); j++) {
			const a = (time * 7 + j * 4) % 13;
			r(x - 6 + Math.sin(a * 0.4 + j) * 2 + (j % 3), y - 21 - a, 2, 2, "#fffbe89d");
		}
		if (night) haze(x + 22, y - 24, 36, "#ffc36463");
		if (hot) {
			haze(x - 6, y - 17, 19, "#ffb54a85");
			if (!reduced?.matches) {
				const b = y - 36 - (t - brewed) * 3;
				r(x - 9, b, 3, 3, "#ff7962");
				r(x - 5, b, 3, 3, "#ff7962");
				r(x - 8, b + 2, 5, 2, "#ff7962");
				r(x - 6, b + 4, 1, 1, W);
			}
		}
	}

	function listeningDesk(x, y) {
		// A print of the river after dusk tucked behind the amplifier.
		for (let j = 2; j >= 0; j--) {
			const u = x - 37 + j * 4,
				v = y - 26 - j * 2;
			tile(u, v, 29, 30, K, ["#425072", "#bc6847", "#90ad91"][j], W);
		}
		r(x - 35, y - 23, 25, 21, "#37365a");
		oval(x - 18, y - 17, 5, 5, "#f4bf79");
		for (let j = 0; j < 25; j++) {
			const u = x - 35 + j,
				v = y - 8 - 4 * Math.sin(j * 0.19);
			r(u, v, 1, y - 1 - v, "#486c83");
			r(u, v + 2, 1, 2, "#213449");
			if (j % 4 === 0) r(u, y - 6, 3, 1, "#fed8a5");
		}
		tile(x - 38, y + 1, 27, 13, K, "#987358", L);
		tile(x - 36, y + 3, 12, 6, B, "#f5bc6f", W);
		r(x - 30, y + 5, 1, 3, K);
		for (const j of [0, 1]) {
			oval(x - 20 + j * 6, y + 7, 2, 2, K);
			r(x - 20 + j * 6, y + 6, 1, 1, W);
		}
		// Blank walnut plinth and a spindle with two concentric grooves.
		tile(x - 8, y - 21, 39, 30, K, "#704539", "#d29c66");
		tile(x - 7, y - 20, 37, 25, K, "#a06b50", "#d9af87");
		for (const [w, h, col] of [
			[15, 11, K],
			[13, 10, "#55536a"],
			[12, 9, "#201f31"],
			[10, 7, "#414458"],
			[9, 6, "#222338"],
			[5, 4, "#d9704c"],
			[3, 2, "#f8bc76"],
		])
			oval(x + 8, y - 8, w, h, col);
		r(x + 7, y - 9, 2, 2, W);
		oval(x + 25, y - 16, 3, 3, K);
		r(x + 24, y - 17, 3, 2, L);
		for (let j = 0; j < 13; j++) r(x + 25 - j * 0.5, y - 15 + j, 2, 1, W);
		tile(x + 16, y - 5, 5, 4, K, L, W);
		r(x - 4, y + 6, 5, 1, "#ffb975");
		r(x + 5, y + 6, 5, 1, "#6dcea8");
		drink(1, x + 32, y + 13);
	}
	function desk(i) {
		let [x, y] = point(i);
		studioArt.weave(i, x, y);
		y -= 39;
		beam(x - 40, y + 14, 82, 22, -0.55, "#57233454");
		shadow(x, y + 26, 43, 6);
		for (const u of [x - 38, x + 25]) {
			tile(u, y + 13, 14, 16, "#78363b", "#a7573a", "#e68b4b");
			for (const j of [19, 24]) {
				r(u + 1, y + j, 12, 1, B);
				r(u + 5, y + j + 1, 5, 1, L);
			}
		}
		tile(x - 41, y - 1, 82, 21, "#632e30", "#71513f", "#cda36b");
		tile(x - 42, y - 5, 84, 22, "#974331", "#b78459", "#eac999");
		for (let j = 0; j < 12; j++) r(x - 37 + rand(58), y - 3 + rand(16), 12, 1, "#ffd58b45");
		r(x - 39, y + 14, 78, 1, "#ffc16b");
		studioArt.props(i, x, y);
		if (i === 1) {
			listeningDesk(x, y);
			return;
		}
		collection(i, x, y);
		if (i === 2 || i === 4 || i === 5) {
			writingDesk(i, x, y);
			return;
		}
		box(x - 19, y + 4, 43, 10, ["#3c5578", "#49404c", "#70507c", "#347677", "#a75332"][i]);
		r(x - 10, y + 2, 20, 3, K);
		r(x - 3, y - 3, 6, 7, K);
		tile(x - 19, y - 22, 38, 24, "#302437", "#403951", "#84778a");
		r(x - 17, y - 20, 34, 18, "#172539");
		const a = colors[i];
		if (i === 0) {
			r(x - 16, y - 19, 5, 15, "#304859");
			for (let j = 0; j < 6; j++) r(x - 9 + (j % 3) * 2, y - 18 + j * 2, rand(10) + 5, 1, [a, L, "#90de9e"][j % 3]);
		}
		if (i === 3) {
			for (let j = 0; j < 3; j++) {
				r(x - 13, y - 18 + j * 5, 4, 3, a);
				r(x - 7, y - 17 + j * 5, rand(10) + 8, 1, "#6cacb4");
			}
		}
		r(x + 13, y, 2, 1, "#96ffc2");
		box(x - 13, y + 6, 26, 7, "#5e5252");
		for (let j = 0; j < 2; j++) for (let k = 0; k < 8; k++) r(x - 11 + k * 3, y + 7 + j * 3, 2, 2, W);
		box(x + 16, y + 6, 6, 7, "#ece4d3");
		r(x + 18, y + 7, 1, 2, K);
		if (i === 0) {
			tile(x - 40, y - 24, 18, 27, "#33243c", "#50475b", "#b6967d");
			r(x - 38, y - 22, 14, 22, "#183347");
			r(x - 33, y + 3, 5, 2, K);
			r(x - 37, y + 4, 13, 2, K);
		} else if (i === 3) {
			tile(x - 40, y - 13, 19, 19, "#266176", "#7bcbd7", W);
			r(x - 38, y - 9, 15, 12, "#398db1");
			r(x - 38, y + 2, 15, 2, L);
			r(x - 37, y - 4, 1, 6, "#7ecd72");
			r(x - 36, y - 6, 2, 4, "#93ed8f");
		} else {
			for (let j = 0; j < 3; j++) tile(x - 39 + j, y + 5 - j * 4, 15, 5, "#8a4d46", [a, "#ff7164", W][j], W);
			r(x - 37, y - 12, 6, 8, K);
			r(x - 36, y - 11, 4, 5, L);
		}
		drink(i, x + 30, y + 13);
		r(x + 26, y + 17, 11, 2, a);
	}
	// Small signs of life: a frayed arm, drying watercolours and sun patches.
	function livedIn() {
		for (let j = 0; j < 3; j++)
			for (let k = 0; k < 6; k++) {
				r(436 + j * 2 - k * 0.28, 109 + k, 1, 1, "#3f584f");
				r(437 + j * 2 - k * 0.28, 109 + k, 1, 1, "#dace9b");
			}
		for (let j = 0; j < 78; j++) r(315 + j, 54 + Math.sin(j * 0.041) * 4, 1, 1, K);
		for (let i = 0; i < 3; i++) {
			const x = 321 + 24 * i,
				y = 54 + (i === 1 ? 4 : 2);
			r(x + 2, y + 1, 18, 14, "#2a162f66");
			r(x, y, 18, 14, W);
			r(x + 1, y + 1, 16, 10, ["#7fb4bf", "#db8a71", "#616585"][i]);
			oval(x + 11, y + 5, 2, 2, i === 2 ? W : L);
			for (let j = 0; j < 16; j++) {
				const h = 3 + Math.sin(j * 0.36 + i) * 2;
				r(x + 1 + j, y + 11 - h, 1, h, ["#528773", "#805571", "#30384d"][i]);
			}
			r(x + 7, y - 2, 3, 5, B);
			r(x + 8, y - 2, 1, 4, L);
		}
		if (night) return;
		// Floor reflections fall away from the balcony and window mullions.
		c.save();
		c.globalCompositeOperation = "screen";
		for (const [x, y, n] of [
			[266, 70, 4],
			[423, 63, 3],
		])
			for (let i = 0; i < n; i++) {
				for (let j = 0; j < 2; j++) {
					const dy = 20 * j;
					beam(x + i * 23 + dy * light.slope, y + dy, 20, 17, light.slope, j ? "#ffdb7540" : "#ffe39952");
				}
			}
		c.restore();
	}
	// A single line of sight under the upstairs joists, from the folding table
	// across the open loggia and on through the neighbouring sitting room glass.
	function riverPorch(f) {
		c.save();
		c.imageSmoothingEnabled = false;
		c.drawImage(skyline.outlook, 251, 3);
		if (forecast?.code >= 51) {
			const snow = forecast.code >= 71 && forecast.code <= 77;
			for (let j = 0; j < 38; j++) {
				const y = (j * 31 + f * (snow ? 8 : 60)) % 31;
				r(254 + ((j * 47) % 146) - y * 0.09, y + 4, 1, snow ? 1 : 3, snow ? "#fff9eb" : "#d2ebf9b8");
			}
		}
		// The window beside the open deck continues the exact same horizon.
		for (const x of [402, 409, 438, 465, 488])
			tile(x, 4, x === 402 ? 7 : 4, x === 402 ? 65 : 48, K, "#86513b", "#bc875d");
		r(412, 5, 76, 40, "#ffe7aa28");
		r(412, 43, 77, 3, "#ae704b");
		r(412, 45, 78, 8, "#633f35");
		r(412, 50, 78, 2, "#ab7456");
		for (let j = 0; j < 17; j++) r(418 + j, 26 - j, 5, 1, "#fff6d43d");
		// Low open railing, edge-lit seat, book and a brass wind bell.
		for (let x = 254; x < 402; x += 21) tile(x, 35, 4, 13, K, "#774632", "#e6ac68");
		tile(251, 36, 152, 4, K, "#975f43", "#edbe82");
		shadow(357, 48, 38, 3);
		for (const x of [325, 386]) tile(x, 42, 5, 9, K, B, L);
		tile(320, 37, 74, 9, K, "#784635", "#f3c37a");
		r(322, 40, 70, 2, "#b47a52");
		for (const x of [324, 361]) tile(x, 39, 29, 5, K, "#97505a", "#e49879");
		tile(309, 42, 10, 7, K, B, L);
		cup(313, 42);
		const sway = Math.round(Math.sin(f * 1.8) * 2);
		r(394, 4, 1, 9, K);
		oval(394, 13, 4, 4, "#6b4541");
		oval(394, 12, 3, 3, "#f4c378");
		r(389, 14, 10, 2, "#633943");
		r(394, 16, 1, 4, K);
		r(393 + sway, 19, 3, 8, "#953f47");
		r(393 + sway, 23, 3, 2, "#ffe1a0");
		if (!night) {
			for (let j = 0; j < 10; j++) r(260 + j * light.slope, 45 + j, 43, 1, "#ffe69438");
		} else haze(394, 13, 14, "#feb46469");
		c.restore();
	}
	function linen(time, closed) {
		for (const d of [-1, 1])
			for (let j = 0; j < 46; j++) {
				const f = j / 45,
					w = 4 + Math.round(6 * Math.abs(f - 0.58) + 30 * closed),
					u = (d === 1 ? 491 : 415) - d * (w + Math.sin(time * 1.5 + j * 0.13 + d) * f * f * 4);
				const x = d === 1 ? u : u - w;
				r(x, 6 + j, w, 1, "#fff3cd6e");
				r(u, 6 + j, 1, 1, "#ffeccbda");
				r(u + d * 3, 6 + j, 1, 1, "#fff8e991");
				if (j > 41) r(x, 6 + j, w, 1, "#ffe9c57d");
			}
	}
	function trim() {
		const h = 320;
		for (const x of [0, w - 6]) {
			r(x, 0, 6, h, K);
			r(x + 1, 3, 4, h - 7, "#654f45");
			r(x + 2, 6, 1, h - 12, L);
		}
		r(0, h - 6, w, 6, K);
		r(5, h - 6, w - 10, 2, "#a25d3f");
		r(0, 0, w, 6, "#502935");
		r(2, 3, w - 4, 2, "#997358");
		for (const x of [8, 68, 167, 240, 329, w - 8]) {
			for (let j = -2; j < 3; j++) vine(x + j * 5, 1, rand(15) + 4);
			vine(x, 2, rand(20) + 15);
		}
		for (let j = 0; j < w - 4; j++) {
			const y = 6 + Math.abs(Math.sin(j / 42)) * 8;
			r(j, y, 2, 1, K);
			if (j % 28 === 7) {
				r(j, y, 1, 3, K);
				oval(j, y + 4, 1, 2, "#ffbc55");
				haze(j, y + 4, 7, "#ffbb488f");
				r(j, y + 3, 1, 2, W);
			}
		}

		for (const x of [5, w - 11]) for (let j = 0; j < 7; j++) leaf(x + rand(8), h - 22 + rand(16), j % 2 ? -1 : 1, 1);
		for (const x of [36, 198, 342]) for (let j = 0; j < 8; j++) leaf(x + rand(36), h - 7 + rand(6), 1, rand(3));
		// sun pouring through windows
		if (!night)
			for (const x of map.windows) {
				c.save();
				c.globalCompositeOperation = "screen";
				for (let j = 0; j < 197; j++) {
					const u = x + j * light.slope;
					r(u, 19 + j, 60, 1, `rgba(255,187,70,${0.16 - j * 0.0008})`);
					for (const k of [1, 24, 49]) r(u + k, 19 + j, 15, 1, `rgba(255,183,69,${0.1 - j * 0.0005})`);
				}
				haze(x + 22, 38, 95, "#ffad414d");
				c.restore();
			}
		for (const [x, y] of [
			[0, 110],
			[w - 1, 180],
			[0, h - 4],
			[w, h - 7],
		])
			haze(x, y, 80, "#491e425e", "#33143c00");
	}
	// Precipitation stays behind the wooden window muntins, never on the furniture.
	function skyEffects() {
		const code = forecast?.code;
		if (code == null || code < 2) return;
		const fog = code === 45 || code === 48,
			snow = [71, 73, 75, 77, 85, 86].includes(code),
			wet = code >= 51;
		for (const x of map.windows) {
			c.save();
			c.beginPath();
			for (const [u, span] of [
				[12, 11],
				[27, 23],
				[54, 12],
			]) {
				c.rect(x + u, 14, span, 8);
				c.rect(x + u, 25, span, 25);
			}
			c.clip();
			r(x, 10, 78, 42, fog ? "#c3dadc85" : wet ? "#31547162" : "#6e889438");
			if (wet) {
				const phase = reduced?.matches ? 0 : t;
				for (let j = 0; j < 32; j++) {
					const speed = snow ? 8 : 65,
						v = 10 + ((j * 13 + phase * (speed + (j % 7))) % 42),
						u = x + 12 + ((j * 23 + (snow ? Math.sin(phase + j) * 4 : -v * 0.2) + 60) % 55);
					r(u, v, 1, snow ? 1 : 3, snow ? "#fffdf5" : "#c9efffcc");
					if (snow && j % 4 === 0) r(u + 1, v, 1, 1, W);
				}
			}
			c.restore();
		}
	}
	function lamp(i) {
		const [x, y] = point(i),
			a = x + (leftLamp(i) ? -41 : 41),
			b = y - 59,
			d = leftLamp(i) ? 1 : -1;
		r(a - 4, b + 11, 9, 3, K);
		r(a - 3, b + 11, 7, 1, L);
		r(a - 1, b - 4, 3, 16, K);
		r(a, b - 4, 1, 15, "#e5a362");
		r(a + (d < 0 ? -7 : 0), b - 5, 8, 3, K);
		const u = a + 7 * d;
		tile(u - 4, b - 5, 9, 5, K, "#a55a37", "#f8b658");
		r(u - 5, b - 1, 11, 2, B);
		r(u - 4, b, 9, 2, "#ffed9d");
		haze(u, b + 4, 17, "#ffcf6377");
		for (let k = 0; k < 15; k++) r(u - 4 - k * 0.3, b + 2 + k, 8 + k * 0.6, 1, "#ffc45c29");
	}

	function weather(date) {
		// Window panes clip moving clouds and occasional shooting stars behind the frame.
		for (const x of map.windows) {
			c.save();
			c.beginPath();
			for (const [u, w] of [
				[11, 12],
				[27, 23],
				[54, 11],
			])
				c.rect(x + u, 15, w, 7);
			c.clip();
			if (!night) {
				for (let j = 0; j < 3; j++) {
					const u = x - 9 + ((t * (1.5 + j * 0.4) + j * 34 + x) % 100);
					const v = 17 + (j % 2) * 3;
					r(u, v, 20, 2, "#fff6d6c4");
					r(u + 5, v - 2, 10, 2, "#fffdddca");
					r(u + 8, v - 3, 5, 1, W);
				}
			} else {
				for (let j = 0; j < 7; j++) {
					const u = x + 13 + 7 * j,
						v = 16 + ((j * 3) % 5);
					r(u, v, 1, 1, Math.sin(t * 2 + j) > 0 ? W : "#ffeacf58");
				}
				const shift = (t * 28 + x) % 480;
				if (shift < 80) r(x + shift, 14 + shift / 12, 6, 1, W);
			}
			c.restore();
		}
		if (!map.tall) {
			// Second and minute hands use local wall time even in manual lighting.
			for (let j = 0; j < 12; j++)
				r(228 + Math.sin((j * Math.PI) / 6) * 8, 34 - Math.cos((j * Math.PI) / 6) * 8, 1, 1, B);
			const sec = date.getSeconds(),
				min = date.getMinutes() + sec / 60;
			for (const [angle, length, color] of [
				[((date.getHours() + min / 60) * Math.PI) / 6, 5, K],
				[(min * Math.PI) / 30, 7, B],
				[(sec * Math.PI) / 30, 8, "#da4937"],
			])
				for (let j = 0; j <= length; j += 0.5) r(228 + Math.sin(angle) * j, 34 - Math.cos(angle) * j, 1, 1, color);
			r(227, 33, 2, 2, "#bd503a");
		}
		for (const [x, y] of [
			[16, 137],
			[w - 16, h - 43],
			[sofa[0] + 59, sofa[1] - 12],
			[18, h - 41],
		]) {
			const a = Math.round(Math.sin(t * 1.4 + x) * 1.6);
			leaf(x + a, y, 1, 2);
			leaf(x - a - 3, y + 3, -1, 1);
		}
		for (let i = 0; i < 5; i++) {
			const [x, y] = point(i);
			if (i === 0) {
				for (let j = 0; j < 6; j++)
					r(
						x - 37,
						y - 59 + 3 * j,
						3 + Math.floor(4 + 4 * Math.sin(t * 0.8 + j * 3)),
						1,
						[W, colors[0], "#76d6a2"][j % 3],
					);
			}
			if (i === 3) {
				const fish = x - 32 + Math.sin(t * 1.6) * 4,
					v = y - 43 + Math.sin(t * 2) * 2;
				oval(fish, v, 2, 1, "#ffd27c");
				r(fish - 3 * Math.sign(Math.cos(t * 1.6)), v - 1, 1, 3, "#f88753");
				r(x - 26, y - 39 - ((t * 4) % 9), 1, 1, W);
			}
			if (i === 2) {
				const b = y - 46 + Math.sin(t * 2);
				oval(x - 30, b, 4, 4, "#7f4baf");
				r(x - 32, b - 2, 3, 2, "#e8c2ff");
				haze(x - 30, b, 11, "#ce81ff80");
			}
			if (!night && light.shade < 0.15) continue;
			c.save();
			c.globalCompositeOperation = "screen";
			c.globalAlpha = light.shade;
			haze(x - 32, y - 45, 25, "#ffb44860");
			c.restore();
		}
	}
	const prints = [];
	function trail() {
		if (reduced?.matches) return;
		while (prints.length && t - prints[0].born > 2.4) prints.shift();
		const prev = prints.at(-1);
		if (pet.walk && pet.stage === "roam" && (!prev || Math.hypot(prev.x - pet.x, prev.y - pet.y) > 13))
			prints.push({ x: pet.x, y: pet.y, born: t });
		for (const [j, q] of prints.entries()) {
			const x = q.x + (j % 2 ? 1 : -1),
				y = q.y + 2;
			const tone = t - q.born < 1.2 ? "#ffecad94" : "#ffecad52";
			r(x - 1, y, 3, 2, tone);
			for (const u of [-2, 0, 2]) r(x + u, y - 2, 1, 1, tone);
		}
	}
	const pet = { i: 5, x: 322, y: 99, path: [], dir: -1, pet: true, stage: "nap", until: 7, heart: -5, step: 0 };
	function jump(from, to, stage) {
		pet.from = from;
		pet.to = to;
		pet.stage = stage;
		pet.started = t;
		pet.dir = Math.sign(to[0] - from[0]);
	}
	const climbing = [
		[1612, 272],
		[1608, 233],
		[1586, 195],
		[1606, 157],
		[1586, 119],
		[1576, 81],
		[1524, 52],
	];
	// Detour only to a recently vacated seat. The normal tour resumes at its next waypoint.
	function warmChair(p) {
		const owner = people.find(
			(q) =>
				q.leftAt > t - 24 &&
				q.leftAt > 0 &&
				q.sit === 0 &&
				Math.hypot(q.x - map.seats[q.i][0], q.y - map.seats[q.i][1]) > 80 &&
				!q.returning &&
				!q.social,
		);
		if (!owner) return false;
		const [x, y] = map.seats[owner.i];
		if (people.some((q) => Math.hypot(x - q.x, y - q.y) < 40)) return false;
		p.perch = { x, y, deadline: t + 17, owner };
		send(p, [x, y], actors, t);
		return true;
	}
	function perchStep(p, dt) {
		const seat = p.perch,
			{ x, y, owner } = seat;
		const incoming = owner.returning || people.some((q) => Math.hypot(q.x - x, q.y - y) < 39);
		if (seat.start == null) {
			if (t > seat.deadline || incoming) {
				p.perch = null;
				p.path = [];
				p.retry = 0;
				p.until = t;
				return;
			}
			p.walk = !!advance(p, actors, dt, t);
			if (Math.hypot(x - p.x, y - p.y) < 1) {
				seat.start = t;
				p.walk = false;
				p.dir = 1;
			}
			return;
		}
		const age = t - seat.start;
		if (!seat.exit && (incoming || age > 10)) {
			seat.exit = t;
			seat.high = p.y;
			seat.left = p.x;
		}
		if (seat.exit) {
			const a = Math.min(1, (t - seat.exit) / 0.54);
			p.x = seat.left + (x - seat.left) * a;
			p.y = seat.high + (y - seat.high) * a - 11 * Math.sin(Math.PI * a);
			if (a === 1) {
				p.x = x;
				p.y = y;
				p.perch = null;
				p.until = t + 0.05;
			}
			return;
		}
		const a = Math.min(1, age / 0.62),
			b = Math.max(0, Math.min(1, (age - 4) / 0.65));
		p.x = x + 21 * b;
		p.y = y - 7 * a - 23 * b - 11 * Math.sin(Math.PI * a) - 13 * Math.sin(Math.PI * b);
		if (age > 1 && !seat.warm) {
			seat.warm = true;
			store.write("chair");
		}
		if (age > 6 && !seat.tapped) {
			seat.tapped = true;
			store.write("pencil");
		}
	}
	function catStep(dt) {
		const p = pet;
		if (p.perch) {
			perchStep(p, dt);
			return;
		}
		if (event?.cat === p) {
			if (p.stage === "nap") p.until = Math.min(p.until, t);
			if (p.stage === "roam") {
				if (!p.joining) {
					p.joining = true;
					send(p, event.story.cat, actors, t);
				}
				p.walk = !!advance(p, actors, dt, t);
				p.dir = -1;
				p.until = t + 0.2;
				return;
			}
		} else if (p.joining) {
			p.joining = false;
			p.step = Math.max(0, p.step - 1);
			p.until = t + 0.2;
		}
		if (t < p.pattedUntil && ["roam", "nap", "stretch"].includes(p.stage)) {
			p.walk = false;
			return;
		}
		if (t < p.heart + 0.8 && p.stage === "roam") return;
		if (p.stage === "nap" && people.some((q) => q.activity === "pet")) {
			p.until = t + 1;
			if (people.some((q) => q.m === "pet") && t - p.heart > 2.5) p.heart = t;
			return;
		}
		if (p.stage === "nap" && t > p.until) {
			p.stage = "stretch";
			p.until = t + 1.4;
		}
		if (
			p.stage === "stretch" &&
			t > p.until &&
			!people.some((q) => Math.hypot(q.x - landing[0], q.y - landing[1]) < 18)
		)
			jump(sofa, landing, "down");
		if (p.stage === "windowVisit") {
			if (night && t - p.started > 2.2 && t - p.started < 8 && !p.watched) {
				store.write("window");
				p.watched = true;
			}
			const elapsed = t - p.started,
				points = [
					[168, -64],
					[122, -94],
					[96, -131],
					[96, -131],
					[105, -98],
					[105, -98],
					[168, -64],
				],
				times = [0, 0.8, 1.7, 8, 8.9, 19, 20];
			if (elapsed >= 20) {
				p.x = 168;
				p.y = -64;
				p.stage = "roam";
				p.until = t + 2;
				return;
			}
			const k = times.findIndex((n) => n > elapsed) - 1,
				a = (elapsed - times[k]) / (times[k + 1] - times[k]);
			const [x, y] = points[k],
				[u, b] = points[k + 1];
			p.x = x + (u - x) * a;
			p.y = y + (b - y) * a - (x === u ? 0 : 17 * Math.sin(a * Math.PI));
			p.dir = k < 3 ? -1 : 1;
			return;
		}
		if (p.stage === "tower") {
			const v = (t - p.started) / 0.72,
				j = Math.min(5, Math.floor(v)),
				a = Math.min(1, v - j),
				[x, y] = climbing[j],
				[u, b] = climbing[j + 1];
			p.x = x + (u - x) * a;
			p.y = y + (b - y) * a - 16 * Math.sin(a * Math.PI);
			p.dir = u > x ? 1 : -1;
			if (v >= 6) {
				p.stage = "roam";
				p.until = t + 2;
				p.step++;
			}
			return;
		}
		if (p.stage === "down" || p.stage === "up") {
			const a = Math.min(1, (t - p.started) / 0.85);
			p.x = p.from[0] + (p.to[0] - p.from[0]) * a;
			p.y = p.from[1] + (p.to[1] - p.from[1]) * a - 22 * Math.sin(a * Math.PI);
			if (a === 1) {
				if (p.stage === "down") {
					p.stage = "roam";
					p.step = 0;
					p.tried = p.checked = false;
					p.until = t + 0.3;
				} else {
					p.stage = "nap";
					p.until = t + 14;
					p.dir = -1;
				}
			}
			return;
		}
		if (p.stage !== "roam") return;
		if (p.step === 4 && p.walk) {
			const u = p.x + p.dir * 16,
				v = p.y - 4 + Math.sin(t * 5) * 3;
			haze(u, v, 7, "#fff6598a");
			r(u, v, 2, 2, "#ffff9d");
		}
		if (p.path.length || p.retry) {
			p.walk = advance(p, actors, dt, t);
			if (p.walk && p.burst > t && !p.raced) {
				store.write("dash");
				p.raced = true;
			}
			if (!p.path.length && !p.retry) {
				p.walk = false;
				if (p.x === 168 && p.y === -64) {
					p.watched = false;
					p.stage = "windowVisit";
					p.started = t;
					return;
				}
				if (p.step === 4 && p.x === 316 && !night && !(forecast?.code >= 3) && !reduced?.matches)
					store.write("sun");
				p.until =
					t +
					(Math.hypot(p.x - 168, p.y + 64) < 2
						? 36
						: p.step === 2
							? 9
							: p.step === 4
								? 5
								: 1.2 + Math.sin(p.step) * 0.7);
			}
			return;
		}
		if (t < p.until) {
			if (p.groom > t && t > p.groom - 3 && !p.cleaned) {
				p.cleaned = true;
				store.write("groom");
			}
			return;
		}
		if (!reduced?.matches && p.step === 2 && !p.tried) {
			p.tried = true;
			p.groom = t + 4;
			p.cleaned = false;
			p.until = t + 4;
			return;
		}
		if (!reduced?.matches && p.step === 3 && !p.checked) {
			p.checked = true;
			if (warmChair(p)) return;
		}
		if (!reduced?.matches && [4, 7, 10].includes(p.step)) {
			p.burst = t + 2.65;
			p.raced = false;
		}
		if (p.step === tour.length) {
			jump(landing, sofa, "up");
			return;
		}
		if (tour[p.step][0] === 1524 && p.x === 1612 && p.y === 272) {
			if (people.some((q) => Math.hypot(q.x - 1524, q.y - 52) < 26)) return;
			p.stage = "tower";
			p.started = t;
			return;
		}
		send(p, tour[p.step++], actors, t);
	}
	function cat() {
		const p = pet,
			groom = p.groom > t && !p.joining && !p.walk,
			nap =
				!groom &&
				((p.perch?.start != null && !p.perch.exit && t - p.perch.start > 0.65 && t - p.perch.start < 4) ||
					(p.joining && event?.story?.kind === "sketch" && event.begin != null) ||
					(((p.stage === "windowVisit" && t - p.started >= 8.9 && t - p.started < 19) ||
						p.stage === "nap" ||
						(p.stage === "roam" &&
							!p.joining &&
							([2, 4].includes(p.step) || Math.hypot(p.x - 168, p.y + 64) < 2) &&
							!p.walk &&
							t < p.until)) &&
						t - p.heart > 2)),
			stretch = p.stage === "stretch";
		c.save();
		c.translate(Math.round(p.x), Math.round(p.y));
		c.scale(-p.dir, 1);
		shadow(0, 1, 13, 3);
		const k = nap ? 0 : Math.round(Math.sin((p.stride || 0) * 0.38) * 2),
			dy = stretch ? 2 : nap ? 1 : p.walk ? -2 - Math.abs(k) : -2;
		if (!nap) {
			for (let j = 0; j < 4; j++) {
				const x = -7 + j * 4 + (j % 2 ? k : -k);
				box(x, -4, 4, 6, K);
				r(x + 1, -3, 2, 4, L);
				r(x, -1, 4, 2, W);
			}
			for (let j = 0; j < 10; j++)
				r(7 + Math.sin(t * 2 + j * 0.23) * 2 + j * 0.4, -6 - j, 3, 3, j > 6 ? W : j % 3 ? "#e37a38" : "#ae522c");
		}
		const belly = dy + (p.walk ? Math.sin(p.stride * 0.25) : 0);
		oval(2, -5 + belly, 11, 7, K);
		oval(2, -5 + belly, 10, 6, "#e37430");
		oval(3, -6 + belly, 9, 5, "#ffad50");
		oval(1, -2 + belly, 7, 3, W);
		if (nap)
			for (let j = 0; j < 14; j++) {
				const a = j * 0.19;
				oval(3 + Math.cos(a) * 9, -5 + Math.sin(a) * 5, 2, 2, j > 10 ? W : j % 4 ? "#ed8635" : "#c8592a");
			}
		for (let j = 0; j < 3; j++) r(j * 3, dy - 9, 1, 3, "#b75030");
		c.translate(stretch ? -3 : 0, dy + (groom ? Math.sin(t * 7) * 2 : nap ? Math.round(Math.sin(t * 2)) : 0));
		for (const u of [-11, -3]) {
			r(u, -12, 4, 5, K);
			r(u + 1, -11, 2, 3, "#ff9d6d");
		}
		box(-13, -10, 16, 12, "#ff9d48");
		for (const u of [-9, -6, -3]) r(u, -9, 2, u === -6 ? 4 : 3, "#ad4827");
		oval(-5, -2, 4, 3, W);
		r(-11, -3, 12, 3, W);
		r(-6, -4, 2, 2, "#9d453e");
		for (const a of [-15, 0]) {
			r(a, -3, 5, 1, W);
			r(a, -1, 5, 1, W);
		}
		for (const u of [-10, -3]) {
			if (nap || stretch || groom || t % 4.3 < 0.13) r(u, -5, 3, 1, K);
			else {
				r(u, -7, 2, 4, K);
				r(u, -7, 1, 1, W);
			}
		}
		if (nap) {
			r(0, -2, 10, 3, L);
			r(-1, -2, 4, 3, W);
		}
		if (groom) {
			r(-7, -2, 3, 3, "#ff8894");
			oval(-9, 1 + Math.sin(t * 7) * 2, 3, 2, W);
		}
		if (p.perch?.start != null && !p.perch.exit && t - p.perch.start > 4.7) {
			const f = t - p.perch.start - 4.7,
				dx = Math.min(7, f * 6);
			r(-13 - dx, 1, 6, 3, L);
			r(-21 - dx, 3, 11, 2, "#f1c466");
			r(-22 - dx, 3, 2, 2, K);
		}
		c.restore();
		if (t - p.heart < 2) {
			const u = p.x - 4,
				v = p.y - 22 - (t - p.heart) * 7;
			["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"].forEach((row, j) => {
				for (let k = 0; k < 7; k++) if (row[k] === "1") r(u + k, v + j, 1, 1, "#fc5268");
			});
			r(u + 1, v + 1, 1, 1, W);
		}
	}
	const sprite = residents({ r, oval, box, drink });
	let wardrobeSeason = 0,
		wardrobeMinute = 600;
	function renderSprite(p) {
		if (p.handle || p.knocking) {
			const back = p.knocking || p.handle?.back;
			p = { ...p, face: back ? "away" : "near", dir: p.handle?.dir || 1, m: "idle", reaching: true };
		}
		sprite(c, p, reduced?.matches ? 1 : t, wardrobeSeason, wardrobeMinute);
	}
	function turned(p) {
		renderSprite(p);
		if (p.sit > 0) studioArt.back(p.i, p.x, p.y - 12 + (1 - p.sit) * 4);
	}
	function actor(i, x, y, m = "idle", dir = 1, stride = 0) {
		renderSprite({ ...people[i], i, x, y, m, dir, stride, face: "front", sit: 0 });
	}
	function spinSeat(p) {
		const { x, y, i } = p,
			{ dx, depth, lift } = p.spin;
		const back = () => {
			const half = Math.round(2 + 8 * Math.abs(depth)),
				u = Math.round(x - 11 * dx),
				v = Math.round(y - 19 - 6 * depth);
			studioArt.back(i, u, v, half);
		};
		if (depth > 0) back();
		const sx = x + Math.round(dx * 3),
			sy = y + Math.round(depth * 2) - lift - (i === 2 ? 0 : 2);
		if (depth > 0.65) actor(i, sx, sy, "idle");
		else
			turned({
				...p,
				x: sx,
				y: sy,
				face: depth < -0.65 ? "back" : "side",
				dir: dx < 0 ? -1 : 1,
				m: "idle",
				sit: 0,
				stride: 0,
			});
		if (depth <= 0) back();
		if (Math.abs(dx) > 0.45) {
			const d = Math.sign(dx);
			box(x + d * 10 - 3, y - 7 - lift, 7, 5, "#373147");
			r(x + d * 10 - 2, y - 5 - lift, 5, 1, colors[i]);
		}
	}
	function visual(p) {
		if (p.owner) {
			if (p.recline) return { x: p.x, y: p.y - 17 * p.recline };
			if (p.lounge === "balcony") return { x: p.x, y: p.y + 8 };
			if (p.lounge === "sofa") return { x: p.x + 14, y: p.y - 16 };
			if (p.lounge === "nook") return { x: p.x - 32, y: p.y - 10 };
			if (p.lounge === "swing") return { x: p.x + garden.sway(reduced?.matches ? 0 : t, true), y: p.y - 7 };
			if (p.lounge === "tea") return { x: p.x - 9, y: p.y + 9 };
		}
		if (p.trip?.arrived != null && p.trip.destination === "swing")
			return { x: p.x + garden.sway(reduced?.matches ? 0 : t, true), y: p.y - 7 };
		if (p.trip?.destination === "nook" && p.trip.arrived != null)
			return {
				x: p.x,
				y:
					p.y -
					18 * Math.min(1, (t - p.trip.arrived) * 3, Math.max(0, (p.trip.stay ?? 21) - t + p.trip.arrived) * 3),
			};
		const f = p.cushion ?? 0;
		return { x: p.x - 16 * f, y: p.y - 19 * f };
	}
	function drawPerson(p) {
		const { i, m } = p,
			{ x, y } = visual(p);
		if (
			p.trip?.arrived != null &&
			["swing", "cinema", "cinemaLeft", "cinemaRight", "terrace"].includes(p.trip.destination)
		) {
			if (p.trip.destination === "swing") actor(i, x, y, "rest");
			else turned({ ...p, face: "back", sit: 0, stride: 0 });
			return;
		}
		if (p.trip?.arrived != null && p.trip.destination === "teaHouse") {
			actor(i, x, y, "coffee");
			return;
		}
		if (p.knocking || p.handle) {
			renderSprite(p);
			if (p.knocking)
				for (let i = 0; i < 3; i++)
					r(x - 8 + i * 6, y - 49 - (reduced?.matches ? 0 : Math.sin(t * 10 + i) * 3), 3, 5, L);
			return;
		}
		if (m === "read" && p.trip) {
			haze(432, 211, 54, "#ffca5599");
			haze(x, y - 11, 30, "#ffd46660");
		}
		shadow(x, y, 11, 3);
		if (map.lift.rider === p) {
			actor(i, x, y, "idle");
			return;
		}
		if (p.social && event?.story === encounters[0] && event.begin != null) {
			actor(i, x, y, "pet");
			const h = y - 6 + Math.sin(t * 4) * 2;
			r(x + 6, h, 12, 4, W);
			oval(x + 19, h + 1, 3, 2, L);
			return;
		}
		if (p.social && event?.story?.kind === "duo" && event.begin != null) {
			tile(x - 10, y - 7, 21, 10, K, "#884735", L);
			actor(i, x, y, "rest");
			return;
		}
		if (p.social && event?.supper && !p.path.length && !p.retry && m !== "walk") {
			const back = y > 250;
			const lift =
				event.begin == null || reduced?.matches ? 0 : Math.max(0, Math.sin((t - event.begin) * 2.1 + i * 2)) * 5;
			if (back) {
				turned({ ...p, face: "back", sit: 0, stride: 0, y: y - 2 });
				tile(x - 10, y - 11, 21, 12, K, "#4d617a", "#b7cbd4");
				r(x - 7, y - 7, 15, 2, "#374057");
			} else {
				actor(i, x, y + 3, "idle");
				oval(x, y - 1, 10, 4, K);
				oval(x, y - 2, 9, 3, W);
				oval(x, y - 3, 7, 2, event.tea ? "#f59694" : "#e18c43");
			}
			if (event.begin != null && t - event.begin >= 11) return;
			const u = x + (back ? 11 : -10);
			r(u, y - 13 - lift, 2, 8, "#ffdb90");
			oval(u, y - 14 - lift, 3, 2, L);
			r(u - 2, y - 9 - lift, 5, 4, colors[i]);
			return;
		}
		if (p.trip?.arrived != null && p.trip.destination === "range") {
			actor(i, x, y, "idle");
			const u = x - 11,
				v = y - 14;
			tile(u - 9, v, 18, 8, K, "#b16d41", W);
			for (let j = 0; j < 10; j++) r(u + 5 - j, v - 9 + j + Math.sin(t * 4) * 2, 2, 2, L);
			return;
		}
		if (m === "tucked") {
			const f = Math.min(1, (t - p.trip.arrived) * 2.2);
			actor(i, x, y - 21 * f, "sleep");
			attic.quilt(x, y, i, Math.round(2 * f + Math.sin(t * 1.8 + i)));
			return;
		}
		if (m === "talk") {
			turned({ ...p, face: "side", sit: 0, stride: 0 });
			const u = x + p.dir * 10;
			box(u - 3, y - 13 + Math.sin(t * 5 + i) * 2, 6, 5, "#ffd19d");
		} else if (m === "listen") {
			turned({ ...p, face: "side", stride: 0 });
		} else if (p.spin) spinSeat(p);
		else if (p.cushion > 0) {
			actor(i, x, y, m === "pet" ? "pet" : "rest", -1);
			if (m === "pet") {
				const reach = Math.round(2 * Math.sin(t * 5));
				box(x - 17, y - 10 + reach, 10, 5, colors[i]);
				box(x - 19, y - 9 + reach, 5, 4, "#ffd49f");
			} else {
				for (const d of [-1, 1]) box(x + d * 5 - 3, y - 4, 6, 5, "#342b43");
			}
		} else if (m === "river") {
			turned({ ...p, y: p.balcony && p.stay ? p.y + 8 : p.y, face: "back", sit: 0, stride: 0 });
		} else if (m === "sleep") {
			c.save();
			c.translate(x, y - 7);
			c.scale(1, 0.78);
			actor(i, 0, 0, "sleep");
			c.restore();
			tile(x - 11, y - 13, 22, 8, K, "#386171", "#84bdae");
			r(x - 4, y - 10, 8, 2, colors[i]);
		} else if (p.sit > 0 || (m === "walk" && p.face !== "front")) turned(p);
		else actor(i, x, y, m, p.dir, p.stride);
		if (i === 2)
			for (let k = 0; k < 3; k++) {
				const u = x + Math.sin(t * 1.9 + k * 2) * 18,
					v = y - 12 - ((k * 8 + t * 5) % 26);
				r(u - 1, v, 3, 1, "#ffd873");
				r(u, v - 1, 1, 3, "#fff3af");
			}
		if (i === 3)
			for (let k = 0; k < 3; k++) {
				const a = (t * 1.3 + k * 0.32) % 3;
				if (a < 1) {
					r(x + Math.round((k - 1) * 9 * a), y - 33 - Math.sin(a * Math.PI) * 9, 2, 2, "#bcffff");
				}
			}
		if (!p.spin && m === "think" && p.sit > 0) {
			box(x + 8, y - 39, 17, 11, W);
			for (let k = 0; k < 3; k++) if ((t * 3) % 4 > k) r(x + 11 + k * 4, y - 35, 2, 2, K);
		}

		if (m === "read" || (i === 4 && m === "idle" && t % 12 < 7)) {
			box(x - 9, y - 11, 18, 9, "#b95136");
			r(x - 7, y - 10, 14, 6, W);
			r(x, y - 10, 1, 6, B);
			for (let j = 0; j < 2; j++) {
				r(x - 6, y - 9 + j * 2, 5, 1, "#d8996c");
				r(x + 2, y - 9 + j * 2, 4, 1, "#d8996c");
			}
			if (!reduced?.matches && t % 4 < 0.6) {
				const a = (t % 4) / 0.6;
				r(x + 6 - 12 * a, y - 10 - Math.sin(a * 3.14) * 3, 2, 7, "#fff5ce");
			}
		}
	}
	const off = document.createElement("canvas"),
		rails = document.createElement("canvas");

	let light,
		lastLight,
		people = [],
		notice;
	function say(msg) {
		$("#toast").textContent = msg;
		clearTimeout(notice);
		notice = setTimeout(() => {
			$("#toast").textContent = "";
		}, 2600);
	}
	function icon(el, i) {
		const p = people[i];
		const seconds = reduced?.matches ? 1 : t;
		portrait(el, p, seconds, wardrobeSeason, wardrobeMinute);
		$("#outfit").textContent = `${attire(p, wardrobeSeason, wardrobeMinute)} · ${mood(p, seconds)}`;
	}
	names.forEach((n, i) => {
		// Canvas fallback controls give keyboard and screen-reader users the same profiles.
		const profileButton = document.createElement("button");
		profileButton.textContent = n;
		profileButton.onclick = () => openPerson(i);
		room.append(profileButton);
		const [x, y] = point(i);
		people.push({ x, y, i, breakAt: 4 + i * 4, profileButton, m: "idle", path: [], dir: 1, face: "front", sit: 0 });
	});
	const actors = [...people, pet];
	function route(p, dest) {
		send(p, dest, actors, t);
	}
	let forecast = null,
		raf;
	const leftLamp = (i) => i === 2 || i === 4;
	const social = socialClock(),
		trips = upstairs(route);
	let event = null;
	function callDinner() {
		// Long, automatic stays can give way to a family invitation. Never steal a paired trip.
		if (event?.supper) return;
		for (const p of people)
			if (p.trip?.period && !trips.watch?.group.includes(p) && p.y >= 100 && !p.yielding && p !== map.lift.rider) {
				p.trip = null;
				p.out = false;
				p.breakAt = t + 8;
			}
		social.ring(t);
	}
	function conversation(event) {
		if (event?.begin == null) return;
		const age = t - event.begin,
			turn = Math.floor(age / 1.65),
			p = event.team[turn % event.team.length];
		const x = Math.round(p.x),
			y = Math.round(p.y - 50 + Math.sin(age * 5));
		box(x - 13, y - 3, 27, 14, "#fff4d8", "#392a39");
		r(x - 2, y + 10, 5, 2, K);
		r(x - 1, y + 10, 3, 2, W);
		r(x, y + 12, 1, 1, K);
		if (turn % 3 === 0) {
			for (let j = 0; j < 3; j++) r(x - 7 + j * 6, y + 3 + Math.sin(age * 8 + j) * 2, 3, 3, K);
		} else if (turn % 3 === 1) {
			for (let k = 0; k < 4; k++) r(x - 6 + k, y + 3 + k, 2, 2, "#197561");
			for (let k = 0; k < 7; k++) r(x - 3 + k, y + 6 - k, 2, 2, "#197561");
		} else {
			oval(x, y + 2, 4, 4, "#e28d30");
			oval(x, y + 2, 3, 3, "#ffdb4a");
			r(x - 2, y + 6, 5, 2, K);
		}
	}

	function liveAtHome(p, dt) {
		const i = p.i;
		trips.tick(p, t);
		if (p.trip?.destination === "landingVisit" && p.trip.arrived != null) {
			if (!p.trip.called) {
				p.trip.called = true;
				say(`笃笃。${names[p.i]}：我在门外，待会儿一起去河边吗？`);
			}
			p.knocking = t - p.trip.arrived < 1.35;
		} else p.knocking = false;
		const tripStep = patch.transport(p, t, route);
		if (tripStep === "retry") say("路上有点挤，点花畦重新采摘。");
		if (tripStep === "delivered") {
			if (lens.following && guide === p) lens.go(1120 / w, 510 / worldHeight, 2.55);
			say("草莓送到了！点篮子旁的烤箱做果挞。");
		}

		if (p.returning && !p.path.length && !p.retry) {
			p.returning = false;
			p.breakAt = Math.max(t + 4, p.breakAt);
		}
		if (p.balcony) {
			if (!p.path.length && !p.retry && !p.stay) p.stay = t + 16;
			if (t > (p.stay || p.deadline)) {
				p.balcony = null;
				p.out = false;
				p.returning = true;
				p.atDesk = false;
				p.breakAt = t + 35;
				route(p, point(i));
			}
		}
		if (!p.trip && !p.balcony && !p.social && !p.returning && !reduced?.matches && t >= p.breakAt) {
			// Dwell time begins only once the walk has finished. Abandon blocked outings.
			if (p.activity && t > p.arriveBy && !p.pauseUntil) {
				p.activity = null;
				p.atDesk = false;
			}
			if (!p.activity || (p.pauseUntil && t >= p.pauseUntil)) {
				const { kind, goal } = leisure(p, people, pet);
				p.activity = kind;
				p.pauseUntil = 0;
				p.arriveBy = t + 48;
				route(p, goal);
			}
			if (!p.path.length && !p.retry && !p.pauseUntil)
				p.pauseUntil =
					t +
					(p.activity === "stroll" ? 1.5 : period.name === "夜读" ? 46 + i * 10 : 5 + i * 0.6 + Math.random() * 4);
		}
		const [sx, sy] = point(i);
		const seat =
			!p.out && !p.path.length && Math.hypot(p.x - sx, p.y - sy) < 1 && (!p.activity || p.activity === "spin");
		if (!seat && p.sit >= 0.99) p.leftAt = t;
		p.sit = Math.max(0, Math.min(1, p.sit + dt * (seat ? 3.6 : -3.6)));
		const lounge = p.pauseUntil && ["sofa", "pet"].includes(p.activity);
		p.cushion = Math.max(0, Math.min(1, (p.cushion ?? 0) + dt * (lounge ? 3 : -3)));
		if (p.cushion === 0 && p.sit === 0 && advance(p, actors, dt, t)) p.m = "walk";
		else if (p.lingerUntil > t) p.m = "listen";
		else if (p.path.length || p.retry) p.m = "idle";
		else if (p.trip) p.m = p.trip.destination === "nook" ? "read" : p.trip.destination === "bed" ? "tucked" : "river";
		else if (p.balcony) p.m = "river";
		else if (p.social) {
			const other = event.cat ?? event.team.find((q) => q !== p);
			p.dir = Math.sign((other?.x ?? p.x + 1) - p.x) || 1;
			p.m = event.begin == null ? "wait" : "talk";
		} else {
			p.dir = 1;
			p.m = { library: "read", arcade: "think", garden: "coffee", spin: "idle" }[p.activity] ?? p.activity ?? "idle";
		}
	}
	const stories = [
		"在栖岸，叫我小屿就好。今天我终于从沙发底下找齐了小机器人的轮子。年糕在旁边装睡。",
		"我想仍叫格罗克，因为这个名字像唱针落上黑胶时那一声轻轻的咔嗒，阁楼床边就放一枚旧唱针。",
		"今天的晚霞还差一种紫色，明天再去阳台看看。",
		"鱼缸里那条最小的鱼，每次都第一个来吃饭。",
		"壁炉前的书里夹了一片叶子。下次读到这里，就知道春天来过了。",
	];
	let chosen = 1,
		stamp = "",
		panelKey = "";
	const panel = document.createElement("canvas");
	panel.width = 432;
	panel.height = 180;
	const tabs = [...wall.querySelectorAll("#pages button")];
	tabs.forEach((btn, i) => {
		btn.onclick = () => {
			chosen = i + 1;
			stamp = "";
			paintWall();
		};
	});
	function paintWall() {
		const seconds = reduced?.matches ? 0 : t,
			mode = pageAt(seconds, forecast),
			id = `${mode}:${forecast?.at}:${message(seconds)}`;
		if (id !== panelKey) {
			poster(panel.getContext("2d"), mode, seconds, forecast, 3);
			panelKey = id;
		}

		if (!wall.open) return;
		if (!forecast) chosen = 1;
		const key = `${chosen}:${id}`;
		if (key === stamp) return;
		stamp = key;
		const canvas = wall.querySelector("canvas");
		canvas.setAttribute(
			"aria-label",
			chosen === 1 ? message(seconds) : `${forecast.degrees}°C · ${condition(forecast.code)}`,
		);
		poster(canvas.getContext("2d"), chosen, seconds, forecast, 6);
		$("#wallTitle").textContent = chosen === 1 ? "给家里的话" : "Beijing";
		tabs[1].disabled = !forecast;
		tabs.forEach((btn, i) => {
			btn.setAttribute("aria-pressed", String(i + 1 === chosen));
		});
		$("#note").hidden = chosen !== 2;
		$("#note").textContent = "Beijing time · Weather by Open-Meteo · 15 min";
	}
	function zoom() {
		chosen = pageAt(reduced?.matches ? 0 : t, forecast);
		stamp = "";
		wall.showModal();
		paintWall();
	}
	wall.querySelector("button").onclick = () => wall.close();
	wall.onclick = (e) => {
		if (e.target === wall) wall.close();
	};
	$("#person .line button").onclick = () => D.close();

	function openPerson(i) {
		sel = i;
		$("#who").textContent = names[i];
		$("#who").style.color = colors[i];
		$("#role").textContent = roles[i];
		icon(D.querySelector("canvas"), i);

		$("#summary").textContent = stories[i];
		D.showModal();
	}
	D.onclick = (e) => {
		if (e.target === D && !D.matches(":hover")) D.close();
	};
	let lighting = 0;
	$("#clock").onclick = () => {
		lighting = (lighting + 1) % 5;
		say(["自动光照 · 本地时间", "日间光照", "夜间光照", "清晨光照", "黄昏光照"][lighting]);
		hud = -1;
	};
	let guide = null;
	$("#follow").onclick = () => {
		D.close();
		guide = people[sel];
		if (reduced?.matches) lens.go(guide.x / w, (guide.y + map.rise + 80) / (h + map.rise + 96), 1.6);
		else lens.follow();
	};
	function inviteReader() {
		if (reduced?.matches) {
			readBook();
			return;
		}
		const current = people.find((p) => p.trip?.destination === "nook");
		const reader = current ?? trips.invite(people, t, "nook");
		if (!reader) {
			say("大家暂时没空，先挑本书吧。");
			return;
		}
		say(`${names[reader.i]}${reader.trip.arrived != null ? " 正在灯下看书。" : " 正往阅读角走。"}`);
		if (!current) {
			guide = reader;
			lens.follow();
		}
	}
	const store = keepsakes(),
		readBook = bookcase($, inviteReader, store.note);
	let preferred = -1,
		period = null,
		curtain = 0;
	// Trees are depth-sorted with the residents. Fade just the canopy in front of a passerby.
	const grove = trees.map(([x, y, k]) => ({ x, y, k, image: document.createElement("canvas") }));
	const garden = grounds({ r, oval, tile, rug, pot, haze, shadow }),
		inside = interiors({ r, oval, tile, haze, pot, rug });
	const suite = haven({ r, oval, tile, shadow, haze, rug }),
		seasons = seasonalArt({ r, oval, haze }),
		sliceOfLife = vignette({ r, oval, tile }),
		illustrate = storyArt({ r, oval, tile, haze });
	function bedroom() {
		lens.go(128 / w, 172 / (h + map.rise + 96), 3);
		say("河景房 · 点木门开关，点床睡觉，点床头柜换布置。");
	}
	const showJournal = journal($, store, {
		room: bedroom,
		stories: encounters.map((v) => v.title),
		current: () => preferred,
		season(i) {
			preferred = i;
			lastLight = null;
			lens.go(680 / w, 640 / worldHeight, 1.2);
			say(
				i === -1 ? "跟随本地月份" : ["春日 · 窗外樱花", "夏夜 · 花房流萤", "深秋 · 阳台落叶", "冬日 · 屋顶初雪"][i],
			);
		},
		meet(i) {
			if (reduced?.matches) {
				say("减少动态效果已开启，伙伴们在休息。");
				return;
			}
			if (encounters[i].kind === "rain" && collected === 7) {
				say("衣服刚收好，等下次晾出来再来吧。");
				return;
			}
			const group = social.meet(i, t, people, pet, route);
			if (!group) {
				say("伙伴们正忙，稍后再邀吧。");
				return;
			}
			event = group;
			if (group.story.kind === "rain") {
				lens.go(1120 / w, 674 / worldHeight, 1.14);
				say("相约 · 一起收衣关窗");
				return;
			}
			const [x, y] = group.places[0];
			lens.go(x / w, (y + map.rise + 56) / (h + map.rise + 96), 2.6);
			say(`相约 · ${group.story.title}`);
		},
	});
	const atlas = $("#atlas"),
		chart = atlas.querySelector("canvas");
	function openAtlas() {
		if (atlas.open) return;
		const ctx = chart.getContext("2d");
		ctx.drawImage(vista, 0, 96 - vista.height);
		ctx.drawImage(room, 0, 96);
		const [a, b, u, v] = lens.bounds;
		if (Number.isFinite(a)) {
			ctx.strokeStyle = "#fff3bc";
			ctx.lineWidth = 4;
			ctx.strokeRect(a * w + 2, b * (h + map.rise + 96) + 2, u * w - 4, v * (h + map.rise + 96) - 4);
		}
		atlas.showModal();
	}
	const stops = [
		[202, 403, 1.7],
		[328, 288, 2],
		[1125, 507, 2.55],
		[756, 520, 2.25],
		[475, 529, 2.65],
		[690, 183, 1.85],
		[257, 164, 2.45],
	];
	$("#atlasClose").onclick = () => atlas.close();
	$("#albumLink").onclick = () => {
		atlas.close();
		photos.open();
	};
	atlas.querySelectorAll("nav button").forEach((button, i) => {
		button.onclick = () => {
			if (i === 7) {
				atlas.close();
				foldBoat();
				return;
			}
			if (i === 8 || i === 9) {
				atlas.close();
				if (i === 8) bedroom();
				else showJournal();
				return;
			}
			const [x, y, z] =
				i < 7
					? stops[i]
					: [
							[1410, 528, 2.25],
							[1408, 440, 2.55],
							[1410, 214, 2.35],
							[704, 760, 1.55],
							[286, 855, 2.25],
							[1400, 696, 2.45],
							[1080, 850, 2.35],
						][i - 10];
			if (i >= 10)
				say(
					[
						"点大门邀人出门，猫架在门外。",
						"点浴缸邀人洗漱，点滚筒开关洗衣机。",
						"点沙发坐下看电影，点银幕开关放映。",
						"点秋千坐下，点树下小路散步。",
						"点木栈道，邀伙伴去吹风。",
						"从游廊拐进来，点茶桌坐下喝茶。",
						"点院门邀人散步。",
					][i - 10],
				);
			if (i === 3 && patch.stage === "empty") say("锦鲤池左边有一块草莓畦，点一下播种。");
			atlas.close();
			lens.go(x / w, y / (h + map.rise + 96), z);
		};
	});
	chart.onclick = (e) => {
		const b = chart.getBoundingClientRect();
		atlas.close();
		lens.go((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
	};
	$(".scene").addEventListener("keydown", (e) => {
		if (e.key.toLowerCase() === "p" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat) {
			e.preventDefault();
			photos.open(true);
		}
		if (e.key.toLowerCase() === "m" && !e.metaKey && !e.ctrlKey && !e.altKey) {
			e.preventDefault();
			openAtlas();
		}
	});
	const letter = $("#letter");
	function readLetter() {
		const card = letter.querySelector("canvas");
		card.getContext("2d").drawImage(vista, 148, vista.height - 96, 360, 96, 0, 0, 360, 96);
		const lines = [
			"早呀。桌子给你收拾好了，坐下前记得先摸摸年糕。",
			"你回来啦。阳台的风刚好，想喝什么，等你来选。今天就算什么也不做，也可以在这儿坐很久。",
			"晚霞刚落到桥上。我们给你留了长椅上靠河的那个位置，去看看吧。",
			"夜深了。给你留的那盏小灯还亮着。年糕把尾巴搭在信封上，算是也签了名。",
		];
		const m = [minute, 600, 1380, 390, 1060][lighting];
		letter.querySelector("p").textContent = lines[m < 300 || m >= 1200 ? 3 : m < 660 ? 0 : m < 990 ? 1 : 2];
		letter.showModal();
	}
	letter.querySelector("button").onclick = () => letter.close();
	function hit(e) {
		const b = room.getBoundingClientRect(),
			x = ((e.clientX - b.left) * w) / b.width,
			y = ((e.clientY - b.top) * (h + map.rise)) / b.height - map.rise;
		const action = furniture(x, y);
		if (action && visit.player) {
			if (action === "sofa" && Math.hypot(pet.x - x, pet.y - 6 - y) < 14) return [0, "cat"];
			return [0, action];
		}
		if (x >= 138 && x <= 186 && y >= -70 && y <= -43) return [0, "mydoor"];
		if (x >= 162 && x <= 196 && y >= -183 && y <= -73) return [0, "memories"];
		if (x >= 139 && x <= 161 && y >= -135 && y <= -79) return [0, "myroom"];
		for (const [j, [u, v]] of map.beds.entries()) {
			if (y >= v - 61 && y <= v + 1 && Math.abs(x - u) < 21) return [0, `bed${j}`];
			if (y >= v - 63 && y < v - 12 && Math.abs(x - u - 32) < 11) return [0, `token${j}`];
		}
		if (x > 260 && x < 330 && y >= -165 && y <= -100) return [0, "scope"];
		if (Math.hypot((x - 257) / 55, (y + 91) / 38) < 1 && y < -68) return [0, "stars"];

		if (x >= 259 && x <= 306 && y >= 19 && y <= 58) return [0, "paper"];
		if (x >= 166 && x <= 215 && y >= 16 && y <= 50) return [0, "sign"];
		if (x >= 46 && x <= 164 && y >= 8 && y <= 60) return [0, "notes"];
		if (Math.hypot(pet.x - x, pet.y - 6 - y) < 14) return [0, "cat"];
		if (Math.hypot(x - 168, y + 64) < 16) return [0, "den"];
		if (Math.hypot(x - map.den[0], y - map.den[1] + 7) < 17) return [0, "den"];
		if (x >= 650 && x <= 748 && y >= 214 && y <= 294) return [0, "garden"];
		if (Math.hypot((x - 820) / 38, (y - 268) / 21) < 1) return [0, "pond"];
		if (x > 778 && x < 861 && y > 43 && y < 109) return [0, "game"];

		if (Math.abs(x - map.bar[0]) < 46 && y < map.bar[1] + 3 && y > map.bar[1] - 34) return [0, "cafe"];
		for (const [j, [u, v]] of map.desks.entries()) {
			const dx = u + (j === 5 ? 24 : j === 1 ? 32 : leftLamp(j) ? -17 : 30);
			if (
				Math.abs(x - dx) < 7 &&
				y >= v - (j === 1 || j === 4 || j === 5 ? 41 : j === 2 ? 52 : 45) &&
				y <= v - (j === 0 || j === 1 || j === 3 ? 24 : 31)
			)
				return [0, `drink${j}`];
		}
		if (Math.abs(x - point(1)[0] - 8) < 17 && Math.abs(y - point(1)[1] + 47) < 13) return [0, "vinyl"];
		if (Math.abs(x - point(3)[0] + 31) < 12 && Math.abs(y - point(3)[1] + 43) < 12) return [0, "tank"];
		if (x >= point(4)[0] + 6 && x <= point(4)[0] + 40 && y >= point(4)[1] - 66 && y <= point(4)[1] - 31)
			return [0, "type"];
		if (Math.abs(x - 106) < 12 && Math.abs(y - 99) < 13) return [0, "robot"];
		if (patch.stage === "basket" && Math.hypot(x - 1066, y - 237) < 16) return [0, "oven"];
		if (x >= 1032 && x <= 1074 && y >= 204 && y < 224) return [0, "pot"];
		if (x >= 1032 && x < 1076 && y >= 224 && y <= 246) return [0, "oven"];
		if (Math.abs(x - map.guest[0]) < 14 && y >= 268 && y <= 292) return [0, "guest"];
		if (event?.supper) {
			const diner = event.team.find((p) => Math.hypot(x - p.x, y - p.y + 16) < 14);
			if (diner) return [0, diner.i];
		}
		if (Math.hypot((x - 1160) / 58, (y - 246) / 23) < 1) return [0, "table"];
		if (x >= 352 && x <= 390 && y >= 80 && y <= 115) return [0, "art"];
		const closest = people
			.map((p) => [Math.hypot(visual(p).x - x, (visual(p).y - 11 - y) * 0.78), p.i])
			.sort((a, b) => a[0] - b[0])[0];
		if (x >= 427 && x < 544 && y >= 205 && y < 226) return [0, `book${Math.floor((x - 427) / 39)}`];
		if (x >= 460 && x <= 526 && y >= 268 && y <= 291) return [0, "pages"];
		if (closest[0] >= 18 && x >= 410 && x < 530 && y >= 226 && y < 269) return [0, "reading"];
		if (closest[0] >= 18 && y > 318) {
			if (x >= 1576 || (x >= 1240 && y >= 527)) return [0, "eastWalk"];
			if (x >= 1240 && x < 1576 && y < 527) return [0, "teaHouse"];
			if (y < 404) return [0, "veranda"];
			if (x < 400 && y >= 504) return [0, "dock"];
			if (x > 1010 && x < 1150 && y > 546) return [0, "gate"];
			if (Math.abs(x - 664) < 70 && y <= 532) return [0, "swing"];
			return [0, "orchard"];
		}
		if (closest[0] >= 18 && x >= 1248) {
			if (x >= 1576) {
				if (x < 1630 && y > 58 && y < 250) return [0, "tower"];
				return [0, "eastWalk"];
			}
			if (y < 78) return [0, x > 1450 ? "terrace" : y < -48 ? "projector" : "cinema"];
			if (y < 208) return [0, x < 1420 ? "bath" : y < 180 ? "washer" : "laundry"];
			return [0, x > 1550 ? "eastWalk" : "porch"];
		}
		if (closest[0] >= 18 && x > 210 && x < 350 && y < -153 && y >= -182) return [0, "skylight"];
		if (x >= 565 && x < 996 && y >= 177 && y <= 194) return [0, "glass"];
		if (closest[0] >= 23 && x >= 1008 && x < 1248 && y >= -90 && y <= 196) return [0, "stairs"];
		if (closest[0] >= 23 && x >= 246 && x <= 408 && y >= 0 && y <= 68) return [0, "deck"];
		const [dx, dy] = point(5);

		if (Math.abs(x - dx - 24) < 15 && Math.abs(y - dy + 51) < 12) return [0, "camera"];
		if (Math.abs(x - dx) < 17 && y >= dy - 48 && y <= dy - 28) return [0, "letter"];
		if (visit.player && Math.abs(x - dx) < 42 && y >= dy - 54 && y < dy - 6) return [0, "desk"];
		return closest;
	}
	room.onmousemove = (e) => {
		room.style.cursor = hit(e)[0] < 23 ? "pointer" : "default";
	};
	room.onclick = (e) => {
		const rect = room.getBoundingClientRect();
		const [d, i] = hit(e);
		if (i === "mydoor") {
			say(map.doors.toggle());
			return;
		}
		const x = ((e.clientX - rect.x) * w) / rect.width,
			y = ((e.clientY - rect.y) * (h + map.rise)) / rect.height - map.rise;
		// Room-scale hit zones are useful for sightseeing, but should not swallow a walk on bare boards.
		const ground =
			!furniture(x, y) &&
			floor(x, y, map) &&
			(i === "stairs" ||
				i === "deck" ||
				i === "reading" ||
				(Object.hasOwn(outings, i) && Math.hypot(x - outings[i][0], y - outings[i][1]) > 22));
		if (
			!(i === "guest" && patch.stage === "party" && visit.seated) &&
			visit.click(x, y, ground || d >= 23 ? null : i)
		)
			return;
		if (i === "glass" || i === "skylight") {
			say(inside.action(i));
			return;
		}
		if (i === "tower") {
			if (!reduced?.matches && pet.stage === "roam" && !pet.joining && !pet.perch && pet.x < 1450 && pet.y > 0) {
				pet.step = tour.findIndex(([x]) => x === 1612) + 1;
				send(pet, [1612, 272], actors, t);
			}
			guide = pet;
			if (!reduced?.matches) lens.follow();
			else lens.go(pet.x / w, (pet.y + 272) / worldHeight, 2);
			say("去找年糕 · 它会沿着跳台登上露台。");
			return;
		}
		if (i === "washer") {
			say(garden.toggle() ? "滚筒转起来了。" : "洗衣机停下了。");
			return;
		}
		if (i === "projector") {
			say(garden.project() ? "露台放映 · 河上的帆" : "放映结束。");
			return;
		}
		if (typeof i === "string" && Object.hasOwn(outings, i)) {
			const label = {
				terrace: "露台",
				cinema: "影院",
				bath: "洗漱台",
				laundry: "洗衣间",
				porch: "玄关",
				swing: "秋千",
				dock: "栈道",
				orchard: "庭院",
				teaHouse: "风铃茶亭",
				gate: "院门",
				eastWalk: "东侧石径",
				veranda: "木廊",
			}[i];
			if (reduced?.matches) {
				say(`${label} · 减少动态效果已开启。`);
				return;
			}
			const nextSeat =
				i === "cinema"
					? ["cinema", "cinemaLeft", "cinemaRight"].find(
							(seat) => seat !== map.reservedSeat && !people.some((p) => p.trip?.destination === seat),
						)
					: i;
			const traveller = nextSeat
				? (people.find((p) => p.trip?.destination === nextSeat) ?? trips.invite(people, t, nextSeat))
				: null;
			if (!traveller) {
				say("大家正忙，稍后再邀吧。");
				return;
			}
			if (i === "cinema") {
				garden.play();
				traveller.trip.stay = 65;
			}
			guide = traveller;
			lens.follow();
			say(`${names[traveller.i]} · 一起去${label}。`);
			return;
		}
		if (i === "memories" || i === "myroom") {
			showJournal(i === "myroom" ? 1 : 0);
			return;
		}
		if (typeof i === "string" && i.startsWith("drink")) {
			const j = Number(i.at(-1));
			say(j === 5 ? "杯子是空的，等你回来。" : `${names[j]} · ${drinks[j]}`);
			return;
		}
		if (typeof i === "string" && i.startsWith("token")) {
			openPerson(Number(i.slice(-1)));
			return;
		}
		if (typeof i === "string" && i.startsWith("bed")) {
			const q = people[Number(i.slice(-1))];
			if (q.m === "tucked") {
				say(`${names[q.i]} 睡着了，轻一点。`);
				return;
			}
			if (q.trip || reduced?.matches || !trips.depart(q, t)) {
				openPerson(q.i);
				return;
			}
			say(`${names[q.i]} 正往阁楼走。`);
			return;
		}
		if (i === "scope") {
			if (reduced?.matches) {
				lens.go(257 / w, 115 / worldHeight, 2.1);
				say(`栖岸星图 · ${attic.project(t)}`);
				return;
			}
			const pair = trips.stargaze(people, t);
			if (!pair) {
				say("还要等两位伙伴有空，先点星盘换幅图吧。");
				return;
			}
			const [a, b] = pair.group;
			if (pair.start !== null) lens.go(257 / w, 115 / worldHeight, 2.1);
			else {
				guide = a;
				lens.follow();
			}
			say(`${names[a.i]}和${names[b.i]} · 屋顶见`);
			return;
		}
		if (i === "stars") {
			say(`栖岸星图 · ${attic.project(t)}`);
			return;
		}
		if (i === "reading") {
			inviteReader();
			return;
		}
		if (i === "pages") {
			readBook();
			return;
		}
		if (typeof i === "string" && i.startsWith("book")) {
			readBook(Number(i.at(-1)));
			return;
		}
		if (["vinyl", "tank", "type"].includes(i)) {
			say(studioArt.touch(i, t));

			return;
		}
		if (i === "robot") {
			robotAt = t;
			return;
		}
		if (i === "guest" && patch.stage === "party") {
			if (patch.taste(t)) {
				say("这一块是你的。明信片已收进相册，花房可以再种啦。");
			} else say("正在切果挞，稍等一下。");
			return;
		}
		if (i === "guest") {
			if (visit.seated) {
				if (!reduced?.matches) callDinner();
				say("坐好了，等伙伴们一起吃饭。");
				return;
			}
			say("红心椅是你的。点左下角「回家」就能回来。");
			return;
		}
		if ((i === "oven" || i === "pot") && ["waiting", "party"].includes(patch.stage)) {
			say(patch.stage === "party" ? "点红心椅，尝尝你的那一块。" : "果挞等大家坐好再切。");
			return;
		}
		if (i === "pot" && ["tart", "baking"].includes(patch.stage)) {
			say("今天的甜点是草莓果挞。");
			return;
		}
		if (i === "pot") {
			say(`今天吃${kitchen.change(t)}。`);
			return;
		}
		if (i === "oven") {
			if (patch.stage === "collecting" || patch.stage === "carrying") {
				say("草莓还在路上，等篮子送到再烤吧。");
				return;
			}
			if (patch.stage === "tart" || patch.stage === "baking") {
				say(patch.stage === "tart" ? "果挞已经摆上桌了。" : "再等一下，挞皮正在变金黄。");
				return;
			}
			if (patch.stage === "basket") {
				if (!kitchen.bake(t)) {
					say("先等面包出炉，草莓已经放好了。");
					return;
				}
				patch.bake(t);
				say("草莓果挞入炉啦。");
				return;
			}
			say(kitchen.bake(t) ? "面团进炉啦，等一小会儿。" : "再等等，面包还在长个儿。");
			return;
		}
		if (i === "table" && patch.ring()) {
			if (!reduced?.matches) {
				for (const p of people) {
					if (p.trip?.destination === "deliver" && p.trip.arrived != null) {
						p.trip = null;
						p.out = false;
						p.breakAt = t + 25;
					}
				}
				callDinner();
			}
			say("草莓茶会 · 等大家坐好再切果挞。");
			return;
		}
		if (i === "table" && patch.stage === "waiting") {
			if (!reduced?.matches) callDinner();
			say("给大家留着呢，等一等。");
			return;
		}
		if (i === "table" && patch.stage === "party") {
			say("点红心椅尝一块，给你留了最大的草莓。");
			return;
		}
		if (i === "table") {
			if (reduced?.matches) say("六套餐具，你的那份也在。");
			else {
				callDinner();
				say("开饭啦，来餐桌边坐坐。");
			}
			return;
		}
		if (i === "art") {
			painting = (painting + 1) % 3;
			paintStudy();
			return;
		}
		if (i === "den") {
			guide = pet;
			if (reduced?.matches) lens.go(pet.x / w, (pet.y + map.rise + 90) / (h + map.rise + 96), 1.8);
			else lens.follow();
			say("去找年糕");
			return;
		}
		if (i === "stairs") {
			lens.go(1000 / w, 262 / worldHeight, 1.65);
			return;
		}
		if (i === "sign") {
			openAtlas();
			return;
		}
		if (i === "camera") {
			photos.open(true);
			return;
		}
		if (i === "letter") {
			readLetter();
			return;
		}
		if (i === "notes") {
			zoom();
			return;
		}
		if (i === "paper") {
			foldBoat();
			return;
		}
		if (i === "deck") {
			lens.go(328 / w, 292 / worldHeight, 2);
			invite();
			return;
		}
		if (i === "garden" && patch.stage === "empty") {
			lens.go(704 / w, 530 / worldHeight, 2.65);
		}
		if (i === "garden") {
			const hint = patch.tend(t);
			if (hint) {
				if (patch.stage === "seed") store.note("seed", "第一次种下草莓");
				say(hint);
			} else if (patch.stage === "ripe") {
				if (reduced?.matches) {
					patch.collect(null);
					lens.go(1120 / w, 510 / worldHeight, 2.55);
					say("草莓装篮了，点烤箱做果挞。");
					return;
				}
				const picker = trips.harvest(people, t);
				if (!picker) {
					say("伙伴们都在忙，草莓会等你。稍后再点花畦。");
					return;
				}
				patch.collect(picker);
				guide = picker;
				lens.follow();
				say(`${names[picker.i]} 来采草莓了。`);
			} else if (patch.carrier) {
				guide = patch.carrier;
				lens.follow();
				say("跟着草莓篮去厨房。");
			} else {
				lens.go(1120 / w, 510 / worldHeight, 2.55);
				say("去餐厅看看草莓吧。");
			}
			return;
		}
		if (i === "pond") {
			feedAt = t;
			return;
		}
		if (i === "game") {
			turbo = t + 7;
			return;
		}
		if (i === "cafe") {
			brewed = t;
			say("现磨一杯，趁热喝 ☕");
			return;
		}
		if (i === "cat") {
			pet.heart = t;
			say("年糕　·　呼噜噜……");
			return;
		}
		if (d < 23) openPerson(i);
	};
	function glow(x, y, size) {
		const g = c.createRadialGradient(x, y, 0, x, y, size);
		g.addColorStop(0, "#ffc25a4a");
		g.addColorStop(1, "#ffb14500");
		r(x - size, y - size, size * 2, size * 2, g);
	}
	const vista = $("#vista"),
		voyage = crossing(),
		skyline = riverside(vista, voyage);
	let nextVisit = 43,
		nextOuting = 82,
		outingTurn = 0;
	function invite() {
		const spot = map.balcony.find((seat) => seat !== map.reservedBench && !people.some((p) => p.balcony === seat));
		if (!spot) return;
		const p = people
			.filter((q) => !q.balcony && !q.social && !q.returning && !q.cushion && !q.out && !q.path.length && !q.retry)
			.sort((a, b) => (a.visits ?? 0) - (b.visits ?? 0) || Math.abs(a.x - 280) + a.y - Math.abs(b.x - 280) - b.y)[0];
		if (!p) return;
		p.visits = (p.visits ?? 0) + 1;
		nextVisit = t + 65 + Math.random() * 35;
		p.balcony = spot;
		p.out = true;
		p.activity = null;
		p.pauseUntil = 0;
		p.stay = 0;
		p.deadline = t + 35;
		route(p, spot);
	}
	$("#outside").onclick = (e) => {
		if (voyage.state !== "idle") {
			const b = vista.getBoundingClientRect();
			if (!e.detail || Math.abs(((e.clientX - b.x) * w) / b.width - voyage.target) < 28) sail();
			else lens.westBay();
			return;
		}
		if (!lens.atRiver(328 / w)) {
			lens.focusRiver(328 / w);
			invite();
			return;
		}
		if (reduced?.matches) return;
		const b = vista.getBoundingClientRect();
		skyline.release(e.detail ? (e.clientX - b.left) / b.width : 328 / w, 0.78, t);
	};
	const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
	let prev = 0,
		hud = -1;
	let collected = 0,
		drySince = 0;
	function frame(ms) {
		if (prev && ms - prev < 30) {
			raf = requestAnimationFrame(frame);
			return;
		}
		const dt = Math.min(0.08, (ms - prev) / 1000);
		prev = ms;
		t += dt;
		const date = new Date();
		minute = date.getHours() * 60 + date.getMinutes();
		if (forecast && date.getTime() - forecast.at >= 3600000) forecast = null;
		const minuteLight = [minute, 600, 1380, 390, 1060][lighting];
		const month = preferred < 0 ? date.getMonth() : preferred * 3 + 2,
			season = Math.floor(((month + 10) % 12) / 3),
			f = reduced?.matches ? 0 : t;
		wardrobeSeason = season;
		wardrobeMinute = minuteLight;
		const dayPart = rhythm(minuteLight),
			wet =
				forecast?.code >= 51 && !(forecast.code >= 71 && forecast.code <= 77) && ![85, 86].includes(forecast.code);
		if (wet || event?.story?.kind === "rain") drySince = t;
		else if (collected && t - drySince > 90) {
			collected = 0;
			lastLight = null;
		}
		if (period?.name !== dayPart.name) {
			period = dayPart;
			trips.change(t);
			if (!reduced?.matches)
				for (const p of people)
					if (!p.out && !p.activity) p.breakAt = t + (period.name === "夜读" ? 90 : 10) + p.i * 6;
		}
		if (`${minuteLight}-${season}` !== lastLight) {
			light = daylight(minuteLight);
			night = light.shade > 0.58;
			c = off.getContext("2d", { willReadFrequently: true });
			c.setTransform(1, 0, 0, 1, 0, map.rise);
			bg();
			garden.paint(season, night, collected);
			inside.rooms(map);
			suite.foyer();
			c.save();
			c.translate(52, 0);
			suite.shell();
			c.restore();
			rails.width = w;
			rails.height = h + map.rise;
			c = rails.getContext("2d", { willReadFrequently: true });
			c.setTransform(1, 0, 0, 1, 0, map.rise);
			attic.front();

			for (const { x, y, k, image } of grove) {
				image.width = 2 * k + 48;
				image.height = k * 3 + 15;
				c = image.getContext("2d", { willReadFrequently: true });
				garden.drawTree(x, y, k, season);
			}
			c = ctx;
			lastLight = `${minuteLight}-${season}`;
		}
		const pair = trips.watch;
		const skyAge = pair?.start != null && !reduced?.matches ? t - pair.start : -1;
		if (skyAge >= 0 && lens.following && pair.group.includes(guide)) lens.go(257 / w, 115 / worldHeight, 2.1);
		const arrival = voyage.tick(t, reduced?.matches);
		refreshSail();
		skyline(light, minuteLight, forecast, reduced?.matches ? 0 : t, month, skyAge, t, reduced?.matches);
		if (arrival === "print") photos.postmark(voyage);

		c.setTransform(1, 0, 0, 1, 0, map.rise);
		c.drawImage(off, 0, -map.rise);
		paintWall();
		c.drawImage(panel, 51, 12, 110, 45);
		weather(date);
		skyEffects();
		const pulling = people.some((p) => p.trip?.destination === "windowSeat" && p.trip.arrived != null);
		curtain =
			reduced?.matches || period.name !== "晨光"
				? 0
				: Math.max(0, Math.min(1, curtain + dt * (pulling ? 0.42 : -0.1)));
		riverPorch(f);
		linen(f, period.name === "晨光" && !reduced?.matches ? 1 - curtain : 0);
		c.save();
		c.translate(52, 0);
		suite.furnish(c, vista, store.decor, store.frames, store.books, season, f, night);
		c.restore();
		seasons(season, f, night);
		garden.animate(f, dt, actors, night, reduced?.matches, season, forecast?.code);
		inside.animate(c, vista, map, actors, t, dt, night, reduced?.matches);
		inside.sunroom(light, f, forecast?.code >= 3);
		c.save();
		c.translate(-1088, -356);
		attic.shimmer(t, night, reduced?.matches);
		c.restore();
		if (skyAge >= 0) {
			for (let j = 0; j < 9; j++) {
				const x = 210 + j * 12,
					y = -140 - Math.sin(j * 0.39) * 11;
				const v = Math.sin(j + skyAge * 2);
				if (v > 0) {
					r(x - 1, y, 3, 1, W);
					r(x, y - 1, 1, 3, W);
					haze(x, y, 7, "#ffe493bf");
				}
			}
		}
		wing.animate(reduced?.matches ? 0 : t, night, t < turbo, reduced?.matches ? 100 : t - feedAt);
		if (patch.grow(t)) {
			store.note("ripe", "花房 · 第一畦草莓红了");
			say("六颗草莓熟啦！点花畦收进篮子。");
		}
		berries.plot(patch, t, night, reduced?.matches);
		attic.pendulum(reduced?.matches ? 0 : t, minute);
		c.save();
		c.translate(0, 6);
		paperDesk(c);
		c.restore();
		steam();
		littleBot();
		paintStudy();
		studioArt.animate(
			map,
			t,
			reduced?.matches,
			people[1].sit > 0.9 ||
				((event?.story === encounters[1] || event?.story?.kind === "duo") && event.begin != null),
		);
		if (kitchen.draw(t, night, reduced?.matches, event?.supper && event.begin != null)) {
			if (patch.finish(t)) {
				kitchen.clear();
				store.write("tart");
				say("果挞出炉！点餐桌叫大家来分享。");
			} else {
				store.write("bread");
				say("面包出炉了，趁热分着吃吧。");
				if (!reduced?.matches) callDinner();
			}
		}
		if (patch.serve(t, event, reduced?.matches)) {
			store.write("tea");
			say("草莓茶会开始啦！点红心椅尝尝你的那份。");
		}
		berries.kitchen(patch, t, reduced?.matches);
		const [deskX, deskY] = point(5);
		if (visit.drink) oval(deskX + 24, deskY - 39, 4, 1, ["", "#8bbcd4", "#ac4929", "#fff6de"][visit.drink]);
		if (night) glow(deskX - 26, deskY - 39, 42);
		for (const [i, [x, y]] of map.beds.entries()) {
			const sleeping = people[i].m === "tucked" && t >= map.doors.leaves[i + 1].litUntil;
			if (sleeping) {
				r(x - 22, y - 92, 44, 34, "#20193077");
				r(x + 27, y - 84, 10, 13, "#39232de0");
			}
		}
		// Two hot drinks. The sixth cup stays cold and empty.
		for (const i of [1, 4]) {
			const [x, y] = point(i),
				clock = reduced?.matches ? 0 : t;
			for (let k = 0; k < 2; k++)
				for (let j = 0; j < 10; j++) {
					const a = (clock * 4 + k * 7 + j) % 15;
					r(
						x + (i === 1 ? 30 : -19) + k * 4 + Math.sin(clock * 2 + a * 0.48 + k) * 1.6,
						y - (i === 1 ? 39 : 44) - a,
						1,
						1,
						a < 9 ? "#fff9e7a0" : "#fff9e755",
					);
				}
		}
		const teaSoon = ["growing", "collecting", "carrying", "baking", "waiting"].includes(patch.stage);
		if (!teaSoon && t >= nextVisit && !reduced?.matches && period.name !== "夜读") {
			nextVisit = t + 12;
			if (!event && !people.some((p) => p.balcony) && !(forecast?.code >= 51)) invite();
		}
		trips.schedule(people, t, night, reduced?.matches || teaSoon, period);
		if (!reduced?.matches && !event && !teaSoon && t > nextOuting && period.name !== "夜读") {
			const queue =
				forecast?.code >= 51
					? ["cinema", "laundry", "bath"]
					: ["swing", "terrace", "dock", "laundry", "orchard", "cinema", "teaHouse"];
			const choice = queue[outingTurn % queue.length];
			nextOuting = t + 10;
			if (!people.some((q) => q.trip?.destination in outings) && trips.invite(people, t, choice)) {
				nextOuting = t + 170;
				outingTurn++;
			}
		}

		if (patch.stage === "waiting" && !event && !reduced?.matches) callDinner();
		event = social.tick(t, people, route, !reduced?.matches, pet, period, wet && collected < 7 && !teaSoon);
		if (event?.begin != null) {
			const age = t - event.begin;
			if (event.story?.kind === "rain") {
				const count = Math.max(collected, Math.min(7, Math.floor(age)));
				if (count !== collected) {
					collected = count;
					lastLight = null;
				}
				if (age >= 2 && !event.latched) {
					event.latched = true;
					inside.closeGlass();
				}
			}
			if (!event.written && age >= (event.supper ? 12 : 8)) {
				event.written = true;
				const code = event.supper ? (event.tea ? null : "meal") : notes[encounters.indexOf(event.story)];
				if (code) store.write(code);
			}
		}
		if (event?.story && event.begin === t) {
			say(event.story.title);
			if (event.story === encounters[0]) robotAt = t;
		}
		for (const p of people) {
			liveAtHome(p, dt);
			p.spin = swivel(p, t, reduced?.matches);
		}
		visit.tick(dt, t);
		catStep(dt);
		if (!reduced?.matches)
			for (const a of people) {
				if (a.m !== "walk" || a.nextWave > t || a.climb || a.social) continue;
				const friend = actors.find(
					(b) =>
						b !== a &&
						!b.pet &&
						!b.sit &&
						!b.social &&
						Math.hypot(a.x - b.x, a.y - b.y) < 54 &&
						(!b.nextWave || b.nextWave < t),
				);
				if (friend) {
					a.waving = friend.waving = t + 1.1;
					a.nextWave = friend.nextWave = t + 19;
					friend.surprise = t + 1.65;
				}
			}

		trail();
		cabin(map.lift.y, false);
		if (lens.following && guide) {
			const { x, y } = visual(guide);
			lens.track(x / w, (y + map.rise + 78) / (h + map.rise + 96), dt);
		}

		// Draw seats at the actual workstations; sort by feet and restore foreground edges.
		for (const [i, [x, y]] of map.desks.entries()) {
			chair(i, x, y + 1, people[i]?.spin);
		}
		for (const p of [...actors, ...grove, { y: 385, rail: true }].sort((a, b) => a.y - b.y)) {
			if (p.rail) {
				garden.railing();
				continue;
			}
			if (p.image) {
				const { x, y, k, image } = p;
				const behind = actors.some((q) => q.y < y && q.y > y - k * 2.6 - 25 && Math.abs(q.x - x) < k + 16);
				c.globalAlpha = behind ? 0.42 : 1;
				c.drawImage(image, x - k - 24, y - k * 3);
				c.globalAlpha = 1;
				continue;
			}
			if (p.owner) {
				const { x, y } = visual(p);
				if (!p.recline) shadow(x, y, 10, 3);
				renderSprite({ ...p, x, y });
				if (p.recline) suite.cover(store.decor, p.recline, f);
				if (p.lounge === "tea") {
					tile(x - 11, y - 14, 8, 8, K, "#c68755", W);
					r(x - 10, y - 13, 6, 2, "#773639");
					r(x - 4, y - 12, 3, 4, W);
				}
				if (p.lounge === "nook") {
					tile(x - 10, y - 14, 21, 10, K, "#e4c089", W);
					r(x, y - 13, 1, 8, "#995c45");
				}

				if (p.sit) {
					if (visit.seated) {
						tile(p.x - 10, p.y - 10, 21, 11, K, "#a3424a", L);
						r(p.x - 3, p.y - 7, 7, 2, W);
						r(p.x - 1, p.y - 5, 3, 2, W);
						if (event?.supper && event.begin != null) {
							const lift = Math.max(0, Math.sin(f * 2)) * 7;
							r(p.x + 10, p.y - 14 - lift, 2, 9, L);
							oval(p.x + 11, p.y - 15 - lift, 3, 2, W);
						}
					} else studioArt.back(5, p.x, p.y - 12);
				}
				if (p.m === "pet") {
					const dx = pet.x - p.x,
						dy = pet.y - p.y - 9 + Math.sin(f * 9) * 2;
					const ratio = Math.min(1, 16 / Math.max(1, Math.hypot(dx, dy + 10)));
					if (Math.hypot(dx, dy + 10) < 32) {
						for (let n = 0; n < 9; n++)
							r(
								p.x + (dx * n * ratio) / 9 - 2,
								p.y - 10 + ((dy + 10) * n * ratio) / 9,
								5,
								5,
								["#ae4960", "#4c7895", "#a7754e", "#926a9a"][p.coat],
							);
						oval(
							p.x + dx * ratio,
							p.y - 10 + (dy + 10) * ratio,
							3,
							3,
							["#ffd0a2", "#ecac7a", "#b87551", "#865141"][p.skin],
						);
					}
				}
			} else if (p.pet) {
				cat();
				const scratch = map.doors.leaves[0].active.get(p);
				if (scratch?.scratch) {
					const k = reduced?.matches ? 0 : Math.sin((t - scratch.start) * Math.PI * 2);
					oval(p.x + 4, p.y - 12 - 4 * k, 3, 4, W);
					for (let j = 0; j < 3; j++) r(p.x + j * 3, p.y - 21 - j, 1, 4, L);
				}
				if (p.stage === "windowVisit" && t - p.started >= 8.9 && t - p.started < 19) {
					r(96, -102, 23, 7, "#f7dcbe");
					r(96, -100, 23, 4, "#967391");
				}
				if (p.stage === "roam" && p.y > 402 && p.walk) {
					const a = p.x + p.dir * 16,
						b = p.y - 18 + Math.sin(f * 6) * 6;
					if (night || season === 3) haze(a, b, 6, "#ffff9a9a");
					else for (const d of [-1, 1]) oval(a + d * 3, b, 2, 3, W);
					r(a, b, 2, 2, L);
				}
			} else drawPerson(p);
			if (p.lounge === "balcony" || (p.balcony && p.stay && p.m === "river")) {
				const u = p.x - 15;
				for (const x of [u + 1, u + 25]) tile(x, 36, 4, 14, K, B, L);
				tile(u, 34, 30, 9, K, "#743e38", "#dba774");
				r(u + 2, 38, 26, 2, "#b77b51");
				for (const x of [u + 3, u + 25]) r(x, 37, 2, 2, L);
			}
			inside.foreground(p);
			if (p === patch.carrier && patch.stage === "carrying") berries.basket(p.x + 9 * (p.dir || 1), p.y - 10);
			for (const [x, y] of map.desks) {
				if (!p.perch && p.y > y - 76 && p.y < y - 48 && Math.abs(p.x - x) < 35)
					c.drawImage(off, x - 19, y - 61 + map.rise, 38, 13, x - 19, y - 61, 38, 13);
			}
		}
		illustrate(event, t, reduced?.matches);
		sliceOfLife(event, t, reduced?.matches);
		cabin(map.lift.y, true);
		c.drawImage(rails, 0, -map.rise);
		berries.party(patch, t, reduced?.matches);
		const shade = light.shade;
		if (light.warmth > 0) r(0, -map.rise, w, h + map.rise, `rgba(255,125,47,${light.warmth * 0.5})`);
		if (shade) {
			r(0, -map.rise, w, h + map.rise, `rgba(30,29,91,${0.37 * shade})`);
			c.globalAlpha = shade;
			c.globalCompositeOperation = "screen";
			for (let i = 0; i < 5; i++) {
				const [x, y] = point(i);
				if (Math.hypot(people[i].x - x, people[i].y - y) < 48) glow(x, y - 35, 52);
			}
			glow(...sofa, 76);
			for (const [i, [x]] of map.beds.entries()) {
				if (
					(people[i].m === "tucked" && t >= map.doors.leaves[i + 1].litUntil) ||
					Math.hypot(people[i].x - x, people[i].y + 76) > 95
				)
					continue;
				r(x + 29, -158, 5, 8, "#eaa45b");
				haze(x + 31, -155, 28, "#ffbe5c95");
				r(x + 30, -157, 2, 6, "#ffebb2");
			}
			haze(1128, -106, 61, "#7dcffa50", "#3385cb00");
			haze(1128, -106, 19, "#ffc24385");
			for (const [x, y] of [
				[431, 148],
				[529, 148],
				[432, 205],
				[1160, 169],
				[1211, 162],
			]) {
				haze(x, y, 24, "#ffbb5280");
				r(x - 2, y, 5, 2, "#ffebaf");
			}
			if (event?.supper || people.some((p) => p.x > 1008 && p.x < 1248 && p.y > 190)) glow(1160, 237, 74);
			glow(473, 254, 46);

			glow(193, 39, 52);
			glow(104, 38, 52);
			for (let j = 511; j < 1000; j += 28) {
				const y = 10 + Math.abs(Math.sin(j / 42)) * 8;
				haze(j, y, 9, "#ffb53880");
				r(j, y, 2, 2, "#ffeba9");
			}
			c.globalAlpha = 1;
			c.globalCompositeOperation = "source-over";
			c.save();
			c.globalAlpha = Math.min(1, shade * 2);
			for (let i = 0; i < 5; i++) {
				const p = people[i],
					[x, y] = point(i);
				if (Math.hypot(p.x - x, p.y - y) < 4) lamp(i);
			}
			c.restore();
		}
		for (let j = 0; j < 12; j++)
			r(
				14 + ((j * 147 + Math.sin(t * 0.4 + j) * 9) % (w - 28)),
				60 + ((j * 43 + t * 4) % (h - 76)),
				1,
				1,
				"#fffaca9a",
			);
		for (const p of people)
			if (root.activeElement === p.profileButton) {
				const { x, y } = visual(p);
				for (const d of [-1, 1]) {
					r(x + d * 16, y - 34, 1, 35, W);
					r(x + (d < 0 ? -16 : 11), y - 34, 6, 1, W);
					r(x + (d < 0 ? -16 : 11), y, 6, 1, W);
				}
			}
		inside.lights(c, actors, f, shade);
		photos.remember(t, people, skyAge, night, event, patch.stage === "party" ? t - patch.sharedAt : -1);
		conversation(event);
		if (D.open) icon(D.querySelector("canvas"), sel);
		if (ms - hud > 500 || hud < 0) {
			hud = ms;
			$("#clock").textContent =
				(night ? "☾ " : "☀ ") +
				[Math.floor(minute / 60), Math.floor(minute % 60)].map((n) => `0${n}`.slice(-2)).join(":");
		}
		raf = requestAnimationFrame(frame);
	}
	const expand = $("#expand"),
		office = $(".office");
	expand.hidden = !document.fullscreenEnabled || !office.requestFullscreen;
	expand.onclick = async () => {
		try {
			if (root.fullscreenElement === office) await document.exitFullscreen();
			else await office.requestFullscreen();
		} catch {
			say("当前浏览器无法全屏");
		}
	};
	office.onfullscreenchange = () => {
		expand.title = root.fullscreenElement === office ? "退出全屏" : "全屏";
		expand.setAttribute("aria-label", expand.title);
		if (root.fullscreenElement === office) lens.fitWidth();
		else lens.resize();
	};
	$("#world").dataset.court = "true";
	const lens = camera($(".scene"), $("#world"), $("#home"));
	const visit = homecoming($, actors, pet, {
		map: () => map,
		say,
		now: () => ({ t, season: wardrobeSeason, minute: wardrobeMinute }),
		focus(p) {
			guide = p;
			if (!reduced?.matches) lens.follow();
			else lens.go(p.x / w, (p.y + 272) / worldHeight, 1.65);
		},
		color() {
			say(studioArt.touch("cloth", t));
			lastLight = null;
		},
		decorate() {
			showJournal(1);
		},
		play() {
			garden.play();
		},
		knock() {
			const q = trips.invite(people, t, "landingVisit");
			if (q) q.trip.stay = 5;
			say(q ? `${names[q.i]} 等会儿来敲门。` : "大家还在忙，稍后再叫吧。");
		},
		away(p) {
			p.map.doors.release(p);
			if (guide === p) {
				guide = null;
				lens.fitWidth();
			}
		},
		meal() {
			if (patch.stage === "party") {
				say("坐好了，点红心椅尝一块果挞。");
				return;
			}
			if (patch.stage === "tart") patch.ring();
			if (!reduced?.matches) callDinner();
			say("红心椅 · 你的餐具在这里。");
		},
	});
	const sailBar = $("#sailBar"),
		navigate = $("#navigate");
	let phaseKey = "";
	function refreshSail() {
		const state = voyage.state,
			key = state + voyage.stop;
		if (key === phaseKey) return;
		phaseKey = key;
		sailBar.hidden = state === "idle";
		if (sailBar.hidden) return;
		const buttons = {
			ready: ["追橘灯", "追青灯", "追金灯"][voyage.stop],
			sailing: "顺流中…",
			tower: "点亮灯塔",
			festival: "灯火升起…",
			celebrate: "带信回家",
			return: "回航中…",
			home: "收明信片",
		};
		navigate.disabled = ["sailing", "festival", "return"].includes(state);
		navigate.textContent = buttons[state];
		$("#routeText").textContent =
			{ home: "西湾 · 有你的信", return: "西湾 · 归途", celebrate: "西湾 · 灯火可亲" }[state] ??
			`西湾 · ${["纸船启航", "锦鲤跃水", "白鸟到访", "金萤领航"][voyage.stop]}`;
	}
	function sail() {
		if (voyage.act(t) === "read") {
			photos.postmark(voyage, true);
			lens.go(287 / w, 300 / worldHeight, 2);
		}
		refreshSail();
	}
	navigate.onclick = sail;
	$("#moor").onclick = () => {
		voyage.close();
		refreshSail();
		lens.go(287 / w, 300 / worldHeight, 2);
	};
	const craft = stationery($, (color, mark) => {
		voyage.launch(color, mark);
		refreshSail();
		lens.westBay();
	});
	function foldBoat() {
		if (voyage.state === "idle") craft();
		else lens.westBay();
	}

	const photos = album($, room, vista, lens, store.note);
	function resize() {
		const tall = false;
		lens.resize();
		// A taller window reveals more of the original sky above the same bridge.
		if (vista.height !== lens.skyHeight) {
			vista.height = lens.skyHeight;
			$("#outside").style.height = `${(100 * vista.height) / worldHeight}%`;
		}
		if (room.width === map.width && off.width === map.width && tall === map.tall) return;
		social.reset(t);
		event = null;
		map = studio(tall);
		map.doors = bedrooms(map, say);

		({ width: w, height: h, sofa, landing, tour } = map);
		vista.width = w;

		room.width = off.width = w;
		room.height = off.height = h + map.rise;
		lastLight = null;
		for (const p of actors) {
			p.out = false;
			p.returning = false;
			p.yielding = false;
			const [x, y] = p.pet ? sofa : point(p.i);
			Object.assign(p, {
				map,
				x,
				y,
				retry: 0,
				path: [],

				activity: null,
				atDesk: false,
				pauseUntil: 0,
				cushion: 0,
			});
		}
		Object.assign(pet, { stage: "nap", until: t + 7, walk: false, step: 0 });
	}
	resize();
	visit.arrive();
	const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
	observer?.observe(root.host);
	observer?.observe($(".scene"));
	frame(0);
	return {
		setWeather(value) {
			forecast = value;
			panelKey = stamp = "";
		},
		destroy() {
			$("#visitor").close();
			observer?.disconnect();
			lens.destroy();
			photos.destroy();

			cancelAnimationFrame(raf);
			clearTimeout(notice);
			D.close();

			wall.close();
			letter.close();
			atlas.close();
			$("#journal").close();
			$("#book").close();
			$("#fold").close();
			root.replaceChildren();
			root.adoptedStyleSheets = [];
		},
	};
}
