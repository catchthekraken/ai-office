// A crossing belongs to a walker, not to a proximity sensor. The gallery
// runs along y=-52 (-40 in the west), just outside the six thresholds.
export function bedrooms(map, say) {
	const daytime = [0.46, 0.46, 0, 1, 0.46, 0];
	const leaves = [162, ...map.beds.map(([x]) => x)].map((x, i) => ({
		x,
		y: i ? -54 : -46,
		rest: daytime[i],
		angle: daytime[i],
		active: new Map(),
		litUntil: 0,
	}));
	const own = leaves[0];

	function toggle() {
		own.rest = own.rest === 0 ? 0.46 : own.rest === 1 ? 0 : 1;
		return own.rest === 0
			? "河景房 · 关好门了，年糕会在外面等。"
			: own.rest === 1
				? "河景房 · 门敞开了。"
				: "河景房 · 留条缝，年糕可以钻进来。";
	}
	function release(p) {
		for (const d of leaves) d.active.delete(p);
		p.handle = null;
	}
	function step(p, x, y, t) {
		if (p.y >= 0 || p.y < -90) return false;
		for (const d of leaves) {
			const a = d.active.get(p);
			if (a) {
				if (a.scratch) {
					if (own.rest !== 0) {
						release(p);
						return false;
					}
					if (t - a.start < 2.6) return true;
					p.path = [];
					p.retry = 0;
					p.until = t + 1;
					release(p);
					return true;
				}
				if (t < a.ready) return true;
				p.handle = null;
				const beyond = (p.y - d.y) * a.sign;
				if (beyond >= 7 || (beyond > 0 && y === p.y)) {
					if (d.rest < 1 && !p.pet) {
						a.close ??= t;
						if (t - a.close < 0.47) {
							p.handle = { back: a.sign > 0, dir: Math.sign(d.x - p.x) || 1 };
							return true;
						}
					}
					release(p);
				} else if (t - a.start > 3.5) release(p);
				return false;
			}
		}
		if (y === p.y) return false;
		for (const d of leaves) {
			const sign = Math.sign(y - p.y);
			const crossing = sign < 0 ? p.y >= d.y && y < d.y : p.y < d.y && y >= d.y;
			if (!crossing || Math.abs(p.y - d.y) > 13) continue;
			const cross = p.x + ((x - p.x) * (d.y - p.y)) / (y - p.y);
			if (Math.abs(cross - d.x) > 23) continue;
			if (d === own && sign < 0 && !p.owner && !p.pet) {
				p.path = [];
				p.retry = 0;
				return true;
			}
			const scratch = p.pet && d === own && sign < 0 && own.rest === 0;
			if (scratch) say("年糕在门外挠了两下。点河景房的门，给它留条缝吧。");
			if ((p.pet && d.rest > 0) || d.rest === 1) {
				if (d.angle < d.rest - 0.05) return true;
				return false;
			}
			d.active.set(p, { sign, start: t, ready: t + (p.pet ? 0.25 : 0.66), scratch });
			if (!p.pet) p.handle = { back: sign < 0, dir: Math.sign(d.x - p.x) || 1 };
			return true;
		}
		return false;
	}
	function update(actors, t, dt, night, still) {
		for (const [j, d] of leaves.entries()) {
			if (j) {
				const resident = actors.find((p) => p.i === j - 1);
				const inBed = resident?.trip?.destination === "bed" && resident.trip.arrived != null;
				d.rest = night || inBed ? 0 : daytime[j];
				if (inBed) d.litUntil = resident.trip.arrived + 3.5;
			}
			let target = d.rest;
			for (const [p, a] of d.active) {
				if (!actors.includes(p) || !p.path.length || t - a.start > 4) {
					release(p);
					continue;
				}
				if (!a.scratch && t >= a.start + (p.pet ? 0 : 0.22) && (!a.close || t - a.close < 0.12))
					target = Math.max(target, p.pet ? 0.48 : 1);
			}
			d.angle = still ? target : d.angle + Math.max(-dt * 2.5, Math.min(dt * 2.5, target - d.angle));
		}
	}
	return { leaves, step, release, update, toggle };
}
