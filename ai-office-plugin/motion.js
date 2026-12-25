import { gardenFloor, groundHeight, worldWidth } from "./courtyard.js";
import { eastFloor, outings } from "./grounds.js";
// One source of truth for furniture, walkable space and interaction coordinates.
export function studio(tall = false, west = true) {
	const seats = tall
		? [
				[76, 152],
				[228, 152],
				[76, 272],
				[228, 272],
				[76, 392],
			]
		: [
				[76, 152],
				[204, 176],
				[348, 152],
				[84, 248],
				[224, 284],
			];
	const [width, height] = tall ? [304, 528] : [worldWidth, groundHeight];
	const sofa = tall ? [84, 460] : [480, 108],
		spare = tall ? [228, 392] : [348, 272];
	const desks = [...seats, spare];
	const beds = tall ? [] : seats.map((_, i) => [[404, 554, 660, 812, 916][i], -76]);
	const overlook = [232, -48];
	const bar = tall ? [216, 440] : [480, 180],
		den = [spare[0] + 28, spare[1] + 4];
	const rests = tall
		? [[168, 476], [216, 476], seats[2], [264, 476], seats[4]]
		: [[436, 204], [480, 204], seats[2], [524, 204], seats[4]];
	const landing = tall ? [148, 436] : [416, 136];
	const tour = tall
		? [landing, [152, 296], [96, 184], [244, 188], [152, 304], [152, 416], landing]
		: [landing, [344, 188], [84, 184], [144, 292], [280, 292], [284, 188], landing];
	const [x, y] = sofa;
	const blocks = [
		...desks.map(([a, b]) => [a - 48, b - 49, a + 48, b - 9]),
		[x - 55, y - 27, x + 55, y + 16],
		[x - 34, y + 15, x + 34, y + 43],
	];
	blocks.push([bar[0] - 52, bar[1] - 19, bar[0] + 52, bar[1] + 4]);
	tour.splice(1, 0, den);
	if (!tall) {
		blocks.push(
			[421, 222, 543, 273],
			[460, 274, 526, 287],
			[552, 0, 564, 146],
			[552, 222, 564, 320],
			[752, 0, 764, 138],
			[752, 220, 764, 320],
			[572, 0, 632, 130],
			[680, 0, 741, 130],
			[780, 0, 863, 118],
			[884, 0, 992, 134],
			[560, 194, 608, 215],
			[708, 194, 808, 215],
			[940, 194, 1008, 215],
			[572, 231, 623, 300],
			[656, 243, 738, 292],
			[781, 241, 860, 295],
			[933, 226, 1008, 253],
			[1000, 0, 1007, 143],
			[1000, 193, 1007, 253],
			// Shared lift foyer and corridor. Only the doorway beside the cushion opens into the room.
			[0, -192, 203, -73],
			[44, -192, 57, -42],
			[196, -192, 203, -42],
			[52, -50, 159, -42],
			[177, -50, 203, -42],
			[264, -192, 316, -84],
			[308, -192, 368, -53],
			...beds.map(([u]) => [u - 23, -150, u + 44, -77]),
			...beds.flatMap(([x], i) => {
				const left = 368 + i * 128;
				return [
					[left, -88, x - 20, -53],
					[x + 20, -88, left + 127, -53],
				];
			}),
			...beds.map((_, i) => {
				const u = 368 + i * 128 + (i % 2 ? 19 : 97);
				return [u - 15, -154, u + 15, -70];
			}),
		);
		tour.splice(3, 0, [316, 56]);
		tour.splice(
			4,
			0,
			[576, 176],
			[656, 148],
			[816, 152],
			[900, 220],
			[892, 272],
			[1480, 280],
			[552, 468],
			[1612, 272],
			[1524, 52],
			[872, 164],
			[960, -48],
			[688, -44],
			[344, -36],
			[220, -64],
			[168, -64],
			[900, -44],
			[588, 172],
		);
	}

	return {
		...outings,
		width,
		lift: !tall && west ? { y: 100, rider: null } : null,
		// The centre chair facing the river is kept for the person who lives here.
		dining: [
			[1124, 220],
			[1196, 280],
			[1196, 220],
			[1124, 280],
			[1160, 220],
		],
		guest: [1160, 280],
		nook: [448, 276],
		bedside: [168, -64],
		landingVisit: [164, -24],
		windowSeat: [420, 132],
		range: [1088, 284],
		harvest: [696, 300],
		delivery: [1088, 260],
		skySeats: [overlook, [276, -48]],
		rise: tall ? 0 : 192,
		beds,
		overlook,
		height,
		tall,
		seats,
		bar,
		den,
		sofa,
		desks,
		rests,
		landing,
		tour,
		blocks,
		windows: tall ? [168] : [415],
		balcony: [
			[380, 40],
			[340, 40],
		],
	};
}
export function stairTop(x, upper = false) {
	const step = Math.min(19, Math.max(0, Math.floor((x - 1008) / 8)));
	return upper ? -68 + step * 4 : 148 - step * 4;
}
export function floor(x, y, map) {
	if (!map.tall) {
		if (map.lift && x === 24 && y >= -20 && y <= 100) return true;
		if (y > 304) return gardenFloor(x, y);
		if (x > 1232) return eastFloor(x, y);
		// Enter the dining room through the garden threshold, never through the stair stringer.
		if (x >= 1008 && y >= 192)
			return x <= 1232 && y <= 304 && (x >= 1084 || y >= 256) && !(x >= 1104 && x <= 1216 && y >= 225 && y <= 273);
		if (x >= 1168) return x <= 1232 && y >= 8 && y <= 112;
		if (x >= 1008) {
			const a = stairTop(x),
				b = stairTop(x, true);
			return (y >= a && y <= a + 40) || (y >= b && y <= b + 40);
		}
		if (y < 0)
			return (
				x >= 16 &&
				y >= (x < 368 ? -128 : -84) &&
				y <= -20 &&
				!map.blocks.some(([l, u, r, b]) => x >= l && x <= r && y >= u && y <= b)
			);
	}

	return (
		x >= 16 &&
		x <= map.width - 16 &&
		(y >= 100 ||
			(!map.tall && ((x >= 264 && x <= 296 && y >= 40) || (x >= 264 && x <= 388 && y >= 40 && y <= 60)))) &&
		y <= map.height - 16 &&
		!map.blocks.some(([l, u, r, b]) => x >= l && x <= r && y >= u && y <= b)
	);
}

