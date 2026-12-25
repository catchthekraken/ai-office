// One crop lives for the duration of this visit. Only scene time advances it.
export function berryPatch() {
	let stage = "empty",
		watered = -100,
		carrier = null,
		started = -100,
		sharedAt = -100;
	function tend(t) {
		if (stage === "empty") {
			stage = "seed";
			return "草莓种好了。再点花畦或蓝水壶浇水。";
		}
		if (stage === "seed") {
			watered = t;
			stage = "growing";
			return "土喝饱了，等白花开成红草莓吧。";
		}
		if (stage === "growing") return "还在长呢，不用再浇水。";
		return null;
	}
	function grow(t) {
		if (stage === "growing" && t - watered >= 8) {
			stage = "ripe";
			return true;
		}
		return false;
	}
	function collect(p) {
		if (stage !== "ripe") return false;
		carrier = p;
		stage = p ? "collecting" : "basket";
		return true;
	}
	function transport(p, t, route) {
		if (!carrier || carrier !== p) return;
		if (!p.trip) {
			stage = "ripe";
			carrier = null;
			return "retry";
		}
		if (p.trip.arrived == null || t - p.trip.arrived < 0.8) return;
		if (stage === "collecting") {
			stage = "carrying";
			p.trip = { destination: "deliver", goal: p.map.delivery, arrived: null, deadline: t + 60 };
			route(p, p.trip.goal);
			return "picked";
		}
		stage = "basket";
		carrier = null;
		return "delivered";
	}
	function bake(t) {
		if (stage !== "basket") return false;
		started = t;
		stage = "baking";
		return true;
	}
	function finish(t) {
		if (stage === "baking" && t - started >= 5) {
			stage = "tart";
			return true;
		}
		return false;
	}
	function ring() {
		if (stage !== "tart") return false;
		stage = "waiting";
		return true;
	}
	function serve(t, event, still) {
		if (stage !== "waiting" || (!still && (!event?.supper || event.begin == null))) return false;
		if (event?.supper) {
			event.tea = true;
			event.until = Math.max(event.until, t + 15);
		}
		stage = "party";
		sharedAt = t;
		return true;
	}
	function taste(t) {
		if (stage !== "party" || t - sharedAt < 3) return false;
		stage = "empty";
		return true;
	}
	return {
		ring,
		serve,
		taste,
		get sharedAt() {
			return sharedAt;
		},
		collect,
		transport,
		bake,
		finish,
		get carrier() {
			return carrier;
		},
		get started() {
			return started;
		},
		get stage() {
			return stage;
		},
		get watered() {
			return watered;
		},
		tend,
		grow,
	};
}
export function gardenArt({ r, tile, oval, haze, shadow }) {
	const ink = "#352838",
		gold = "#ffca69",
		cream = "#fffad4",
		leaf = "#478746";
	function berry(x, y, ripe = true) {
		const body = ripe ? "#ec4043" : "#ffc790";
		r(x - 4, y - 3, 9, 6, "#702536");
		r(x - 3, y + 3, 7, 2, "#702536");
		r(x - 2, y + 5, 5, 1, "#702536");
		r(x - 3, y - 2, 7, 5, body);
		r(x - 2, y + 3, 5, 1, body);
		r(x - 1, y + 4, 3, 1, body);
		r(x - 2, y - 1, 2, 2, cream);
		r(x + 2, y, 1, 1, gold);
		r(x, y + 2, 1, 1, gold);
		r(x - 3, y - 4, 7, 2, leaf);
		r(x - 1, y - 5, 2, 4, "#9dcc55");
	}
	function basket(x, y) {
		oval(x, y - 6, 11, 10, ink);
		oval(x, y - 6, 9, 9, "#d59345");
		oval(x, y - 6, 8, 8, "#743e32");
		for (const j of [-1, 1, 0]) berry(x + j * 7, y - 6 - Math.abs(j) * 2);
		tile(x - 12, y - 3, 25, 11, ink, "#b66736", gold);
		for (let j = -9; j <= 9; j += 6) {
			r(x + j, y, 3, 2, gold);
			r(x + j + 2, y + 3, 3, 2, "#edac5a");
		}
		r(x - 13, y - 3, 27, 2, "#ffd186");
	}
	function plot(patch, t, night, still) {
		const f = still ? 0 : t,
			age = t - patch.watered;
		const s = patch.stage,
			loaded = s === "ripe" || s === "collecting",
			wet = s === "growing";
		shadow(696, 290, 43, 6);
		for (let row = 0; row < 2; row++) {
			const a = 658 + row * 5,
				y = 248 + row * 21;
			tile(a, y, 70, 24, ink, "#b35b33", gold);
			tile(a + 2, y + 2, 66, 11, "#804036", wet ? "#442737" : "#6e3934", "#d9864b");
			r(a - 1, y + 13, 72, 3, "#ee9a56");
			r(a, y + 17, 70, 1, "#763536");
			for (let j = 4; j < 69; j += 15) {
				r(a + j, y + 18, 2, 4, ink);
				r(a + j, y + 18, 1, 1, gold);
			}
			for (let j = 0; j < 3; j++) {
				const x = a + 12 + 22 * j,
					v = y + 7;
				oval(x, v, 7, 3, "#412431");
				if (s === "empty") {
					r(x - 2, v - 1, 4, 2, "#ecb86a");
					continue;
				}
				const high = loaded ? 17 : wet ? Math.min(17, 5 + age * 3) : s === "seed" ? 4 : 9;
				r(x - 1, v - high, 3, high, "#326246");
				for (const d of [-1, 1]) {
					const u = x + 5 * d,
						cy = v - high * 0.55;
					oval(u, cy, 6, 4, "#205345");
					oval(u, cy - 1, 5, 3, leaf);
					r(u - 2, cy - 2, 5, 1, "#a8cf57");
					if (high > 8) {
						oval(u, v - high + 1, 5, 4, "#2e6440");
						oval(u, v - high, 4, 3, "#76b944");
					}
				}
				if (loaded || (wet && age >= 6)) berry(x, v - high + 3, loaded);
				else if (wet && age >= 3) {
					for (const d of [-1, 1]) {
						oval(x + 3 * d, v - high, 2, 2, cream);
						oval(x, v - high + d * 3, 2, 2, cream);
					}
					oval(x, v - high, 2, 2, gold);
				}
				if (loaded && Math.sin(j * 3 + row + f * 3) > 0.4) {
					r(x + 4, v - 23, 5, 1, cream);
					r(x + 6, v - 25, 1, 5, cream);
				}
			}
		}
		// Enamel can, hand-painted sign and a visiting bee.
		tile(652, 215, 20, 21, ink, "#fae2a0", gold);
		r(660, 236, 3, 14, "#90483a");
		berry(661, 224);
		const c = wet && age < 2 && !still ? 722 : 733,
			b = wet && age < 2 && !still ? 223 : 247;
		oval(c + 9, b, 6, 6, ink);
		oval(c + 9, b, 4, 4, "#71c9be");
		tile(c - 8, b - 7, 17, 15, ink, "#268290", "#82ede1");
		r(c - 6, b - 4, 12, 2, "#9be9dd");
		for (let j = 0; j < 10; j++) r(c - 8 - j, b - j, 2, 5, "#27747b");
		r(c - 19, b - 10, 5, 4, cream);
		if (wet && age < 2 && !still)
			for (let j = 0; j < 13; j++) {
				const d = (f * 1.3 + j / 13) % 1;
				r(c - 17 - d * 18, b - 5 + d * d * 34, 2, 3, "#b2fbff");
			}
		if (wet || loaded) {
			const x = 691 + Math.sin(f * 1.3) * 17,
				y = 222 + Math.sin(f * 3) * 3;
			oval(x, y, 4, 3, ink);
			r(x - 3, y - 1, 6, 3, gold);
			r(x, y - 1, 2, 3, ink);
			oval(x - 1, y - 3, 3, 1 + Math.round(Math.sin(f * 15)), cream);
		}
		if (night) haze(696, 252, 47, "#ffd3775f");
	}
	function kitchen(patch, t, still) {
		const f = still ? 0 : t;
		if (patch.stage === "basket") {
			basket(1066, 240);
			haze(1066, 235, 22, "#ffb95673");
			for (let j = 0; j < 3; j++) r(1044 - j * 2, 218 + Math.sin(f * 3) * 2 - j, 2 + j * 2, 2, cream);
		}
		if (patch.stage === "baking") {
			const a = Math.min(1, (t - patch.started) / 5);
			haze(1047, 236, 26, "#ff8824ba");
			oval(1047, 237, 8, 2 + a * 2, "#f6ae55");
			for (let j = -1; j <= 1; j++) oval(1047 + j * 4, 236 - a * 3, 2, 2, "#e43d30");
		}
		const age = t - patch.sharedAt;
		if (patch.stage === "party" || patch.stage === "waiting") {
			for (let j = 0; j < 141; j++) {
				const x = 1091 + j,
					y = 142 + Math.abs(Math.sin((j * Math.PI) / 70)) * 13;
				r(x, y, 1, 2, ink);
				if (j % 14 === 0) {
					for (let v = 0; v < 9; v++)
						r(x - 4 + v / 2, y + 1 + v, 9 - v, 1, ["#fb6559", "#ffe6b5", "#78c699"][(j / 14) % 3]);
					r(x - 1, y, 3, 2, gold);
					haze(x, y, 8, "#ffdc8780");
				}
			}
			for (const x of [1100, 1221])
				for (const d of [-1, 1]) {
					const y = 195 + d * 5 + (still ? 0 : Math.sin(f * 2 + x) * 2);
					r(x + d * 4, y, 1, 213 - y, cream);
					oval(x + d * 4, y, 6, 8, ink);
					oval(x + d * 4, y - 1, 5, 7, d > 0 ? "#eb565d" : "#ffc25c");
					r(x + d * 4 - 3, y - 5, 2, 3, cream);
				}
		}
		if (patch.stage === "tart" || patch.stage === "waiting" || (patch.stage === "party" && age < 2)) {
			oval(1160, 246, 20, 8, ink);
			oval(1160, 245, 20, 8, cream);
			oval(1160, 243, 17, 8, "#aa4629");
			oval(1160, 240, 17, 8, gold);
			oval(1160, 239, 15, 7, cream);
			for (let j = 0; j < 6; j++) {
				const a = (j * Math.PI) / 3;
				berry(1160 + 12 * Math.cos(a), 236 + 5 * Math.sin(a));
			}
			haze(1160, 236, 24, "#ffb87c47");
		}
	}
	function party(patch, t, still) {
		if (patch.stage !== "party") return;
		const age = t - patch.sharedAt;
		if (age >= 2) {
			const progress = still ? 1 : Math.min(1, (age - 2) * 1.6);
			for (const x of [1128, 1160, 1192])
				for (const y of [233, 259]) {
					if (age > 15 && !(x === 1160 && y > 250)) continue;
					const u = 1160 + (x - 1160) * progress * (y > 250 && x !== 1160 ? 0.66 : 1),
						v =
							243 +
							(y - (y > 250 && x !== 1160 ? 5 : 0) - 243 + (x === 1160 ? (y > 250 ? 3 : -3) : 0)) * progress;
					oval(u, v + 1, 7, 3, "#9f472c");
					oval(u, v, 7, 3, gold);
					oval(u, v - 1, 6, 2, cream);
					berry(u, v - 5);
				}
			if (age > 3) {
				const y = 276 + (still ? 0 : Math.sin(t * 3));
				haze(1160, y, 17, "#ffc55d8a");
				r(1157, y - 3, 2, 2, cream);
				r(1161, y - 3, 2, 2, cream);
				r(1158, y - 1, 4, 1, cream);
			}
		}
		if (!still && age < 9)
			for (let j = 0; j < 53; j++) {
				const d = age - (j % 13) * 0.29;
				if (d < 0 || d > 4) continue;
				const x = 1081 + ((j * 53) % 145) + Math.sin(d * 4 + j) * 6,
					y = 140 + d * 32;
				if (x > 1110 && x < 1210 && y > 181 && y < 225) continue;
				r(x, y, 2 + (j % 2), 2, ["#ffd560", "#ff6b69", "#fff4c6", "#82edc8"][j % 4]);
			}
	}
	return { plot, basket, berry, kitchen, party };
}
