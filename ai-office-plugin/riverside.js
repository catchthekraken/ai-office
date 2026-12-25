import { waterfront } from "./voyage.js";
// A little riverside district, seen above the cutaway roof and from the terrace.
// Fixed scenery is rasterized only when the minute, weather, or viewpoint changes.
export function riverside(canvas, voyage) {
	const base = document.createElement("canvas"),
		front = document.createElement("canvas");
	const main = canvas.getContext("2d", { willReadFrequently: true });
	// Keep a small, roof-free sightline for the lower gallery. It shares the
	// train, passing boats and light with the upstairs panorama.
	const outlook = document.createElement("canvas");
	outlook.width = 238;
	outlook.height = 42;
	const view = outlook.getContext("2d");
	view.imageSmoothingEnabled = false;
	let lastActive = false,
		c = main,
		w,
		h,
		offset,
		seed,
		key,
		painted = -1,
		season = 0,
		night,
		storm,
		snow,
		fog;
	const rand = (n) => {
		seed = (seed * 16807) % 2147483647;
		return Math.floor((seed * n) / 2147483647);
	};
	const ink = "#202039",
		cream = "#fff4ce",
		gold = "#ffce69";
	function rect(x, y, a, b, col) {
		c.fillStyle = col;
		c.fillRect(Math.round(x), Math.round(y) + offset, Math.round(a), Math.round(b));
	}
	function dot(x, y, a, b, col) {
		for (let j = -b; j <= b; j++) {
			const span = Math.floor(a * Math.sqrt(1 - (j / (b + 0.25)) ** 2));
			rect(x - span, y + j, 2 * span + 1, 1, col);
		}
	}
	function halo(x, y, d, color) {
		const g = c.createRadialGradient(x, y + offset, 0, x, y + offset, d);
		g.addColorStop(0, color);
		g.addColorStop(1, "#ffd88400");
		rect(x - d, y - d, d * 2, d * 2, g);
	}
	function tree(x, y, s) {
		const leaves = (
			night
				? [
						["#252039", "#493551", "#95537a", "#e29eb3"],
						["#141f37", "#1a3548", "#245154", "#477360"],
						["#321e39", "#653239", "#a8543e", "#e59948"],
						["#192341", "#243759", "#365877", "#89a7c3"],
					]
				: [
						["#704654", "#bd727b", "#f4a3ac", "#ffd6ce"],
						["#21484c", "#286252", "#488846", "#98b84f"],
						["#71383e", "#a9482c", "#db6829", "#ffbf47"],
						["#273f54", "#395d6c", "#58848b", "#a7c7c8"],
					]
		)[season];
		rect(x - 1, y - s, 3, s, "#473342");
		for (let j = 0; j < 6; j++) {
			const a = x + rand(s) - s / 2,
				b = y - s + rand(7) - 4,
				d = Math.ceil(s * 0.48);
			dot(a, b, d, d, leaves[0]);
			dot(a - 1, b - 2, d - 1, d - 1, leaves[1]);
			dot(a - 2, b - 3, d - 2, Math.max(1, d - 3), leaves[2]);
			for (let k = 0; k < 4; k++)
				rect(a + rand(d) - d + 1, b - rand(d) - 2, 3, 2, snow || season === 3 ? "#d4e6f1" : leaves[3]);
		}
	}
	const flats = [];
	function landscape(light) {
		flats.length = 0;
		seed = 47;
		c = base.getContext("2d", { willReadFrequently: true });
		const sky = c.createLinearGradient(0, 0, 0, offset + 53);
		light.sky.forEach((a, i) => {
			sky.addColorStop(i / 3, a);
		});
		rect(0, -offset, w, h, sky);
		const sun = Math.round(w * (0.5 + light.slope * 0.32)),
			sy = 15 - Math.round(offset * 0.28);
		if (night)
			for (let i = 0; i < w * 0.43; i++)
				rect(rand(w), rand(40 + offset) - offset, 1, 1, rand(4) ? "#ffeed689" : cream);
		if (!storm && !fog) {
			halo(sun, sy, night ? 29 : 52, night ? "#a9d6ff8a" : "#ffef8ef0");
			dot(sun, sy, night ? 8 : 10, night ? 8 : 10, night ? "#e5fbf6" : "#fff8bf");
			if (night)
				for (const [u, v] of [
					[-3, -3],
					[4, 1],
					[-2, 5],
				])
					dot(sun + u, sy + v, 1, 1, "#c5e2e9");
		}
		// Haze-separated mountain ridges and the old hill shrine.
		seed = 47;
		const ridge = night ? ["#3a4275", "#303462", "#1a304e"] : ["#9fbbcb", "#7099ac", "#427786"];
		for (let k = 0; k < 3; k++)
			for (let x = 0; x < w; x++) {
				const y =
					30 +
					k * 9 +
					Math.sin(x * 0.046 + k * 4) * 5 +
					Math.cos(x * 0.11 + k) * 2 +
					Math.sin(x * 0.019) * 6 +
					rand(3);
				rect(x, y, 1, 66 - y, ridge[k]);
			}
		const temple = Math.round(w * 0.19);
		for (let j = 0; j < 3; j++) {
			const y = 40 - j * 7,
				d = 10 - j * 2;
			rect(temple - d + 4, y, d * 2 - 7, 8, night ? "#472f51" : "#a34938");
			for (let i = 0; i < 3; i++) rect(temple - 3 + i * 3, y + 1, 1, 4, gold);
			for (let k = -d; k <= d; k++) {
				const v = y - Math.round((d - Math.abs(k)) * 0.52) - (Math.abs(k) === d ? 2 : 0);
				rect(temple + k, v, 1, 3, ink);
				rect(temple + k, v, 1, 1, night ? "#767895" : "#59877b");
			}
		}
		rect(temple, 17, 1, 7, ink);
		rect(temple, 16, 1, 2, gold);
		for (let j = 0; j < 26; j++) dot(temple + rand(46) - 23, 48 + rand(8), 6, 5, night ? "#222c4e" : "#346565");
		// Each building has its own facade, rooftop silhouette and occupied windows.
		for (let row = 0; row < 2; row++)
			for (let x = -4; x < w; ) {
				const d = 7 + rand(13),
					tower = x > w * 0.6 && x < w * 0.84;
				const y = 48 + row * 8 - rand(tower ? 32 : 12);
				const wall = (
					night
						? [
								["#393962", "#36395c", "#3c4570"],
								["#252844", "#202c4c", "#352848"],
							]
						: [
								["#a5bac4", "#a2c6c5", "#cbafa6"],
								["#df976d", "#f6c597", "#8baeac"],
							]
				)[row][rand(3)];
				rect(x, y, d, 65 - y, wall);
				rect(x + d - 4, y, 4, 65 - y, "#251c513b");
				rect(x + 2, y - 2, d - 5, 2, wall);
				if (rand(3) === 0) rect(x + d - 4, y - 6, 1, 6, wall);
				if (row === 1)
					for (let u = x + 2; u < x + d - 2; u += 4)
						for (let v = y + 2; v < 54; v += 4) flats.push([u, v, Math.abs(u * 127 + v * 359) % 109]);
				for (let u = x + 2; u < x + d - 2; u += 4)
					for (let v = y + 2; v < 62; v += 4)
						rect(
							u,
							v,
							2,
							2,
							night
								? rand(5) < 1
									? [gold, "#ffe7ae", "#93d4d3"][(u + v) % 3]
									: "#101e3b"
								: rand(3)
									? "#45537d78"
									: cream,
						);
				x += d + rand(3);
			}
		const tower = Math.round(w * 0.76);
		rect(tower, 9, 1, 39, night ? "#7581ad" : "#497081");
		rect(tower - 1, 20, 3, 27, night ? "#454978" : "#698da0");
		rect(tower - 4, 18, 9, 4, ink);
		rect(tower - 3, 19, 7, 1, gold);
		rect(tower, 8, 1, 2, "#ff7664");
		for (let j = 0; j < w; j += 3) dot(j, 62 + rand(4), 5, 4, night ? "#172e46" : rand(2) ? "#376854" : "#4a7954");
		// Reflected city lights, stone piers and a steel viaduct.
		rect(0, 64, w, 32, night ? "#173055" : "#56a6b4");
		for (let j = 0; j < w * 2; j++)
			rect(rand(w), 64 + rand(30), 2 + rand(10), 1, rand(2) ? "#a3eedf39" : "#191c4426");
		for (let x = 7; x < w; x += 17) {
			rect(x, 58, 1, 7, ink);
			rect(x - 1, 58, 3, 2, cream);
			if (night) halo(x, 59, 7, "#ffb346ad");
			for (let j = 0; j < 8; j++)
				rect(x + rand(4) - 2, 65 + j * 2, rand(6) + 1, 1, night ? "#ffb95c80" : "#ffefab8a");
		}
		for (let x = 9; x < w; x += 54) {
			rect(x - 3, 58, 7, 18, ink);
			rect(x - 2, 60, 4, 15, "#576176");
			rect(x - 6, 60, 13, 3, ink);
			rect(x - 5, 75, 11, 1, "#94e6ec");
			for (let j = 0; j < 9; j++) {
				rect(x - 4 - j, 60 + j, 2, 2, ink);
				rect(x + 4 + j, 60 + j, 2, 2, ink);
			}
		}
		rect(0, 56, w, 4, ink);
		rect(0, 57, w, 1, "#998986");
		rect(0, 54, w, 1, ink);
		if (fog || storm || light.warmth > 0.04)
			rect(0, -offset, w, h, fog ? "#b7c3cd7a" : storm ? "#3246694d" : `rgba(255,119,69,${light.warmth * 0.65})`);
		seed = 75;
		c = front.getContext("2d", { willReadFrequently: true });
		for (const x of [0, w - 8]) {
			for (let j = 0; j < 5; j++) tree(x + (x ? -1 : 1) * j * 9, 96, 32 - j * 4 + rand(5));
		}
		if (season === 0 || season === 2) {
			for (const [x, h] of [
				[55, 26],
				[83, 19],
				[1186, 22],
				[1031, 21],
				[1060, 17],
			])
				tree(x, 96, h);
		}
		const bank = (
			night ? ["#ab7894", "#1b4050", "#883f3a", "#7086a7"] : ["#efacb5", "#49875b", "#ca672e", "#e2f2ff"]
		)[season];
		for (let x = 0; x < w; x += 9) {
			dot(x, 96, 8, 6 + rand(5), night ? "#152639" : "#24554a");
			dot(x, 92, 6, 3 + rand(4), bank);
		}
		for (let x = 0; x < w; x += 34) {
			rect(x, 83, 3, 14, ink);
			rect(x, 83, 1, 12, "#ad6b4c");
		}
		rect(0, 82, w, 3, ink);
		rect(0, 82, w, 1, "#e6965d");
		rect(0, 94, w, 2, "#612e32");
		// Lanterns, planters and a little row of drying team scarves.
		for (const x of [23, w - 26]) {
			rect(x, 47, 3, 41, ink);
			rect(x - 3, 46, 9, 2, ink);
			rect(x - 4, 49, 11, 13, "#882e32");
			rect(x - 3, 50, 9, 11, "#ff834b");
			rect(x - 1, 50, 3, 11, gold);
			rect(x, 62, 3, 5, "#e95b3b");
			if (night) halo(x, 55, 20, "#ffac458c");
		}
		for (let x = 38; x < w - 28; x += 78) {
			rect(x - 8, 86, 19, 8, "#883f37");
			rect(x - 9, 85, 21, 3, "#dd7954");
			for (let i = 0; i < 10; i++) {
				const u = x - 8 + rand(18),
					y = 79 + rand(7);
				rect(u, y, 2, 86 - y, "#4d914d");
				dot(u, y, 2, 2, [gold, "#ff968c", cream][rand(3)]);
			}
		}
		const left = w - 123;
		for (const x of [left, left + 63]) rect(x, 68, 2, 23, ink);
		for (let i = 0; i < 64; i++) rect(left + i, 69 + Math.sin(i / 20) * 4, 1, 1, ink);
		for (let i = 0; i < 5; i++) {
			const x = left + 6 + i * 11,
				y = 69 + Math.round(Math.sin((x - left) / 20) * 4);
			rect(x, y, 7, 8 + (i % 3), ["#80dfbb", "#605b78", "#a691fb", "#5fdbee", "#f79966"][i]);
			rect(x, y + 5, 7, 1, cream);
			rect(x + 3, y - 1, 1, 3, ink);
		} // Shared slate roof. The centre dormer sits in front of the river, behind the cutaway.
		const slate = night ? ["#202a43", "#313950", "#515d78"] : ["#364058", "#4c5770", "#75839b"];
		for (let j = 0; j < 6; j++) {
			const x = 391 - j * 5,
				y = 73 + j * 4;
			rect(x - 2, y, 975 - x + j * 5 + 6, 5, ink);
			for (let k = x; k < 975 + j * 5; k += 9) {
				rect(k, y + 1, 8, 3, slate[(j + k) % 2]);
				rect(k, y + 1, 8, 1, slate[2]);
			}
		}
		for (const x of [501, 948]) {
			rect(x - 2, 56, 22, 27, ink);
			for (let j = 0; j < 5; j++)
				for (let i = 0; i < 2; i++) rect(x + i * 9, 57 + 5 * j, 8, 4, (j + i) % 2 ? "#9a4d42" : "#c06c49");
			rect(x - 5, 51, 28, 8, ink);
			rect(x - 4, 52, 26, 3, "#d98551");
			if (season === 3) rect(x - 5, 50, 28, 3, "#e4f5ff");
		}
		for (let j = -82; j <= 82; j++) {
			const y = 49 + Math.floor(Math.abs(j) * 0.48);
			rect(688 + j, y, 1, 96 - y, ink);
			rect(688 + j, y + 2, 1, 7, slate[2]);
			rect(688 + j, y + 5, 1, 5, slate[0]);
			rect(688 + j, y + 10, 1, 2, gold);
			rect(688 + j, y + 13, 1, 45, j % 7 ? "#904330" : "#562e33");
		}
		if (season === 3) {
			for (let j = -82; j <= 82; j++) rect(688 + j, 48 + Math.floor(Math.abs(j) * 0.48), 1, 3, "#f3f8fe");
			for (let j = 390; j < 980; j++)
				if (Math.abs(j - 688) > 60 && Math.abs(j - 510) > 11 && Math.abs(j - 957) > 11)
					rect(j, 72, 1, 2 + Math.sin(j / 8), "#d6e6fb");
		}
		dot(688, 80, 14, 14, ink);
		dot(688, 80, 12, 12, gold);
		dot(688, 80, 10, 10, "#31455a");
		// A brass paw print in the round attic window.
		const pad = night ? cream : gold;
		for (const d of [-1, 1]) {
			dot(688 + d * 6, 79, 1.5, 2, pad);
			dot(688 + d * 2, 75, 1.5, 2, pad);
			dot(688 + d * 2, 84, 3, 2, pad);
		}
		dot(688, 82, 3, 3, pad);
		if (night) halo(688, 80, 18, "#ffac454d");
		for (const x of [563, 813]) {
			for (let j = -28; j <= 28; j++) {
				const y = 58 + Math.floor(Math.abs(j) * 0.58);
				rect(x + j, y, 1, 90 - y, ink);
				rect(x + j, y + 1, 1, 4, slate[2]);
				rect(x + j, y + 5, 1, 3, slate[0]);
				rect(x + j, y + 8, 1, 1, gold);
				if (Math.abs(j) < 21) rect(x + j, y + 10, 1, 80 - y, j % 5 ? "#994932" : "#63343b");
			}
			for (const u of [-7, 0, 7]) {
				const y = u ? 74 : 70;
				rect(x + u - 4, y, 9, 89 - y, ink);
				rect(x + u - 3, y + 1, 7, 87 - y, "#b77849");
				rect(x + u - 2, y + 2, 5, 85 - y, night ? "#ffaf58" : "#65bcc7");
				rect(x + u - 2, y + 2, 1, 85 - y, night ? cream : "#b6ece3");
				rect(x + u - 3, 80, 7, 1, ink);
			}
			rect(x - 21, 87, 43, 6, ink);
			rect(x - 20, 88, 41, 3, "#a75139");
			rect(x - 19, 88, 39, 1, gold);
			for (let j = 0; j < 9; j++) {
				const u = x - 16 + j * 4;
				dot(u, 88, 3, 2, j % 2 ? "#1c594b" : "#4e8952");
				dot(u, 86 + (j % 2), 1, 1, [cream, "#ff9364", "#f2bf5f"][j % 3]);
			}
			if (night) halo(x, 80, 24, "#ffad4854");
		}
		// Sloping roofs are part of the river foreground, not a row of flat façades.
		for (const [left, right, rise] of [
			[-12, 210, 25],
			[996, 1250, 40],
			[1226, 1582, 62],
		]) {
			for (let j = 0; j < rise; j++) {
				const cut = Math.floor(1.1 * (rise - j)),
					x = left + cut,
					y = 96 - rise + j;
				rect(x, y, right - left - 2 * cut, 1, slate[j % 6 === 0 ? 2 : j % 6 === 5 ? 0 : 1]);
				for (let a = x; a < right - cut; a += 12) rect(a, y, 1, 1, slate[0]);
				rect(x, y, 3, 1, gold);
				rect(right - cut - 3, y, 3, 1, gold);
			}
			rect(left + rise, 94 - rise, right - left - 2 * rise, 5, ink);
			rect(left + rise, 94 - rise, right - left - 2 * rise, 1, season === 3 ? cream : gold);
			rect(left, 91, right - left, 6, ink);
			rect(left, 92, right - left, 2, "#965939");
		}
		for (const [x, k] of [
			[1127, 33],
			[1406, 55],
		]) {
			for (let i = -k; i <= k; i++) {
				const y = 83 - Math.round((k - Math.abs(i)) * 0.76);
				rect(x + i, y, 1, 94 - y, ink);
				rect(x + i, y + 2, 1, 4, gold);
				rect(x + i, y + 7, 1, 89 - y, i % 5 ? "#844338" : "#5f352e");
			}
			const h = k === 33 ? 12 : 22;
			for (const d of [-1, 0, 1]) {
				const y = 88 - h + Math.abs(d) * 6;
				rect(x + d * 9 - 4, y, 9, 90 - y, ink);
				rect(x + d * 9 - 3, y + 1, 6, 88 - y, night ? "#ffb45d" : "#94c0c8");
				rect(x + d * 9 - 2, y + 2, 1, 85 - y, cream);
			}
			if (night) halo(x, 79, 29, "#ffc36055");
		}
		for (let x = 377; x < 995; x++) {
			const y = 91 + Math.abs(Math.sin(((x - 377) * Math.PI) / 77)) * 4;
			rect(x, y, 1, 1, ink);
			if ((x - 377) % 11 === 0 && Math.abs(x - 688) > 18) {
				rect(x - 1, y - 1, 3, 3, gold);
				rect(x, y, 1, 1, cream);
				if (night) halo(x, y, 9, "#ffbf4fa0");
			}
		}
	}
	function town(minute, time) {
		// Uneven household schedules, anchored to the actual front row of windows.
		const dusk = minute >= 995 && minute < 1190,
			dawn = minute >= 300 && minute < 490;
		if (night || dusk || dawn)
			for (const [x, y, k] of flats) {
				const shift = Math.sin(time * 0.073 + k) * 7;
				const on =
					minute < 300
						? 6
						: dawn
							? 23
							: minute < 1190
								? (minute - 995) * 0.36
								: minute < 1300
									? 70
									: Math.max(9, 70 - (minute - 1300) * 0.51);
				if (k < on + shift) rect(x, y, 2, 2, k % 5 === 0 ? "#9fd8df" : k % 2 ? gold : cream);
				else if (night) rect(x, y, 2, 2, "#15223f");
			}
		if (!storm && dusk)
			for (let j = -4; j <= 4; j++) {
				const x = w + 60 - ((time * 19 + 540) % (w + 135)) + Math.abs(j) * 11,
					y = 11 + j * 2 + Math.sin(time + j);
				const h = Math.round(Math.sin(time * 5 + j));
				rect(x, y, 2, 1, ink);
				for (const d of [-1, 1]) rect(x + d * 2, y + h, 2, 1, ink);
			}
		for (let i = 0; i < (minute < 300 || minute > 1350 ? 1 : 4); i++) {
			const dir = i % 2 ? -1 : 1,
				x = ((time * (23 + i * 4) + i * 437 + 72) % (w + 390)) - 100,
				u = dir < 0 ? w - x : x;
			rect(u, 52, 12, 3, ink);
			rect(u + 2, 50, 7, 3, ink);
			rect(u + 3, 51, 5, 1, night ? gold : "#a5d4ee");
			rect(u + 1, 53, 10, 1, ["#be483a", "#e1a759", "#9cbdc7", "#88555d"][i]);
			rect(u + 5 + dir * 6, 53, 2, 1, cream);
			rect(u + 5 - dir * 5, 53, 1, 1, "#f76539");
			if (night) halo(u + 6 + dir * 6, 53, 4, "#ffd99178");
		}
		if (dawn && !storm) {
			const x = 60 + ((time * 4 + 45) % (w + 80)),
				v = 82 + Math.sin(time * 1.6);
			rect(x - 14, v, 29, 2, ink);
			rect(x - 11, v + 2, 23, 2, "#904137");
			rect(x - 7, v - 5, 10, 5, "#78514a");
			rect(x - 9, v - 6, 14, 2, ink);
			rect(x - 5, v - 4, 6, 3, gold);
			rect(x + 8, v - 6, 2, 6, ink);
			rect(x + 7, v - 7, 5, 1, "#f5c36d");
			for (let j = 0; j < 12; j++) rect(x + 9 + j, v - 4 - j * 0.39, 1, 1, ink);
			rect(x + 20, v - 8, 1, 9, "#e7e7c4");
			for (let i = 0; i < 5; i++)
				rect(x - 10 + Math.sin(time * 2 + i) * 4, v + 5 + i * 2, 14 - i * 2, 1, "#ffda8381");
		}
	}
	function train(t) {
		const x = Math.floor((t * 32 + w * 0.58) % (w + 590)) - 100;
		for (let j = 0; j < 3; j++) {
			const a = x + j * 36;
			if (a < -38 || a > w) continue;
			rect(a, 44, 35, 11, ink);
			rect(a + 1, 45, 33, 8, "#f9dbad");
			rect(a + 5, 43, 10, 2, "#415064");
			rect(a + 1, 51, 33, 2, "#e84a38");
			for (let i = 0; i < 6; i++) rect(a + 3 + i * 5, 46, 4, 4, night ? "#ffd364" : "#315367");
			rect(a + 16, 46, 1, 7, ink);
			for (const u of [5, 26]) rect(a + u, 54, 4, 2, ink);
			if (j === 2) {
				rect(a + 33, 50, 2, 2, cream);
				if (night) halo(a + 35, 51, 8, "#ffe67b9c");
			}
		}
	}
	const lanterns = [];
	function occasion(age) {
		if (age < 0.8 || age > 22) return;
		if (night) {
			for (let j = 0; j < 12; j++) {
				const q = age - 1.7 * j - 1;
				if (q < 0 || q > 1.9) continue;
				const x = 55 + ((j * 79) % 228) + q * 54,
					y = -5 + q * 23;
				for (let k = 0; k < 36; k++) {
					const v = y - k * 0.42;
					if (v < 0 || v > 32) continue;
					rect(x - k, v, 2, 1, k < 7 ? cream : k < 20 ? "#ffe2aaad" : "#ffc3ac63");
				}
				if (y > 0 && y < 33) {
					halo(x, y, 10, "#ffdaa6bd");
					rect(x - 1, y - 1, 3, 3, cream);
					rect(x, y - 3, 1, 7, cream);
					for (let k = 0; k < 4; k++) rect(x + Math.sin(k + q * 5) * 4, 65 + k * 3, k + 2, 1, "#ffd58b9a");
				}
			}
		} else {
			for (let j = 0; j < 2; j++) {
				const x = 90 + j * 90 + age * 4 + Math.sin(age + j) * 12,
					y = 12 + Math.sin(age * 1.5 + j) * 5 + j * 6;
				for (let k = 0; k < 18; k++)
					rect(x + Math.sin(k * 0.4 - age * 3) * 2 - 1, y + 8 + k, 1, 1, k % 4 ? gold : cream);
				for (let k = -6; k <= 6; k++) {
					const len = 7 - Math.abs(k);
					rect(x - len, y + k, len, 1, j ? "#2a787e" : "#bc4635");
					rect(x, y + k, len, 1, j ? "#7fefda" : gold);
				}
				rect(x - 6, y, 12, 1, cream);
			}
		}
	}
	function frame(
		light,
		minute,
		weather,
		time,
		month = new Date().getMonth(),
		age = -1,
		sceneTime = time,
		still = false,
	) {
		season = Math.floor(((month + 10) % 12) / 3);
		const code = weather?.code ?? -1,
			id = `${canvas.width}/${canvas.height}/${minute}/${code}/${season}`;
		if (id !== key) {
			key = id;
			w = base.width = front.width = canvas.width;
			h = base.height = front.height = canvas.height;
			offset = h - 96;
			night = light.shade > 0.58;
			fog = code === 45 || code === 48;
			storm = code >= 51;
			snow = [71, 73, 75, 77, 85, 86].includes(code);
			landscape(light);
		} else if (Math.floor(time * 18) === painted && voyage?.state === "idle" && !lastActive) return;
		lastActive = voyage?.state !== "idle";
		painted = Math.floor(time * 18);
		c = main;
		c.drawImage(base, 0, 0);
		if (night) {
			for (let j = 0; j < 16; j++) {
				if (Math.sin(time * 2 + j) > 0.3)
					rect(8 + ((j * 83) % (w - 16)), ((j * 37) % (offset + 20)) - offset + 3, 1, 1, cream);
			}
			const star = (time * 58) % (w * 4);
			if (star < w)
				for (let i = 0; i < 10; i++)
					rect(star - i, 5 + star * 0.06 - i * 0.06 - offset * 0.6, 1, 1, i < 3 ? cream : "#ffffff68");
		} else {
			for (let j = 0; j < 7; j++) {
				const a = ((j * 113 + time * (1.5 + j * 0.25)) % (w + 60)) - 45,
					b = 4 + ((j * 27) % (offset + 18)) - offset;
				rect(a, b, 34, 2, "#ffffff93");
				rect(a + 7, b - 2, 18, 2, "#ffffffa5");
				rect(a + 10, b - 4, 9, 2, "#fffae7bf");
			}
			for (let j = 0; j < 4; j++) {
				const a = ((time * 14 + j * 11) % (w + 70)) - 36,
					b = 20 + Math.sin(time * 0.8 + j) * 3 - offset * 0.15;
				rect(a, b, 2, 1, ink);
				rect(a + 2, b + Math.sign(Math.sin(time * 6 + j)), 2, 1, ink);
				rect(a - 2, b + Math.sign(Math.sin(time * 6 + j)), 2, 1, ink);
			}
		}
		town(minute, time);
		train(time);
		for (let j = 0; j < 30; j++)
			rect(
				(j * 73 + time * 3) % w,
				66 + ((j * 7) % 16),
				3 + Math.sin(time * 2 + j) * 2,
				1,
				j % 3 ? "#b9eaf999" : "#ffdd8dbc",
			);
		const boat = w - ((time * 7 + w * 0.55) % (w + 50));
		rect(boat, 76, 21, 2, ink);
		rect(boat + 3, 78, 15, 1, "#ab543e");
		rect(boat + 6, 71, 9, 5, "#713d3e");
		rect(boat + 7, 72, 6, 3, gold);
		rect(boat + 4, 70, 13, 2, ink);
		rect(boat + 20, 79, 9 + Math.sin(time * 4) * 3, 1, "#c4fff6");
		occasion(age);
		if (voyage) {
			c.save();
			c.translate(0, offset);
			waterfront(c, voyage, sceneTime, still, night);
			c.restore();
		}
		view.drawImage(canvas, 643, offset, 492, 61, 0, 0, 238, 22);
		view.drawImage(canvas, 643, offset + 61, 492, 21, 0, 22, 238, 15);
		view.drawImage(canvas, 643, offset + 81, 492, 12, 0, 37, 238, 5);
		c.drawImage(front, 0, 0);
		for (const x of [510, 957])
			for (let j = 0; j < 6; j++) {
				const v = (time * 7 + j * 6) % 36;
				dot(
					x + Math.sin(v * 0.23 + time) * 3 + v * 0.35,
					48 - v,
					2 + v * 0.13,
					2 + v * 0.09,
					v < 18 ? "#fff6dd59" : "#ffeddb27",
				);
			}
		if (!storm && !fog && season !== 3) {
			for (let j = 0; j < 28; j++) {
				const x = (j * 83 + Math.sin(j + time) * 5 + time * 4) % w,
					y = 48 + ((j * 23 + time * 7) % 47);
				if (season === 1) {
					if (night && Math.sin(time * 2 + j) > 0.15) {
						halo(x, y, 5, "#e6ff8385");
						rect(x, y, 1, 1, "#fffeb1");
					}
				} else {
					rect(x, y, 2, 1, season === 0 ? "#fff0ee" : "#ffba53");
					rect(x + 1, y + 1, 1, 1, season === 0 ? "#ffa5b5" : "#db672d");
				}
			}
		}
		for (let j = lanterns.length - 1; j >= 0; j--) {
			const f = (time - lanterns[j].born) / 9;
			if (f >= 1) {
				lanterns.splice(j, 1);
				continue;
			}
			const x = lanterns[j].x + Math.sin(f * 7) * 9 + f * 18,
				y = lanterns[j].y - (offset + 110) * f,
				d = Math.round(4 - 3 * f);
			halo(x, y, 5 * d, "#ffa83caa");
			rect(x - d, y - d, d * 2 + 1, d * 2 + 2, "#ed6334");
			rect(x - d + 1, y - d + 1, d * 2 - 1, d * 2, gold);
			rect(x - 1, y + d, 3, 1, cream);
		}
		if (storm)
			for (let i = 0; i < w * 0.38; i++) {
				const y = ((i * 79 + time * (snow ? 12 : 86)) % h) - offset;
				rect(
					(i * 47 + w - y * 0.2 + Math.sin(time + i) * 2) % w,
					y,
					1,
					snow ? 1 : 3,
					snow ? "#fff7dfda" : "#bbe4f28c",
				);
			}
	}
	frame.outlook = outlook;
	frame.release = (fx, fy, time) => {
		if (lanterns.length >= 10) lanterns.shift();
		lanterns.push({ born: time, x: Math.round(fx * w), y: Math.min(69, Math.round(fy * h - offset)) });
	};
	return frame;
}
