// The west reach of the existing river, before the sloped roof hides the water.
export const sails = [
	["柿子橙", "#ff7548", "#bc343f"],
	["薄荷青", "#62ebbe", "#168590"],
	["桔梗紫", "#c39bff", "#7546a4"],
	["向日葵", "#ffdc53", "#d37720"],
];
const ink = "#232239",
	paper = "#fff6d5",
	gold = "#ffcd60";
function brush(c) {
	return (x, y, w, h, color) => {
		c.fillStyle = color;
		c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
	};
}
function boat(r, x, y, color, mark, fold = 2) {
	const [, light, dark] = sails[color];
	const p = (u, v, w, h, k) => r(x + u, y + v, w, h, k);
	if (fold === 0) {
		p(-19, -17, 39, 20, ink);
		p(-18, -16, 37, 18, paper);
		for (let j = -16; j < 18; j += 4) p(j, -8, 2, 1, dark);
		p(-1, -14, 3, 4, light);
		return;
	}
	if (fold === 2) {
		p(-4, -26, 2, 25, ink);
		p(-3, -26, 1, 24, "#b7713d");
		p(-2, -26, 9, 4, dark);
		p(-2, -26, 7, 2, light);
		p(6, -25, 2, 2, ink);
	}
	for (let j = 0; j < 16; j++) {
		const w = 1 + Math.floor(j * 0.92);
		p(-3, -22 + j, w + 2, 1, ink);
		if (j) p(-2, -22 + j, w, 1, light);
		p(-5 - j * 0.64, -20 + j, 1 + j * 0.64, 1, ink);
		if (j > 1) p(-4 - j * 0.64, -20 + j, j * 0.64 - 1, 1, paper);
	}
	if (fold === 2) {
		const patterns = [
			["101", "111", "010"],
			["010", "111", "010"],
			["101", "010", "101"],
		];
		patterns[mark].forEach((line, v) => {
			for (let u = 0; u < 3; u++) if (line[u] === "1") p(u * 2, -13 + v * 2, 2, 2, paper);
		});
	}
	for (let j = 0; j < 8; j++) {
		p(-19 + j, j - 7, 39 - j * 2, 1, ink);
	}
	for (let j = 0; j < 6; j++) {
		p(-17 + j, j - 6, 35 - j * 2, 1, paper);
		p(-16 + j, j - 6, 5 + j * 2, 1, "#e6ae79");
		p(12 - j * 2, j - 6, 5 + j, 1, dark);
	}
	p(-10, -2, 20, 1, light);
}
export function stationery($, launch) {
	const dialog = $("#fold"),
		art = $("#paperBoat"),
		r = brush(art.getContext("2d")),
		next = $("#crease"),
		caption = $("#paperHint");
	let fold = 0,
		color = 0,
		mark = 0;
	function render() {
		r(0, 0, 146, 48, "#173741");
		for (let j = 0; j < 18; j++) {
			r((j * 31) % 146, 38 + (j % 4) * 2, 6, 1, "#438992");
			r((j * 71) % 146, 4 + (j % 5) * 5, 1, 1, gold);
		}
		boat(r, 73, 36, color, mark, fold);
		caption.textContent = [
			"把信纸沿虚线对折，折痕朝向河面。",
			"撑开船底，竖起小小的桅杆。",
			`${sails[color][0]} · ${["心愿", "星光", "花火"][mark]}帆，去点亮西湾的三盏灯。`,
		][fold];
		next.textContent = ["对折", "撑起帆", "放进河里"][fold];
		$("#inks").hidden = fold !== 2;
		$("#pattern").textContent = "换印章";
		$("#inks")
			.querySelectorAll("[data-dye]")
			.forEach((b, j) => {
				b.setAttribute("aria-pressed", String(j === color));
			});
	}
	$("#inks")
		.querySelectorAll("[data-dye]")
		.forEach((b, j) => {
			b.onclick = () => {
				color = j;
				render();
			};
		});
	$("#pattern").onclick = () => {
		mark = (mark + 1) % 3;
		render();
	};
	$("#putAway").onclick = () => dialog.close();
	next.onclick = () => {
		if (fold < 2) {
			fold++;
			render();
			return;
		}
		dialog.close();
		launch(color, mark);
		fold = 0;
	};
	return () => {
		render();
		dialog.showModal();
	};
}
export function paperDesk(c) {
	const r = brush(c);
	r(262, 39, 42, 4, ink);
	for (const x of [264, 299]) r(x, 41, 3, 11, "#7a442d");
	r(261, 34, 44, 6, ink);
	r(262, 35, 42, 3, "#fcbe6b");
	r(263, 38, 40, 1, "#b7623c");
	r(266, 33, 17, 3, paper);
	r(269, 32, 11, 1, "#ffa865");
	r(295, 29, 6, 7, ink);
	r(296, 30, 4, 4, "#64d7ba");
	r(297, 25, 1, 6, gold);
	r(299, 23, 1, 8, "#ef7352");
	c.save();
	c.translate(282, 35);
	c.scale(0.8, 0.8);
	boat(r, 0, 0, 0, 0);
	c.restore();
}
const lights = [54, 120, 194, 266, 310],
	docks = [54, 96, 170, 242, 310];
