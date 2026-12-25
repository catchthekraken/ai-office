// Each room gets a different silhouette rather than just a different bedspread.
export function interiors({ r, oval, tile, haze, pot, rug }) {
	const ink = "#342435",
		oak = "#93593b",
		gold = "#ecb56c",
		ivory = "#fff1cf";
	const beam = (x, y, w, h) => tile(x, y, w, h, ink, oak, gold);
	let open = false,
		fan = false;

	// Recessed bay fronts with angled jambs. Raised bays project over the corridor,
	// but their doorways still lead to the same shared walkable gallery.
	const depths = [-7, 3, -4, 6, -7];
	function rooms(map) {
		// Side faces are eight pixels deep; cast their shadows onto the floor plane.
		for (const [x, y, h] of [
			[551, 2, 145],
			[751, 2, 137],
			[999, 1, 142],
			[550, 222, 85],
			[751, 220, 88],
			[999, 215, 38],
			[1243, 92, 169],
			[1417, 88, 115],
		]) {
			for (let j = 0; j < 10; j++) {
				r(x - j, y + j, 1, h, "#493043");
				r(x + 7 + j, y + j, 1, h, "#311d3240");
				r(x - j, y + j, 1, 6, "#cf8552");
				r(x - j, y + h + j - 6, 1, 6, "#683f33");
			}
			tile(x - 9, y + 8, 8, h, ink, oak, gold);
		}
		for (const x of [560, 766, 1010, 1250]) for (let j = 0; j < 18; j++) r(x + j, 1 + j, 1, 124 - j, "#20132830");
		for (const [x, y, w] of [
			[568, 135, 173],
			[778, 109, 70],
			[888, 135, 97],
			[417, 282, 110],
			[1011, 244, 64],
		])
			for (let j = 0; j < 9; j++) r(x + j, y + j, w, 1, "#2e162936");
		for (const [i, [x]] of map.beds.entries()) {
			const u = 368 + i * 128;
			const tone = ["#467368", "#794355", "#825981", "#426887", "#a95d46"][i];
			if (i === 0) {
				// Workshop loft, peg rail and tools.
				beam(u + 8, -176, 110, 6);
				for (let k = 0; k < 6; k++) {
					const a = u + 59 + k * 5;
					r(a, -170, 1, 12 + (k % 3) * 4, gold);
					r(a - 1, -163, 3, 7, k % 2 ? "#7694a3" : ivory);
				}
				beam(x + 21, -114, 23, 24);
				for (let j = 0; j < 3; j++) tile(x + 23, -112 + j * 7, 19, 7, ink, tone, gold);
			} else if (i === 1) {
				// Pitched acoustic canopy and LP crates.
				for (let j = -31; j <= 31; j++) r(x + j, -180 + Math.abs(j) * 0.53, 1, 5, oak);
				for (let j = 0; j < 5; j++)
					tile(x + 22 + j * 3, -102 - (j % 3) * 3, 5, 15, ink, [tone, ivory, gold][j % 3], gold);
				beam(x + 20, -94, 22, 10);
			} else if (i === 2) {
				// Painted pennants and drying sketches.
				for (let j = 0; j < 50; j++) r(x + 13 + j, -166 + Math.sin(j * 0.065) * 6, 1, 1, ink);
				for (let j = 0; j < 3; j++) {
					const a = x + 17 + j * 15;
					tile(a, -163 + (j % 2) * 4, 13, 16, ink, ivory, gold);
					oval(a + 6, -155 + (j % 2) * 4, 4, 3, [tone, "#78959a", "#e5925a"][j]);
					r(a + 5, -166 + (j % 2) * 4, 2, 5, oak);
				}
			} else if (i === 3) {
				// Curved porthole wall and a planted aquarium.
				tile(x + 21, -135, 24, 39, ink, "#22536b", "#8ac9ca");
				for (let j = 0; j < 6; j++) {
					r(x + 23 + j * 3, -108 + (j % 3) * 2, 2, 10, "#63b49a");
					r(x + 24 + ((j * 7) % 18), -130 + j * 3, 1, 2, ivory);
				}
				beam(x + 20, -98, 26, 8);
			} else {
				// Book-lined four poster and writing ledge.
				for (const d of [-1, 1]) beam(x + 22 * d, -165, 4, 81);
				beam(x - 23, -168, 50, 7);
				for (let j = 0; j < 3; j++) {
					tile(x + 31, -119 + j * 10, 20, 10, ink, ivory, gold);
					r(x + 32, -116 + j * 10, 16, 1, oak);
				}
			}
			const drop = depths[i];
			for (const a of [u, u + 120]) {
				beam(a, -92, 7, 40 + drop);
				for (let n = 0; n < 9; n++) r(a + n, -54 + drop + n * 0.55, 7, 2, "#29182c70");
			}
			for (let j = 0; j < 9; j++) {
				const u0 = u + j * 0.62;
				r(u0, -183 + j, 126, 1, j === 0 ? gold : j < 6 ? "#572f35" : "#331e34");
				r(u0, -174 + j, 120, 1, "#210f2524");
			}
			for (const d of [-1, 1]) for (let j = 0; j < 10; j++) r(u + 60 + d * (50 - j * 1.3), -175 + j, 4, 2, oak);
			for (let j = 0; j < 7; j++) r(u + 4 + j, -52 + drop + j, 119, 1, "#32182937");

			const left = x - u > 48 ? u + 9 : u + 69;
			tile(left, -73 + drop, 46, 20, ink, tone, gold);
			for (let j = 0; j < 6; j++) r(left + 4 + j * 7, -69 + drop, 2, 12, oak);
		}
		// An operable glass roof, upholstered seats, low lamps and a billiard runner.
		for (let j = 0; j < 4; j++) {
			const x = 210 + 35 * j;
			tile(x, -182, 35, 29, ink, "#69879b", ivory);
			for (let k = 0; k < 14; k++) r(x + 4 + k, -160 - k, 5, 1, "#cbe8e4");
		}
		for (let j = 0; j < 12; j++) {
			const x = 566 + 36 * j;
			tile(x, 177, 36, 17, ink, "#78a3a9", ivory);
			for (let k = 0; k < 13; k++) r(x + 10 + k, 191 - k, 8, 1, "#a6d5d3");
		}
		rug(784, 118, 198, 37, "#67455a", "#bb956c");
		for (const x of [865, 960]) {
			oval(x, 125, 13, 6, ink);
			oval(x, 121, 12, 6, "#ae6550");
			r(x - 9, 126, 3, 6, oak);
			r(x + 7, 126, 3, 6, oak);
		}
		pot(873, 120, 0.75);
		beam(1034, 181, 37, 7);
		for (let i = 0; i < 8; i++) r(1040 - i, 185 + i, 24 + i * 2, 1, "#566472");
		r(1032, 193, 40, 3, gold);
		for (const x of [422, 536]) {
			r(x, 68, 3, 40, ink);
			oval(x + 1, 108, 7, 3, oak);
			for (let j = 0; j < 13; j++) r(x - 5 - j * 0.4, 59 + j, 13 + j * 0.8, 1, j % 3 ? ivory : gold);
		}
		// Woven cat tower in the unused strip beside the laundry.
		for (const x of [1589, 1615]) {
			beam(x - 2, 84, 11, 161);
			for (let j = 0; j < 40; j++) r(x, 84 + 4 * j, 6, 2, gold);
		}
		for (const [j, x] of [1608, 1586, 1606, 1586, 1576].entries()) beam(x - 16, 233 - j * 38, 33, 6);
		tile(1582, 197, 40, 35, ink, "#be7846", gold);
		oval(1602, 215, 12, 12, ink);
		r(1581, 229, 42, 4, gold);
		r(1621, 158, 1, 21, oak);
		oval(1621, 180, 4, 5, "#d85248");
		for (const x of [1476, 1498]) {
			oval(x, 257, 10, 5, ink);
			oval(x, 255, 9, 4, ivory);
			oval(x, 255, 7, 3, x === 1476 ? "#b56e31" : "#5793ab");
		}
		tile(1490, 232, 16, 19, ink, "#84c5d9", ivory);
		r(1493, 236, 9, 2, ivory);
	}
	function action(which) {
		if (which === "skylight") {
			open = !open;
			return open ? "天窗打开了。" : "天窗合上了。";
		}
		fan = !fan;
		return fan ? "花房天窗推开了。" : "花房天窗合上了。";
	}
	function animate(c, vista, map, actors, t, dt, night, still) {
		for (const [i, [x]] of map.beds.entries()) {
			const v = -124 + Math.sin(t * 2) * 5;
			if (i === 3) {
				oval(x + 32 + Math.sin(t) * 5, v, 4, 2, "#fdb35a");
				r(x + 35 + Math.sin(t) * 5, v - 1, 1, 1, ink);
			}
		}
		if (open) c.drawImage(vista, 14, vista.height - 96, 141, 28, 210, -182, 141, 28);
		if (fan) for (let j = 0; j < 12; j++) r(568 + j * 36, 179, 31, 12, night ? "#293756" : "#bedfe8");
		if (!night) {
			for (let j = 0; j < 56; j++) {
				r(590 + j * 6, 196, 2, 99, fan ? "#ffeba324" : "#fff9ad0f");
			}
		}
		map.doors.update(actors, t, dt, night, still);
		for (const [j, d] of map.doors.leaves.entries()) {
			const x = d.x,
				y = j === 0 ? -45 : -54 + depths[j - 1],
				a = d.angle,
				lit = night && t < d.litUntil;
			// A single walnut leaf pivots on two fixed brass hinges. Its free
			// edge recedes into the room, rather than sliding through a wall.
			const width = Math.round(42 * Math.cos(a * 1.42)),
				rise = Math.round(12 * Math.sin(a * 1.42));
			for (const u of [x - 24, x + 21]) beam(u, y - 25, 4, 27);
			r(x - 21, y, 42, 2, ink);
			if (lit) {
				r(x - 20, y, 40, 2, "#ffcf79");
				haze(x, y + 3, 17, "#ffad484d");
			}
			for (let k = 0; k < width; k++) {
				const u = x - 21 + k,
					v = y - 24 - Math.round((rise * k) / width),
					edge = k === 0 || k === width - 1;
				r(u, v, 1, 25, edge ? ink : "#743d31");
				if (edge) continue;
				r(u, v + 1, 1, 1, gold);
				r(u, v + 3, 1, 19, "#a45f42");
				if (k > width * 0.1 && k < width * 0.9) {
					for (const h of [4, 14]) {
						r(u, v + h, 1, 8, "#5e342f");
						r(u, v + h + 1, 1, 6, j === 0 ? "#913d43" : "#884937");
						r(u, v + h + 7, 1, 1, "#d18b51");
					}
				}
			}
			for (const h of [5, 18]) r(x - 22, y - 24 + h, 4, 3, gold);
			const knob = x - 21 + Math.round(width * 0.86),
				v = y - 12 - Math.round(rise * 0.86);
			oval(knob, v, 3, 3, ink);
			oval(knob, v, 2, 2, gold);
			r(knob - 1, v - 1, 2, 1, ivory);
			if (!j && width > 16) {
				const u = x - 21 + Math.round(width / 2);
				r(u - 3, v, 7, 2, gold);
				r(u - 2, v + 2, 5, 1, gold);
				r(u, v + 3, 1, 1, gold);
			}
		}
	}
	function sunroom(light, t, overcast) {
		if (overcast || light.shade > 0.55) return;
		const dx = light.slope,
			late = dx > 0.36;
		for (const [x, y, w, h] of [
			[569, 196, 71, 100],
			[823, 196, 99, 106],
			[1262, 368, 91, 111],
			[1396, 368, 76, 108],
			[54, -110, 72, 55],
			[1290, -44, 97, 107],
		]) {
			for (let j = 0; j < h; j += 2) {
				const u = x + j * dx;
				const opacity = (1 - j / h) * (late ? 0.26 : 0.14);
				r(u, y + j, w, 2, `rgba(255,210,125,${opacity})`);
				if (j > h * 0.54)
					for (let k = 0; k < 3; k++) r(u + (k * w) / 3, y + j, w / 3 - 4, 2, late ? "#ffc36c28" : "#fff6cf15");
			}
			for (let j = 0; j < 10; j++) {
				const v = (j * 13 + t * 2) % h;
				r(x + v * dx + ((j * 23) % w) + 3 * Math.cos(t + j), y + v, 1, 1, "#fff5cfb5");
			}
		}
	}
	function foreground(p) {
		if (p.y > -45 || p.y < -105) return;
		for (const [i, d] of depths.entries()) {
			const x = 368 + i * 128,
				y = -52 + d;
			if (p.y > y + 1 || p.x < x - 16 || p.x > x + 144) continue;
			for (const a of [x, x + 120]) if (Math.abs(p.x - a) < 23) beam(a, -92, 7, 40 + d);
		}
	}
	function lights(c, actors, t, shade) {
		if (!shade) return;
		c.save();
		c.globalAlpha = shade;
		for (const [x, y, w, h] of [
			[1250, 82, 167, 136],
			[1420, 82, 136, 136],
			[1250, 220, 303, 96],
			[1250, -161, 302, 231],
			[766, 0, 230, 160],
			[562, 178, 440, 133],
			[1020, 175, 208, 132],
		]) {
			if (!actors.some((p) => p.x >= x - 12 && p.x <= x + w + 8 && p.y >= y && p.y <= y + h + 15))
				r(x, y, w, h, "#17183448");
		}
		c.globalCompositeOperation = "screen";
		for (const [x, y, w, h] of [
			[1280, 91, 130, 111],
			[1434, 91, 121, 113],
			[1250, 222, 303, 85],
			[1254, -162, 296, 223],
			[780, 8, 213, 165],
			[566, 8, 177, 160],
			[1015, 195, 215, 108],
			[430, 5, 115, 184],
		])
			if (actors.some((p) => p.x > x - 12 && p.x < x + w + 12 && p.y > y - 8 && p.y < y + h + 12))
				haze(x + w / 2, y + h * 0.64, w * 0.7, "#ffab4f91");
		for (let j = 0; j < 30; j++) r(83 + j * 2, -128 + j, 58, 1, "#b9d5ff26");
		for (let j = 0; j < 23; j++)
			oval(
				655,
				95 + j * 2,
				11 + j * 1.65,
				2,
				`rgba(255,126,44,${(0.12 + 0.04 * Math.sin(t * 4 + j)) * (1 - j / 23)})`,
			);
		haze(655, 72, 85, "#ff803779");
		c.restore();
	}
	return {
		rooms,
		sunroom,
		foreground,
		action,
		animate,
		lights,
		closeGlass() {
			fan = false;
		},
	};
}