export function near(x, y, q, p) {
	return q !== p && Math.abs(x - q.x) < (p.pet || q.pet ? 18 : 24) && Math.abs(y - q.y) < (p.pet || q.pet ? 10 : 17);
}
// Furniture is fixed per floor plan. Paint only moving exclusions for each walk.
const routes = new WeakMap();
function routingGrid(map) {
	let grid = routes.get(map);
	if (grid) return grid;
	const stride = Math.ceil(map.width / 4) + 1,
		n = stride * (Math.ceil((map.height + map.rise) / 4) + 1);
	const walkable = new Uint8Array(n);
	for (let k = 0; k < n; k++)
		walkable[k] = floor((k % stride) * 4, Math.floor(k / stride) * 4 - map.rise, map) ? 1 : 0;
	grid = { stride, walkable, came: new Int32Array(n), queue: new Int32Array(n), open: new Uint8Array(n) };
	routes.set(map, grid);
	return grid;
}
export function plan(p, goal, others = []) {
	const { stride, walkable, open, came, queue } = routingGrid(p.map);
	const key = (x, y) => Math.round((y + p.map.rise) / 4) * stride + Math.round(x / 4),
		xy = (k) => [(k % stride) * 4, Math.floor(k / stride) * 4 - p.map.rise];
	const base = key(p.x, p.y),
		end = key(...goal);
	if (!floor(...goal, p.map) || others.some((q) => near(...goal, q, p))) return null;
	open.set(walkable);
	// Avoid the west detour for the east wing and use stairs for the cat.
	if (p.map.lift && !(p.x === 24 && p.y > -20 && p.y < 100) && (p.pet || p.x + goal[0] > 1500)) open[key(24, 40)] = 0;
	for (const q of others) {
		if (q === p || q === p.map.lift?.rider) continue;
		const small = q.pet || p.pet,
			dx = small ? 18 : 24,
			dy = small ? 10 : 17;
		const a = Math.max(0, Math.floor((q.x - dx) / 4) + 1),
			b = Math.min(stride, Math.ceil((q.x + dx) / 4));
		for (
			let y = Math.max(0, Math.floor((q.y + p.map.rise - dy) / 4) + 1);
			y < Math.ceil((q.y + p.map.rise + dy) / 4);
			y++
		)
			open.fill(0, y * stride + a, y * stride + b);
	}
	const start = [base, base - 1, base + 1, base - stride, base + stride].find((k) => open[k]);
	if (start == null || !open[end]) return null;
	if (start === end) return Math.hypot(p.x - goal[0], p.y - goal[1]) < 1 ? [] : [goal];
	queue[0] = start;
	open[start] = 0;
	let tail = 1;
	const steps = [stride, -stride, 1, -1];
	for (let i = 0; i < tail && open[end]; i++) {
		const u = queue[i];
		for (let j = 0; j < 4; j++) {
			const v = u + steps[j];
			if (!open[v]) continue;
			open[v] = 0;
			came[v] = u;
			queue[tail++] = v;
		}
	}
	if (open[end]) return null;
	const path = [goal];
	for (let k = end; came[k] !== start; k = came[k]) {
		const u = came[k];
		if (k - u !== u - came[u]) path.push(xy(u));
	}
	// Rejoin the grid before taking a corner after an interrupted walk.
	const [sx, sy] = xy(start);
	if (p.x !== sx || p.y !== sy) {
		path.push([sx, sy]);
		// Don't cut across the corner of a neighbouring sprite's hit box.
		if (p.x !== sx && p.y !== sy) {
			const bend = [
				[sx, p.y],
				[p.x, sy],
			].find(([x, y]) => floor(x, y, p.map) && !others.some((q) => near(x, y, q, p)));
			if (!bend) return null;
			path.push(bend);
		}
	}
	return landings(stairRun(roundCorners(path.reverse(), p, others), p, others), p);
}
// Trim right angles only when the entire diagonal is on the same open floor.
function roundCorners(path, p, others) {
	// The three coffee places share a one-person aisle. Preserve the original
	// queue order when approaching them, rather than overtaking across a corner.
	const [endX, endY] = path.at(-1) ?? [];
	if (p.pet || p.map.tall || (Math.abs(endY - p.map.bar[1]) <= 28 && Math.abs(endX - p.map.bar[0]) <= 64)) return path;
	const result = [];
	for (const [j, [x, y]] of path.entries()) {
		const [a, b] = result.at(-1) ?? [p.x, p.y],
			[u, v] = path[j + 1] ?? [x, y];
		const n = Math.min(
			40,
			Math.floor(Math.min(Math.abs(x - a) + Math.abs(y - b), Math.abs(x - u) + Math.abs(y - v)) / 4) * 4,
		);
		if (n >= 12 && x > 80 && y >= 120 && (x < 960 || y > 256) && ((a === x && y === v) || (b === y && u === x))) {
			const dx = Math.sign(a - x),
				dy = Math.sign(b - y),
				du = Math.sign(u - x),
				dv = Math.sign(v - y);
			let clear = true;
			for (let k = 0; k <= n; k++) {
				const l = x + dx * (n - k) + du * k,
					h = y + dy * (n - k) + dv * k;
				if (!floor(l, h, p.map) || others.some((q) => near(l, h, q, p))) {
					clear = false;
					break;
				}
			}
			if (clear) {
				if (Math.abs(a - x) + Math.abs(b - y) > n) result.push([x + dx * n, y + dy * n]);
				result.push([x + du * n, y + dv * n]);
				continue;
			}
		}
		if (a !== x || b !== y) result.push([x, y]);
	}
	return result;
}
// Stop exactly at each landing even when the BFS combined the approach
// and the shaft into a single straight segment.
function landings(path, p) {
	if (!p.map.lift) return path;
	const result = [];
	let a = p.x,
		b = p.y;
	for (const [x, y] of path) {
		if (a === 24 && x === 24)
			for (const gate of y > b ? [-20, 100] : [100, -20]) if ((b - gate) * (y - gate) < 0) result.push([24, gate]);
		result.push([x, y]);
		a = x;
		b = y;
	}
	return result;
}
function yieldPath(p, actors, other) {
	const x = Math.round(p.x / 4) * 4,
		y = Math.round(p.y / 4) * 4;
	const vertical = Math.abs(other.y - y) > Math.abs(other.x - x);
	const sign = Math.sign(vertical ? y - other.y : x - other.x) || 1;
	for (const back of [0, 12, 24, 40, 56, 76])
		for (const side of [28, -28, 40, -40]) {
			const target = vertical ? [x + side, y + sign * back] : [x + sign * back, y + side];
			if (p.map.lift && target[0] === 24 && target[1] > -20 && target[1] < 100) continue;
			if (!floor(...target, p.map) || actors.some((q) => near(...target, q, p))) continue;
			const path = plan(p, target, actors);
			if (!path?.length) continue;
			const [a, b] = path[0];
			if (Math.hypot(a - other.x, b - other.y) < Math.hypot(p.x - other.x, p.y - other.y)) continue;
			return path;
		}
	return null;
}
export function send(p, goal, actors, t) {
	p.map.doors?.release(p);
	p.goal = goal;
	p.lingerUntil = 0;
	p.wait = 0;
	p.yielding = false;
	p.blockedAt = null;
	replan(p, actors, t);
}
function replan(p, actors, t) {
	const movingAway = actors.filter(
		(q) =>
			q !== p &&
			near(...p.goal, q, p) &&
			(q.path?.length || q.retry) &&
			q.goal &&
			Math.hypot(q.x - q.goal[0], q.y - q.goal[1]) > 2,
	);
	let steps = plan(
		p,
		p.goal,
		actors.filter((q) => !movingAway.includes(q)),
	);
	// Prefer a short queue at the west doors to walking around both floors.
	if (
		p.map.lift &&
		!p.pet &&
		p.x < 960 &&
		p.x + p.goal[0] < 1150 &&
		p.y < 0 !== p.goal[1] < 0 &&
		steps?.some(([u]) => u >= 1168) &&
		t - (p.blockedAt ?? t) < 5
	)
		steps = null;
	p.wait = 0;
	p.yielding = false;
	if (steps) p.blockedAt = null;
	p.path = steps ?? [];
	p.retry = steps === null ? t + 0.18 + 0.035 * p.i : 0;
	if (steps === null) {
		p.blockedAt ??= t;
		const blocker = actors.find(
			(q) => q !== p && Math.hypot(q.x - p.x, q.y - p.y) < 35 && (q.path?.length || q.retry),
		);
		if (blocker && !blocker.yielding && (p.i > blocker.i || t - p.blockedAt > 1.2)) {
			const detour = yieldPath(p, actors, blocker);
			if (detour) {
				p.path = detour;
				p.retry = 0;
				p.yielding = true;
				p.blockedAt = null;
			}
		}
	}
}
// Distances are measured in world pixels. One cycle contains two footfalls.
export const walks = [
	{ speed: 59, cycle: 21, bounce: 2, reach: 4, arm: 4, lean: 1 }, // brisk, forward
	{ speed: 39, cycle: 25, bounce: 1, reach: 4, arm: 1, lean: 0 }, // unhurried, hands low
	{ speed: 56, cycle: 22, bounce: 3, reach: 3, arm: 5, lean: 0 }, // lilting
	{ speed: 63, cycle: 19, bounce: 4, reach: 3, arm: 2, lean: 2 }, // short springy steps
	{ speed: 49, cycle: 23, bounce: 1, reach: 3, arm: 2, lean: 0 }, // measured
];
export function gait(i, distance, stairs = 0) {
	const g = walks[i],
		phase = (distance * 2 * Math.PI) / (stairs ? Math.sqrt(320) : g.cycle),
		s = Math.sin(phase),
		c = Math.cos(phase);
	return {
		phase,
		swing: Math.round(s * (stairs ? 3 : g.reach)),
		lift: Math.round(c * (stairs ? 5 : g.bounce + 1)),
		bob: Math.round(Math.abs(c) * (stairs ? 1 : g.bounce)),
		lean: stairs > 0 ? 2 : g.lean,
		arm: Math.round(s * (stairs ? 2 : g.arm)),
		sway: Math.round(s * (i === 2 ? 2 : 1)),
	};
}
// Replace the grid's alternating 8px/4px corners with straight runs on the
// two carpet lanes. Keep the grid path for passing traffic and partial climbs.
function stairRun(path, p, others) {
	if (p.map.tall || path.length < 12) return path;
	const first = path.findIndex(([x, y]) => x >= 1008 && x < 1168 && y < 190);
	if (first < 0) return path;
	const last = path.findLastIndex(([x, y]) => x >= 1008 && x < 1168 && y < 190);
	if (last - first < 10 || !path.slice(first, last).some(([x]) => x >= 1168)) return path;
	const up = path[first][1] > 60;
	const flight = [
		[1008, 168],
		[1168, 88],
		[1168, 28],
		[1008, -52],
	];
	if (!up) flight.reverse();
	const a = path[first],
		b = path[last];
	if (a[0] > 1056 || b[0] > 1056) return path;
	const route = [...flight];
	const start = path[first - 1] ?? [p.x, p.y],
		end = path[last + 1] ?? b;
	if (start[0] > 1008 || end[0] > 1008) return path;
	if (Math.abs(start[1] - flight[0][1]) > 1) route.unshift([Math.max(start[0], 976), a[1]]);
	if (Math.abs(end[1] - flight[3][1]) > 1) route.push([Math.max(end[0], 976), b[1]]);
	const points = [start, ...route, end];
	for (let j = 1; j < points.length; j++) {
		const [x, y] = points[j - 1],
			[u, v] = points[j],
			n = Math.max(1, Math.ceil(Math.hypot(u - x, v - y)));
		for (let k = 0; k <= n; k++) {
			const xx = x + ((u - x) * k) / n,
				yy = y + ((v - y) * k) / n;
			if (!floor(xx, yy, p.map) || others.some((q) => near(xx, yy, q, p))) return path;
		}
	}
	path.splice(first, last - first + 1, ...route);
	return path;
}