export function crossing() {
	let state = "idle",
		stop = 0,
		x = docks[0],
		since = 0,
		color = 0,
		mark = 0;
	function launch(dye, stamp) {
		if (state !== "idle") return false;
		color = dye;
		mark = stamp;
		state = "ready";
		stop = 0;
		x = docks[0];
		return true;
	}
	function act(t) {
		if (state === "ready") {
			state = "sailing";
			since = t;
		} else if (state === "tower") {
			state = "festival";
			since = t;
		} else if (state === "celebrate") {
			state = "return";
			since = t;
		} else if (state === "home") {
			state = "idle";
			return "read";
		} else return false;
		return true;
	}
	function tick(t, still) {
		const age = t - since;
		if (state === "sailing") {
			const f = still ? 1 : Math.min(1, age / 2.6);
			x = docks[stop] + (docks[stop + 1] - docks[stop]) * f * f * (3 - 2 * f);
			if (f === 1) {
				stop++;
				state = stop === 3 ? "tower" : "ready";
			}
		} else if (state === "festival") {
			const f = still ? 1 : Math.min(1, age / 2);
			x = docks[3] + (docks[4] - docks[3]) * f;
			if (still || age >= 3) {
				state = "celebrate";
				return "print";
			}
		} else if (state === "return") {
			const f = still ? 1 : Math.min(1, age / 6);
			x = docks[4] + (docks[0] - docks[4]) * f;
			if (f === 1) state = "home";
		}
	}
	function close() {
		state = "idle";
	}
	return {
		launch,
		act,
		tick,
		close,
		get state() {
			return state;
		},
		get stop() {
			return stop;
		},
		get color() {
			return color;
		},
		get mark() {
			return mark;
		},
		get x() {
			return x;
		},
		get since() {
			return since;
		},
		get target() {
			return state === "ready" ? lights[stop + 1] : state === "tower" ? 344 : x;
		},
		get lit() {
			return ["festival", "celebrate", "return", "home"].includes(state);
		},
	};
}
export function waterfront(c, v, t, still, night) {
	const r = brush(c),
		f = still ? 0 : t,
		active = v.state !== "idle",
		lit = v.lit,
		light = lit ? paper : night ? "#ffbe69" : "#99cdd4";
	function halo(x, y, size, col) {
		const g = c.createRadialGradient(x, y, 0, x, y, size);
		g.addColorStop(0, col);
		g.addColorStop(1, "#ffb94c00");
		r(x - size, y - size, size * 2, size * 2, g);
	}
	function sparkle(x, y, k) {
		r(x - 2, y, 5, 1, k);
		r(x, y - 2, 1, 5, k);
	}
	function arrow(x, y) {
		y += Math.sin(f * 4) * 2;
		for (let j = 0; j < 6; j++) {
			r(x - 6 + j, y + j, 13 - j * 2, 2, ink);
			if (j < 4) r(x - 4 + j, y + j, 9 - j * 2, 1, gold);
		}
	}
	// A headland beyond the bridge; moving light plays over the skyline.
	if (lit) {
		const h = 16 + Math.sin(f * 0.85) * 11;
		const ray = c.createLinearGradient(344, 0, 96, 0);
		ray.addColorStop(0, night ? "#ffe89788" : "#fff7a56a");
		ray.addColorStop(1, "#ffe8ae00");
		for (let j = 0; j < 248; j++) {
			const d = j / 248;
			r(344 - j, 28 + d * (h - 28) - d * 12, 1, 1 + d * 24, ray);
		}
	}
	for (let j = 0; j < 9; j++) {
		const w = 14 + j * 2;
		r(344 - w, 61 + j, w * 2, 1, ink);
		r(345 - w, 61 + j, w * 2 - 3, 1, j < 3 ? "#5c9a68" : "#46516a");
	}
	for (let j = 0; j < 31; j++) {
		const d = 6 + Math.floor(j / 8);
		r(344 - d, 33 + j, 2 * d + 1, 1, ink);
		r(345 - d, 33 + j, 2 * d - 1, 1, j % 16 < 8 ? "#fbebc2" : "#ee6747");
		r(344 + d - 4, 33 + j, 4, 1, j % 16 < 8 ? "#c8a895" : "#ad3e40");
	}
	r(341, 55, 6, 9, ink);
	r(342, 56, 4, 8, "#88403a");
	r(342, 44, 4, 5, ink);
	r(343, 45, 2, 3, gold);
	r(333, 33, 23, 3, ink);
	r(335, 24, 19, 10, ink);
	r(337, 25, 15, 7, light);
	for (const j of [339, 349]) r(j, 25, 1, 7, "#864239");
	r(344, 11, 1, 8, ink);
	r(345, 12, 7, 3, "#f04f38");
	for (let j = 0; j < 7; j++) {
		r(343 - j * 1.5, 17 + j, 3 + 3 * j, 1, ink);
		if (j) r(345 - j * 1.5, 17 + j, 3 * j - 1, 1, "#e05141");
	}
	if (lit || night) halo(344, 28, lit ? 34 : 13, "#ffce63db");
	if (lit) sparkle(344, 28, paper);
	for (let i = 0; i < 5; i++)
		r(337 + Math.sin(f * 3 + i) * 4, 71 + i * 2, 14 - i * 2, 1, i % 2 ? "#f49165" : "#ffdb928b");
	if (!active) return;
	if (v.state === "festival" || v.state === "celebrate") fireworks(r, halo, v, t, still);
	visitors(r, v, f, still);
	for (let j = 1; j <= 3; j++) {
		const x = lights[j],
			y = 67 + Math.sin(f * 2 + j),
			on = j <= v.stop,
			focus = v.state === "ready" && j === v.stop + 1,
			col = ["", "#ff804d", "#66efd0", "#ffc25a"][j];
		r(x - 8, y + 5, 17, 3, ink);
		r(x - 6, y + 5, 13, 1, col);
		r(x - 4, y - 8, 9, 14, ink);
		r(x - 3, y - 6, 7, 8, on ? col : "#426175");
		r(x - 5, y - 7, 11, 2, ink);
		r(x - 2, y - 10, 5, 2, gold);
		r(x - 1, y - 4, 3, 5, on ? paper : col);
		if (on || focus) {
			halo(x, y - 3, 16, on ? "#ffe688ce" : "#ffae3880");
			for (let a = 0; a < 3; a++) r(x - 4 + Math.sin(a + f * 3) * 2, y + 9 + a * 2, 8 - a, 1, col);
		}
		if (focus) arrow(x, 43);
	}
	if (v.state === "tower") arrow(320, 24);
	const x = v.x,
		y = 80 + Math.sin(f * 3);
	if (!still && ["sailing", "return", "festival"].includes(v.state))
		for (let i = 0; i < 8; i++)
			r(x + (v.state === "return" ? 1 : -1) * (15 + i * 3), y + Math.sin(f * 6 + i) * 2, 3, 1, "#bcfff9");
	c.save();
	c.translate(Math.round(x), Math.round(y));
	c.scale(v.state === "return" ? -1 : 1, 1);
	boat(r, 0, 0, v.color, v.mark);
	c.restore();
	if (v.state === "return" || v.state === "home") {
		r(x - 8, y - 15, 17, 11, ink);
		r(x - 7, y - 14, 15, 9, paper);
		for (let i = 0; i < 7; i++) r(x - 6 + i, y - 14 + i * 0.6, 13 - i * 2, 1, "#e8ab72");
		r(x - 1, y - 11, 3, 3, "#ed484b");
	}
	for (let j = 0; j < 3; j++)
		r(x - 9 + Math.sin(f * 3 + j) * 3, y + 1 + j * 2, 16 - 3 * j, 1, j === 1 ? sails[v.color][1] : paper);
}

// Each seal has its own silhouette. A still scene keeps the fully open blossoms.
function fireworks(r, halo, v, t, still) {
	const age = t - v.since;
	if (!still && age > 12) return;
	const centers = [
		[79, 30, 17],
		[175, 23, 22],
		[276, 30, 17],
	];
	for (const [n, [x, y, radius]] of centers.entries()) {
		const a = still ? 1.4 : age - [1.33, 1.68, 1.46][n];
		if (a < 0) continue;
		const u = a % 3.8;
		if (u > 2.8) continue;
		const color = [gold, sails[v.color][1], "#ff88a5"][n];
		if (u < 0.55) {
			for (let j = 0; j < 6; j++) r(x, y + (1 - u / 0.55) * (68 - y) + j * 2, 1, 2, j === 0 ? paper : gold);
			continue;
		}
		const z = Math.min(1, (u - 0.55) * 1.35),
			size = radius * z * (2 - z),
			fall = Math.max(0, u - 1.5) ** 2 * 8;
		halo(x, y, size + 3, `${color}64`);
		for (let j = 0; j < 58; j++) {
			if (u > 2 && j % 4 < (u - 2) * 5) continue;
			const b = (j * Math.PI * 2) / 58;
			let dx = Math.sin(b),
				dy = -Math.cos(b);
			if (n === 1 && v.mark === 0) {
				dx = dx ** 3;
				dy = -(13 * Math.cos(b) - 5 * Math.cos(2 * b) - 2 * Math.cos(3 * b) - Math.cos(4 * b)) / 17;
			} else if (n === 1) {
				const q = v.mark === 1 ? 0.7 + 0.3 * Math.cos(5 * b) : 0.74 + 0.26 * Math.cos(8 * b);
				dx *= q;
				dy *= q;
			} else if (j % 2) {
				dx *= 0.64;
				dy *= 0.64;
			}
			const X = x + size * dx,
				Y = y + size * dy + fall;
			r(X, Y, 2, 2, `${ink}66`);
			r(X, Y, 1 + (j % 3 === 0), 1 + (j % 5 === 0), j % 3 ? color : paper);
			if (j % 6 === 0) r(x + size * dx * 0.5, y + size * dy * 0.5 + fall, 1, 2, paper);
		}
		for (let j = 0; j < 5; j++) r(x - 6 + Math.sin(j * 4 + u * 5) * 6, 70 + j * 2, 15 - j * 2, 1, `${color}af`);
	}
}
function visitors(r, v, f, still) {
	if (v.stop >= 1) {
		const a = still ? 0.5 : (f % 3) / 3,
			x = 73 + a * 38,
			y = 77 - Math.sin(a * Math.PI) * 15;
		r(x - 5, y - 2, 11, 5, ink);
		r(x - 4, y - 2, 9, 4, "#ff8039");
		r(x - 2, y - 3, 3, 6, paper);
		r(x + 3, y - 1, 1, 1, ink);
		r(x - 8, y - 3, 3, 6, gold);
		r(x - 6, y - 1, 2, 2, "#ff6c38");
		for (let j = 0; j < 3; j++) r(x - 10 - j * 3, y + j * 3, 2, 1, paper);
	}
	if (v.stop >= 2) {
		for (let j = 0; j < 3; j++) {
			const x = 151 + Math.sin(f * 0.5 + j) * 19,
				y = 42 + j * 4 + Math.sin(f * 3 + j) * 2;
			r(x - 4, y, 9, 2, ink);
			r(x - 3, y, 7, 1, paper);
			r(x + 4, y, 3, 1, gold);
			for (let d = 0; d < 5; d++) r(x - 2 - d, y - 1 - d * Math.sin(f * 5 + j), 3, 2, paper);
		}
	}
	if (v.stop >= 3)
		for (let j = 0; j < 15; j++) {
			const a = (f * 0.17 + j / 15) % 1;
			r(208 + ((j * 17) % 48), 71 - a * 25, 2, 2, j % 3 ? gold : paper);
		}
}