export function advance(p, actors, dt, t) {
	if (p.map.lift?.rider === p && p.path.length === 0) p.map.lift.rider = null;
	if (p.retry && t >= p.retry) replan(p, actors, t);
	if (!p.path.length || !dt) return false;
	const lift = p.map.lift;
	const [x, y] = p.path[0];
	if (p.map.doors?.step(p, x, y, t)) return false;
	if (lift && p.x === 24 && x === 24 && Math.min(y, p.y) < 100 && Math.max(y, p.y) > -20) {
		if (lift.rider && lift.rider !== p) return false;
		lift.rider = p;
		if (Math.abs(lift.y - p.y) > 0.01) {
			lift.y += Math.sign(p.y - lift.y) * Math.min(Math.abs(p.y - lift.y), dt * 92);
			return false;
		}
	}
	const riding = lift?.rider === p;
	// Grok pauses on a quiet stretch, never in a doorway, queue or group walk.
	if (p.i === 1 && !p.pet && !riding) {
		const open =
			!p.social &&
			!p.trip &&
			!p.returning &&
			!p.yielding &&
			p.x > 96 &&
			p.x < 970 &&
			p.y > 115 &&
			Math.abs(x - p.x) > 32 &&
			Math.abs(p.x - 558) > 45 &&
			Math.abs(p.x - 758) > 45 &&
			!actors.some((q) => q !== p && Math.hypot(q.x - p.x, q.y - p.y) < 65);
		if (!open) p.lingerUntil = 0;
		else if ((p.stride ?? 0) >= (p.nextListen ?? 96)) {
			p.lingerUntil = t + 0.85;
			p.nextListen = p.stride + 145;
		}
		if (t < p.lingerUntil) return false;
	}
	const dx = x - p.x,
		dy = y - p.y,
		d = Math.hypot(dx, dy),
		stairs = Math.min(p.x, x) >= 1008 && Math.min(p.x, x) < 1168 && p.y < 190 && y < 190,
		speed = p.pet
			? p.burst > t && !stairs
				? 99
				: 41
			: riding
				? 66
				: (p.owner ? 97 : (walks[p.i]?.speed ?? 52)) * (stairs ? 0.76 : 1),
		step = Math.min(d, dt * speed),
		nx = d ? p.x + (dx * step) / d : x,
		ny = d ? p.y + (dy * step) / d : y;
	const conflict = actors.find((q) => near(nx, ny, q, p));
	if (conflict) {
		if (riding) {
			if (!conflict.yielding) {
				const exit = conflict.y < 0 ? [24, -52] : [24, 132];
				const detour = plan(conflict, exit, actors) ?? yieldPath(conflict, actors, p);
				if (detour?.length && conflict.goal) {
					conflict.path = detour;
					conflict.retry = 0;
					conflict.yielding = true;
				}
			}
			return false;
		}
		if (
			conflict === lift?.rider &&
			Math.abs(p.y - y) > 0 &&
			Math.sign(dy) === Math.sign(conflict.path[0]?.[1] - conflict.y)
		)
			return false;
		p.wait += dt;
		const priority = conflict.i > p.i && conflict.path?.length;
		if (p.wait > (priority ? 0.75 : 0.09)) replan(p, actors, t);
		return false;
	}
	p.wait = 0;
	p.climb = stairs ? (p.y < 60 ? -1 : 1) * (Math.sign(dx) || p.dir) : 0;
	if (!stairs && Math.abs(dx) > 0.01 && Math.abs(dy) > 0.01) {
		p.face = dy < 0 ? "away" : "near";
		p.dir = Math.sign(dx);
	} else if (stairs && p.climb) {
		p.face = "side";
		if (dx) p.dir = Math.sign(dx);
	} else if (Math.abs(dx) > Math.abs(dy)) {
		p.dir = Math.sign(dx);
		p.face = "side";
	} else if (dy) {
		p.face = dy < 0 ? "back" : "front";
	}
	p.x = nx;
	p.y = ny;
	if (riding) {
		lift.y = ny;
		if (ny >= 100 || ny <= -20) lift.rider = null;
	} else p.stride = (p.stride ?? 0) + step;
	if (step === d) {
		p.path.shift();
		p.x = x;
		p.y = y;
		if (!p.path.length && p.yielding) {
			p.yielding = false;
			p.retry = t + 0.3;
		}
	}
	return true;
}

// A quick spin when sitting at home.
export function swivel(p, t, reduced) {
	const playing = p.activity === "spin";
	const guest = playing || (p.i === 2 && !p.activity);
	const free = guest || (p.sit === 1 && !p.out);
	if (p.out || p.social || p.returning || reduced || !free || p.path.length || p.retry) {
		p.nextTurn = null;
		p.turnStart = null;
		return null;
	}
	if (p.nextTurn == null) p.nextTurn = t + (playing ? 1 : guest ? 5 : 3.5 + p.i * 3);
	if (t >= p.nextTurn && (guest || p.breakAt - t > 3)) {
		p.turnStart = t;
		p.nextTurn = t + 24 + Math.random() * 20;
		p.turnDir = Math.random() < 0.5 ? -1 : 1;
	}
	if (p.turnStart == null) return null;
	const u = (t - p.turnStart) / (guest ? 2.6 : 2.2);
	if (u >= 1) {
		p.turnStart = null;
		return null;
	}
	const a = u * u * (3 - 2 * u) * Math.PI * 2 * p.turnDir;
	return { dx: Math.sin(a), depth: Math.cos(a) * (guest ? 1 : -1), lift: Math.round(2 * Math.sin(Math.PI * u)) };
}

// Use the east wing in one outing instead of returning to the desks between stops.
const eastStops = { library: [656, 132], arcade: [800, 132], garden: [892, 264] };
export function leisure(p, people, cat) {
	const map = p.map,
		home = map.seats[p.i];
	if (!map.tall && eastStops[p.activity] && p.tripBag?.length && p.x >= 600) {
		const distance = (k) => Math.hypot(p.x - eastStops[k][0], p.y - eastStops[k][1]);
		const next = p.tripBag
			.filter((k) => eastStops[k] && !people.some((q) => q.activity === k))
			.sort((a, b) => distance(a) - distance(b))[0];
		if (next) {
			p.tripBag.splice(p.tripBag.indexOf(next), 1);
			return { kind: next, goal: eastStops[next] };
		}
	}
	const trip = p.atDesk === true;
	p.atDesk = !trip;
	if (!trip) {
		if (!p.homeBag?.length) p.homeBag = ["read", "sleep", "spin"];
		const [kind] = p.homeBag.splice(Math.floor(Math.random() * p.homeBag.length), 1);
		return { kind, goal: home };
	}
	if (!p.tripBag?.length)
		p.tripBag = map.tall
			? ["coffee", "stroll", "sofa", "pet"]
			: ["coffee", "stroll", "sofa", "pet", "library", "arcade", "garden"];
	const occupied = people.some((q) => q !== p && ["sofa", "pet"].includes(q.activity));
	const choices = p.tripBag.filter((k) =>
		["library", "arcade", "garden"].includes(k)
			? !people.some((q) => q !== p && q.activity === k)
			: k === "coffee" || k === "stroll" || (!occupied && (k === "sofa" || cat.stage === "nap")),
	);
	const kind = choices[Math.floor(Math.random() * choices.length)] ?? "stroll";
	if (choices.length) p.tripBag.splice(p.tripBag.indexOf(kind), 1);
	const goal =
		eastStops[kind] ??
		(kind === "coffee"
			? map.rests[p.i]
			: kind === "stroll"
				? nearby(map, home)
				: [map.sofa[0] + 40, map.sofa[1] + 20]);
	return { kind, goal };
}

function nearby(map, [x, y]) {
	const stops = map.tour.filter(([u, v]) => v >= 100 && Math.hypot(u - x, v - y) < 300);
	return stops[Math.floor(Math.random() * stops.length)] ?? map.landing;
}
