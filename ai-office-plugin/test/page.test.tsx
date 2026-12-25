import assert from "node:assert/strict";
import { it } from "node:test";
import { mount } from "../office.js";

it("runs independently, shows personal notes and weather only, and unmounts", () => {
	let draw: FrameRequestCallback = () => {};
	window.requestAnimationFrame = (f) => {
		draw = f;
		return 1;
	};
	window.cancelAnimationFrame = () => {};
	const noop = () => {};
	const ctx = new Proxy(
		{},
		{ get: (_, key) => (String(key).includes("Gradient") ? () => ({ addColorStop: noop }) : noop) },
	);
	Object.defineProperty(HTMLCanvasElement.prototype, "getContext", { value: () => ctx });
	const root = document.body.appendChild(document.createElement("div")).attachShadow({ mode: "open" });
	Object.assign(HTMLDialogElement.prototype, {
		close(this: HTMLDialogElement) {
			this.open = false;
		},
		showModal(this: HTMLDialogElement) {
			this.open = true;
		},
	});
	if (!CSSStyleSheet.prototype.replaceSync)
		Object.assign(CSSStyleSheet.prototype, {
			replaceSync(css: string) {
				assert.match(css, /#world/);
			},
		});
	const scene = mount(root);
	assert.equal(root.querySelector("#me")?.textContent, "我");
	assert.equal(root.querySelector<HTMLElement>("#steps")?.hidden, false);
	assert.equal(root.querySelector("dialog[open],#move,#appear,#arrive"), null);
	assert.equal(root.adoptedStyleSheets.length, 1);
	assert.equal(root.querySelector("style,#logo,.brand"), null);
	const get = (s: string) => root.querySelector<HTMLElement>(s)!;
	draw(100);
	assert.equal(root.querySelector("#connection,#panel,#trend,#events,#sampled,.tag,#terrace"), null);
	assert.doesNotMatch(root.textContent ?? "", /CPU|RSS|服务器|监控|进程|未接入/);
	const room = get("#room");
	room.getBoundingClientRect = () => new DOMRect(0, -192, 1640, 864);
	const click = (x: number, y: number) => room.dispatchEvent(new MouseEvent("click", { clientX: x, clientY: y }));
	click(190, 31);
	assert.ok((get("#atlas") as HTMLDialogElement).open);
	get("#atlas button").click();
	click(281, 32);
	assert.ok((get("#fold") as HTMLDialogElement).open);
	get("#crease").click();
	get("#crease").click();
	get("#pattern").click();
	assert.match(get("#paperHint").textContent!, /星光/);
	get("#putAway").click();
	click(445, 210);
	assert.equal(get("#bookTitle").textContent, "末班车的窗户");
	get("#later").click();
	get("#bookClose").click();
	click(493, 276);
	assert.equal(get("#folio").textContent, "2 / 3");
	get("#bookClose").click();
	click(485, 210);
	assert.equal(get("#bookTitle").textContent, "借一场雨");
	get("#bookClose").click();
	click(527, 215);
	assert.match(get("#bookTitle").textContent!, /最后一页/);
	get("#bookClose").click();
	click(372, 220);
	assert.ok((get("#album") as HTMLDialogElement).open);
	assert.equal(get("#printCount").textContent, "1 / 1");
	get("#wholePhoto").click();
	assert.equal((get("#print") as HTMLCanvasElement).height, 1060);
	get("#beforePhoto").click();
	assert.match(get("#printTitle").textContent!, /这一刻/);
	for (let n = 0; n < 8; n++) get("#wholePhoto").click();
	assert.equal(get("#printCount").textContent, "6 / 6");
	get("#closePhoto").click();
	click(586, -122);
	assert.equal(get("#who").textContent, "格罗克");
	assert.match(get("#summary").textContent!, /旧唱针/);
	get("#person button").click();
	click(257, -91);
	assert.match(get("#toast").textContent!, /归舟座/);
	click(376, 269);
	assert.match(get("#toast").textContent!, /年糕/);
	get("#home").click();
	for (const [x, y, name] of [
		[106, 120, "奶茶"],
		[234, 144, "热美式"],
		[331, 112, "草莓鲜奶"],
		[114, 216, "青柠"],
		[207, 246, "桂花"],
		[372, 233, "书桌"],
	] as const) {
		click(x, y);
		assert.ok(get("#toast").textContent?.includes(name));
	}
	click(348, 233);
	assert.ok((get("#letter") as HTMLDialogElement).open);
	assert.match(get("#letter footer").textContent!, /年糕/);
	get("#letter button").click();
	click(480, 102);
	assert.match(get("#toast").textContent!, /年糕/);
	click(76, 139);
	assert.equal(get("#who").textContent, "小屿");
	assert.match(get("#summary").textContent!, /机器人/);
	get("#person button").click();
	click(62, 36);
	assert.equal(get("#wallTitle").textContent, "给家里的话");
	assert.ok((get("#pages button:last-child") as HTMLButtonElement).disabled);
	get("#wall button").click();
	click(212, 129);
	assert.match(get("#toast").textContent!, /黑胶/);
	click(53, 205);
	assert.match(get("#toast").textContent!, /小鱼/);
	click(245, 226);
	assert.match(get("#toast").textContent!, /纸条/);
	click(348, 258);
	assert.match(get("#toast").textContent!, /座位/);
	assert.equal(root.querySelector("dialog[open]"), null);
	get("#me").click();
	get("#chairColor").click();
	assert.match(get("#toast").textContent!, /松针绿/);
	click(1046, 212);
	assert.match(get("#toast").textContent!, /南瓜/);
	click(1160, 275);
	assert.match(get("#toast").textContent!, /红心椅/);
	click(1047, 234);
	assert.match(get("#toast").textContent!, /进炉/);
	click(1165, 240);
	assert.match(get("#toast").textContent!, /开饭/);
	get("#outside").click();
	get("#home").click();
	get("#clock").click();
	draw(200);
	scene.setWeather({ degrees: 12, at: Date.now(), day: 1, code: 2 });
	for (let j = 1; j < 1120; j++) draw(300 + j * 80);
	click(62, 36);
	get("#pages button:last-child").click();
	assert.equal(get("#wallTitle").textContent, "Beijing");
	assert.match(get("#wall canvas").getAttribute("aria-label")!, /Cloudy/);
	scene.setWeather(null);
	draw(91000);
	assert.equal(get("#wallTitle").textContent, "给家里的话");
	scene.destroy();
	assert.equal(root.childElementCount, 0);
});

for (const tall of [false, true])
	it(`routes staff and cat around furniture in ${tall ? "portrait" : "landscape"}`, async () => {
		const { studio, advance, send, near, floor, plan } = await import("../motion.js");
		const map = studio(tall),
			{ seats, rests } = map;
		const p = seats.map(([x, y], i) => ({ x, y, map, i, path: [] }));
		for (let j = 1; j < map.tour.length; j++) {
			const [x, y] = map.tour[j - 1];
			assert.ok(plan({ x, y, map, pet: true }, map.tour[j], p));
		}
		assert.ok(map.tour.includes(map.den));
		assert.ok(!floor(map.bar[0], map.bar[1], map));
		assert.ok(floor(map.den[0], map.den[1], map));
		assert.equal(map.desks.length, 6);
		assert.equal(seats.length, 5);
		for (const goal of [rests, seats]) {
			for (const q of p) send(q, goal[q.i], p, 0);
			for (let j = 1; j < 620; j++)
				for (const q of p) {
					advance(q, p, 0.05, j * 0.05);
					assert.ok(floor(q.x, q.y, map));
					assert.ok(!p.some((b) => near(q.x, q.y, b, q)));
				}
			assert.deepEqual(
				p.map((q) => [q.x, q.y]),
				goal,
			);
		}
	});
it("interpolates local-time light across a day", async () => {
	const { daylight } = await import("../daylight.js");
	for (let i = 0; i < 1440; i++) {
		const { shade, sky } = daylight(i);
		assert.ok(shade >= 0 && shade <= 1);
		assert.ok(!sky.join("").includes("NaN"));
	}
	assert.ok(daylight(0).shade > daylight(720).shade);
});

it("swivels once at rest, stops when leaving the chair and respects reduced motion", async () => {
	const { swivel } = await import("../motion.js");
	const p = { i: 2, path: [] };
	assert.equal(swivel(p, 0, false), null);
	assert.equal(swivel(p, 5, false)?.depth, 1);
	assert.ok((swivel(p, 6.3, false)?.depth ?? 0) < -0.99);
	assert.equal(swivel(p, 8, false), null);
	assert.equal(swivel(p, 60, true), null);
	const q = { i: 0, out: false, sit: 1, path: [], breakAt: 14 };
	swivel(q, 0, false);
	assert.ok(swivel(q, 4, false));
	q.out = true;
	assert.equal(swivel(q, 4.1, false), null);
});

it("rotates notes and available weather only", async () => {
	const { pageAt } = await import("../wall.js");
	assert.equal(pageAt(19, null), 1);
	assert.equal(pageAt(19, { code: 1 }), 2);
	assert.equal(pageAt(36, { code: 1 }), 1);
});
for (const tall of [false, true])
	it(`rotates Grok's breaks and reserves the sofa (${tall ? "portrait" : "landscape"})`, async () => {
		const { studio, leisure, plan } = await import("../motion.js");
		const map = studio(tall);
		const p = { map, i: 1, atDesk: false };
		const cat = { stage: "nap" };
		const seen = new Set();
		let [x, y] = map.seats[1];
		for (let i = 0; i < (tall ? 8 : 14); i++) {
			const { kind, goal } = leisure(p, [p], cat);
			seen.add(kind);
			assert.ok(plan({ x, y, map }, goal));
			[x, y] = goal;
			if (i % 2 === 0) assert.deepEqual(goal, map.seats[1]);
		}
		assert.deepEqual(
			seen,
			new Set([
				"coffee",
				"stroll",
				"read",
				"sleep",
				"sofa",
				"pet",
				"spin",
				...(tall ? [] : ["library", "arcade", "garden"]),
			]),
		);
		for (const stage of ["nap", "roam"]) {
			const next = leisure({ ...p, atDesk: true, tripBag: ["pet"] }, stage === "nap" ? [{ activity: "sofa" }] : [], {
				stage,
			});
			assert.notEqual(next.kind, "pet");
		}
	});

for (const tall of [false, true])
	it(`passes a head-on swap without overlapping (${tall ? "portrait" : "landscape"})`, async () => {
		const { studio, advance, send, near, floor } = await import("../motion.js");
		const map = studio(tall);
		const spots = tall
			? [
					[152, 184],
					[152, 304],
				]
			: [
					[80, 184],
					[280, 184],
				];
		const actors = spots.map(([x, y], i) => ({ x, y, i, map }));
		for (const p of actors) send(p, spots[1 - p.i], actors, 0);
		for (let i = 1; i <= 450; i++)
			for (const p of actors) {
				advance(p, actors, 0.04, i * 0.04);
				assert.ok(floor(p.x, p.y, map));
				assert.ok(!near(p.x, p.y, actors[1 - p.i], p));
			}
		assert.deepEqual(
			actors.map(({ x, y }) => [x, y]),
			spots.reverse(),
		);
	});
it("gathers only available characters and respects the reduced motion setting", async () => {
	const { socialClock } = await import("../social.js");
	const { studio } = await import("../motion.js");
	const map = studio();
	const staff = map.seats.map(([x, y], i) => ({
		x,
		y,
		i,
		map,
		balcony: i === 0 || i === 3,
		path: [],
		social: false,
		returning: false,
	}));
	const clock = socialClock();

	const walk = (p: (typeof staff)[number], [x, y]: number[]) => {
		p.x = x;
		p.y = y;
	};
	const tick = (t: number) => clock.tick(t, staff, walk, true);
	assert.equal(tick(15)?.team.length, 2);
	tick(16);
	assert.equal(tick(24), null);
	for (const p of staff) p.returning = false;
	const supper = tick(78);
	assert.equal(supper?.supper, true);
	assert.equal(supper?.team.length, 3);
	assert.equal(staff[0].social, false);
	assert.equal(staff[3].social, false);
	assert.equal(tick(79)?.begin, 79);
	assert.equal(clock.tick(80, staff, walk, false), null);
	assert.deepEqual(
		staff.map((p) => [p.x, p.y]),
		map.seats,
	);
});

it("rounds a stationary supper participant without cutting the collision corner", async () => {
	const { studio, send, advance, near } = await import("../motion.js");
	const map = studio(),
		p = { i: 3, x: 457.875, y: 186.98, map },
		q = { i: 0, x: 436, y: 204, map };
	const actors = [p, q];
	send(p, [480, 204], actors, 0);
	for (let k = 1; k < 80; k++) {
		advance(p, actors, 0.04, k * 0.04);
		assert.ok(!near(p.x, p.y, q, p));
	}
	assert.deepEqual([p.x, p.y], [480, 204]);
});

it("keeps the zoom anchor, clamps panning and restores the whole room", async () => {
	const { camera } = await import("../camera.js");
	const view = document.createElement("div"),
		layer = document.createElement("div"),
		reset = document.createElement("button");
	view.getBoundingClientRect = () => new DOMRect(0, 0, 320, 560);
	const lens = camera(view, layer, reset);
	lens.resize();
	reset.click();
	layer.dispatchEvent(new WheelEvent("wheel", { deltaY: -2000, clientX: 160, clientY: 280 }));
	assert.equal(layer.style.transform, "translate(-320px, -560px) scale(3)");
	assert.ok(!reset.hidden);
	lens.resize();
	assert.equal(lens.ratio, Math.sqrt(3));
	reset.click();
	assert.equal(lens.ratio, 1);
	assert.ok(reset.hidden);
	lens.destroy();
});

it("pans across the campus at 1x without revealing the backdrop", async () => {
	const { camera } = await import("../camera.js");
	const view = document.createElement("div"),
		layer = document.createElement("div"),
		reset = document.createElement("button");
	view.getBoundingClientRect = () => new DOMRect(0, 0, 800, 416);
	Object.defineProperty(layer, "offsetWidth", { value: 1008 });
	const lens = camera(view, layer, reset);
	lens.resize();
	reset.click();
	layer.dispatchEvent(new WheelEvent("wheel", { deltaX: 500 }));
	assert.ok(layer.style.transform.includes("-208px"));
	assert.equal(reset.textContent, "复位");
	reset.click();
	assert.ok(reset.hidden);
	lens.destroy();
});

it("can reach the riverside bench only through the open door and return", async () => {
	const { studio, plan, floor } = await import("../motion.js");
	const map = studio();
	assert.equal(floor(352, 68, map), false);
	assert.ok(floor(280, 68, map));
	for (const [x, y] of map.seats) {
		for (const [u, v] of map.balcony) {
			const other = { x: u === 340 ? 380 : 340, y: v };
			assert.ok(plan({ map, x, y }, [u, v], [other]));
			assert.ok(plan({ map, x: u, y: v }, [x, y], [other]));
		}
	}
});

it("leaves a lane behind occupied dining seats for later arrivals", async () => {
	const { studio, plan, floor } = await import("../motion.js");
	const { gathering } = await import("../social.js");
	const map = studio();
	const staff = map.seats.map(([x, y]) => ({ x, y, map }));
	const places: number[][] = gathering(map, staff, true, true)!.places;
	for (const target of places) {
		const others = places.filter((q) => q !== target).map(([x, y]) => ({ x, y }));
		assert.ok(floor(target[0], target[1], map));
		for (const p of staff) assert.ok(plan(p, target, others));
	}
});

it("keeps every loft and observation path on the stairs, including the return walk", async () => {
	const { studio, send, advance, floor } = await import("../motion.js");
	const map = studio(false, false); // Exercise the long route even with the west lift closed.
	for (const [x, y] of map.seats)
		for (const dest of [...map.beds, map.overlook]) {
			const p = { map, x, y, i: 1, path: [] };
			for (const target of [dest, [x, y]]) {
				send(p, target, [p], 0);
				const crossed = new Set<string>();
				for (let j = 1; j <= 2000 && p.path.length; j++) {
					advance(p, [], 0.04, j * 0.04);
					if (p.x >= 1168) crossed.add("turn");
					else if (p.x > 1008 && p.x < 1112) crossed.add(p.y < 60 ? "upper" : "lower");
					assert.ok(floor(p.x, p.y, map));
				}
				assert.equal(crossed.size, 3);
				assert.deepEqual([p.x, p.y], target);
			}
		}
});

it("lets the same five residents walk to their own beds and back without overlapping", async () => {
	const { studio, send, advance, near } = await import("../motion.js");
	const { upstairs } = await import("../routines.js");
	const map = studio();
	const group = map.seats.map(([x, y], i) => ({
		map,
		x,
		y,
		i,
		path: [],
		trip: null as null | { arrived: number | null },
	}));
	let t = 0;
	const routine = upstairs((p: unknown, dest: number[]) => send(p, dest, group, t));
	const seen = new Set();
	for (const p of group) assert.ok(routine.depart(p, t));
	for (let j = 0; j < 4000; j++) {
		t = j * 0.05;
		for (const p of group) {
			routine.tick(p, t);
			if (p.trip?.arrived != null) {
				seen.add(p.i);
				assert.deepEqual([p.x, p.y], map.beds[p.i]);
			}
			advance(p, group, 0.05, t);
			assert.ok(!group.some((q) => near(p.x, p.y, q, p)));
		}
	}
	assert.equal(seen.size, 5);
	assert.deepEqual(
		group.map((p) => [p.x, p.y]),
		map.seats,
	);
});

it("keeps the world centre on fullscreen resize and lets a drag cancel follow", async () => {
	const { camera } = await import("../camera.js");
	const view = document.createElement("div"),
		layer = document.createElement("div"),
		reset = document.createElement("button");
	let width = 700,
		world = 1456;
	view.getBoundingClientRect = () => new DOMRect(0, 0, width, 416);
	Object.defineProperty(layer, "offsetWidth", { get: () => world });
	const lens = camera(view, layer, reset);
	lens.resize();
	reset.click();
	layer.dispatchEvent(new WheelEvent("wheel", { deltaX: 420 }));
	const centre = () => lens.bounds[0] + lens.bounds[2] / 2;
	const before = centre();
	width = 830;
	world = 1760;
	lens.resize();
	assert.ok(Math.abs(centre() - before) < 1e-6);
	lens.follow();
	lens.track(0.7, 0.53, 0.1);
	assert.equal(reset.textContent, "停止跟随");
	layer.dispatchEvent(new WheelEvent("wheel", { deltaX: 30 }));
	assert.equal(lens.following, false);
	reset.click();
	lens.destroy();
});

it("keeps the ground floor visible on wide screens and lets the camera reach the roof at 1x", async () => {
	const { camera } = await import("../camera.js");
	const view = document.createElement("div"),
		layer = document.createElement("div"),
		reset = document.createElement("button");
	view.getBoundingClientRect = () => new DOMRect(0, 0, 1248, 500);
	Object.defineProperty(layer, "offsetHeight", { value: 608 });
	const lens = camera(view, layer, reset);
	lens.resize();
	reset.click();
	assert.ok(Math.abs(lens.bounds[1] + lens.bounds[3] - 1) < 1e-6);
	view.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
	assert.equal(Math.abs(lens.bounds[1]), 0);
	assert.ok(!reset.hidden);
	view.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
	assert.ok(reset.hidden);
	lens.destroy();
});
it("keeps a single reading seat and two rooftop places; waits for both and returns together", async () => {
	const { studio, send, advance, floor, near } = await import("../motion.js");
	const { upstairs } = await import("../routines.js");
	const map = studio();
	let t = 0;
	const group = map.seats.map(([x, y], i) => ({
		i,
		map,
		x,
		y,
		path: [],
		trip: null as null | { arrived: number | null; destination: string },
		returning: false,
	}));
	const routine = upstairs((p: unknown, dest: number[]) => send(p, dest, group, t));
	const pair = routine.stargaze(group, t);
	assert.ok(pair);
	assert.equal(pair, routine.stargaze(group, t));
	assert.equal(pair.group.length, 2);
	const reader = routine.invite(group, t, "nook");
	assert.ok(reader);
	assert.equal(routine.invite(group, t, "nook"), null);
	let reading = false,
		waited = false,
		both = false;
	for (let j = 0; j < 3050; j++) {
		t = j * 0.05;
		for (const p of group) {
			routine.tick(p, t);
			advance(p, group, 0.05, t);
			assert.ok(floor(p.x, p.y, map));
			assert.ok(!group.some((q) => near(p.x, p.y, q, p)));
		}
		if (reader.trip?.arrived != null) {
			reading = true;
			assert.deepEqual([reader.x, reader.y], map.nook);
		}
		if (routine.watch) {
			const arrived = group.filter((p) => p.trip?.destination === "stars" && p.trip.arrived != null);
			if (arrived.length === 1) {
				waited = true;
				assert.equal(pair.start, null);
			}
			if (pair.start != null) {
				both = true;
				assert.equal(arrived.length, 2);
				assert.notEqual(arrived[0].x, arrived[1].x);
			}
		}
	}
	assert.ok(reading && waited && both);
	assert.equal(routine.watch, null);
	assert.deepEqual(
		group.map((p) => [p.x, p.y]),
		map.seats,
	);
});
it("lets opposite travellers pass on the upper switchback", async () => {
	const { studio, send, advance, floor, near } = await import("../motion.js");
	const map = studio();
	const group = [
		[1112, -8],
		[1136, 32],
	].map(([x, y], i) => ({ x, y, map, i, path: [] }));
	const ends = [
		[940, 168],
		[920, -40],
	];
	for (const p of group) send(p, ends[p.i], group, 0);
	for (let i = 0; i < 500; i++)
		for (const p of group) {
			advance(p, group, 0.05, i * 0.05);
			assert.ok(floor(p.x, p.y, map));
			assert.ok(!group.some((q) => near(p.x, p.y, q, p)));
		}
	assert.deepEqual(
		group.map((p) => [p.x, p.y]),
		ends,
	);
});

it("serves all five around the table, leaving the heart chair free, then clears the aisles", async () => {
	const { socialClock } = await import("../social.js");
	const { studio, advance, send, floor, near } = await import("../motion.js");
	const map = studio();
	const group = map.seats.map(([x, y], i) => ({ x, y, i, map, path: [] }));
	let t = 0;
	const move = (p: unknown, dest: number[]) => send(p, dest, group, t);
	const clock = socialClock();
	clock.ring(0);
	const meal = clock.tick(0, group, move, true);
	assert.ok(meal?.supper);
	assert.deepEqual(new Set(meal.places), new Set(map.dining));
	assert.ok(!meal.places.includes(map.guest));
	const doorway = new Set<number>();
	assert.ok(map.guest[0] > 1008 && map.nook[0] < 552);
	let ate = false;
	for (let j = 0; j < 2460; j++) {
		t = j * 0.05;
		const event = clock.tick(t, group, move, true);
		if (event?.begin != null) {
			ate = true;
			assert.equal(doorway.size, 5);
			assert.equal(event.team.length, 5);
		}
		for (const p of group) {
			advance(p, group, 0.05, t);
			if (p.x >= 1008 && p.x <= 1020 && p.y >= 256) doorway.add(p.i);
			assert.ok(floor(p.x, p.y, map));
			assert.ok(!group.some((q) => near(p.x, p.y, q, p)));
		}
	}
	assert.ok(ate);
	assert.deepEqual(
		group.map((p) => [p.x, p.y]),
		map.seats,
	);
});

it("connects all five residents to the harvest and the kitchen threshold", async () => {
	const { studio, plan, floor } = await import("../motion.js");
	const map = studio(false);
	for (const [x, y] of map.seats) {
		assert.ok(plan({ map, x, y }, map.harvest, []));
	}
	const [x, y] = map.harvest,
		[u, v] = map.delivery;
	assert.ok(floor(x, y, map) && floor(u, v, map));
	assert.ok(plan({ map, x, y }, map.delivery, []));
});
it("keeps one basket through delivery, waits for seating and saves the sixth slice", async () => {
	const { berryPatch } = await import("../berries.js");
	const a = berryPatch();
	a.tend(1);
	a.tend(2);
	assert.equal(a.grow(9), false);
	assert.ok(a.grow(10));
	const p = { trip: { arrived: 12 }, map: { delivery: [1088, 260] } };
	assert.ok(a.collect(p));
	assert.equal(a.collect(p), false);
	assert.equal(
		a.transport(p, 13, () => {}),
		"picked",
	);
	assert.equal(a.bake(14), false);
	p.trip.arrived = 20;
	assert.equal(
		a.transport(p, 21, () => {}),
		"delivered",
	);
	assert.ok(a.bake(22));
	assert.equal(a.finish(26), false);
	assert.ok(a.finish(27));
	assert.ok(a.ring());
	assert.equal(a.serve(28, { supper: true, begin: null }, false), false);
	assert.ok(a.serve(55, { supper: true, begin: 54, until: 60 }, false));
	assert.equal(a.taste(56), false);
	assert.ok(a.taste(150));
	assert.equal(a.stage, "empty");
});
it("restores a missed harvest and supports a still tea party", async () => {
	const { berryPatch } = await import("../berries.js");
	const a = berryPatch();
	a.tend(0);
	a.tend(1);
	a.grow(9);
	const p = { trip: null };
	a.collect(p);
	assert.equal(
		a.transport(p, 100, () => {}),
		"retry",
	);
	assert.ok(a.collect(null));
	a.bake(101);
	a.finish(106);
	a.ring();
	assert.ok(a.serve(107, null, true));
	assert.ok(a.taste(111));
});

it("sails past three lights, prints once and carries the right seal back", async () => {
	const { crossing } = await import("../voyage.js");
	const v = crossing();
	assert.ok(v.launch(2, 1));
	assert.equal(v.launch(0, 0), false);
	for (const [i, x] of [120, 194, 266].entries()) {
		const t = i * 3;
		assert.equal(v.target, x);
		assert.ok(v.act(t));
		assert.equal(v.act(t + 0.5), false);
		v.tick(t + 1, false);
		assert.equal(v.stop, i);
		v.tick(t + 3, false);
		assert.equal(v.stop, i + 1);
	}
	assert.equal(v.target, 344);
	assert.equal(v.lit, false);
	v.act(9);
	assert.equal(v.lit, true);
	assert.equal(v.tick(12, false), "print");
	assert.equal(v.tick(14, false), undefined);
	v.act(15);
	v.tick(21, false);
	assert.equal(v.x, 54);
	assert.equal(v.act(22), "read");
	assert.equal(v.color, 2);
	assert.equal(v.mark, 1);
	assert.equal(v.state, "idle");
});
it("can put away a half-sailed boat and complete the route without motion", async () => {
	const { crossing } = await import("../voyage.js");
	const v = crossing();
	v.launch(1, 2);
	v.act(1);
	v.close();
	assert.equal(v.tick(5, false), undefined);
	assert.equal(v.state, "idle");
	v.launch(0, 0);
	for (let i = 0; i < 3; i++) {
		v.act(5);
		v.tick(5, true);
	}
	v.act(5);
	assert.equal(v.tick(5, true), "print");
	v.act(5);
	v.tick(5, true);
	assert.equal(v.act(5), "read");
});

it("takes the west lift to the telescope, not a full lap via the east stairs", async () => {
	const { studio, plan, advance, send } = await import("../motion.js");
	const map = studio();
	const p = { map, x: map.seats[1][0], y: map.seats[1][1], i: 1, path: [] };
	function distance(route: number[][]) {
		let n = 0,
			x = p.x,
			y = p.y;
		for (const [u, v] of route) {
			n += Math.hypot(u - x, v - y);
			x = u;
			y = v;
		}
		return n;
	}
	const before = plan({ ...p, map: studio(false, false) }, map.overlook);
	send(p, map.overlook, [p], 0);
	assert.ok(distance(p.path) < distance(before) / 3);
	let rode = false;
	for (let i = 0; i < 400 && p.path.length; i++) {
		advance(p, [p], 0.04, i * 0.04);
		if (p.y < 100 && p.y > -20) {
			assert.equal(p.x, 24);
			assert.equal(map.lift?.y, p.y);
			rode = true;
		}
	}
	assert.ok(rode);
	assert.deepEqual([p.x, p.y], map.overlook);
	assert.equal(map.lift?.rider, null);
});
it("keeps the body in profile up each flight and varies all five walking cycles", async () => {
	const { studio, send, advance, gait, walks } = await import("../motion.js");
	const map = studio();
	const p = { map, x: 940, y: 168, i: 4, path: [], face: "front", dir: 1 };
	send(p, map.beds[4], [p], 0);
	const facing = new Set();
	for (let j = 0; j < 600 && p.path.length; j++) {
		advance(p, [p], 0.04, j * 0.04);
		if (p.x > 1010 && p.x < 1166) {
			assert.equal(p.face, "side");
			facing.add(p.dir);
		}
	}
	assert.equal(facing.size, 2);
	assert.deepEqual([p.x, p.y], map.beds[4]);
	assert.equal(new Set(walks.map((_: unknown, i: number) => JSON.stringify(gait(i, 7)))).size, 5);
});
it("visits adjacent east rooms before walking home and skips occupied stops", async () => {
	const { studio, leisure } = await import("../motion.js");
	const map = studio();
	const p = { map, i: 0, x: 656, y: 132, activity: "library", tripBag: ["garden", "arcade"], atDesk: false };
	assert.equal(leisure(p, [p, { activity: "arcade" }], {}).kind, "garden");
	assert.deepEqual(p.tripBag, ["arcade"]);
});

it("gives Grok an unhurried walk, pausing only in a clear lane", async () => {
	const { studio, walks, advance, send } = await import("../motion.js");
	const map = studio();
	assert.ok(walks.every((w: { speed: number }, i: number) => i === 1 || w.speed > walks[1].speed));
	const p = { map, i: 1, x: 296, y: 188, path: [], stride: 100, lingerUntil: 0 };
	send(p, [480, 188], [p], 0);
	assert.equal(advance(p, [p], 0.05, 0.1), false);
	assert.ok(p.lingerUntil > 0.1);
	assert.equal(p.x, 296);
	assert.ok(advance(p, [p], 0.05, 1.1));
	assert.ok(p.x > 296 && p.x < 298);
	const q = { ...p, x: 296, stride: 500, social: true };
	send(q, [480, 188], [q], 2);
	assert.ok(advance(q, [q], 0.05, 2.1));
	assert.equal(q.lingerUntil, 0);
});

it("links the bedside cushion and all shared story locations to the existing house", async () => {
	const { studio, floor, plan } = await import("../motion.js");
	const { encounters, rhythm } = await import("../homelife.js");
	const map = studio();
	assert.equal(floor(48, -91, map), false);
	assert.ok(map.tour.some(([x, y]) => x === 168 && y === -64));
	for (const goal of [map.bedside, map.range, map.windowSeat, ...encounters.flatMap((e) => e.places)]) {
		assert.ok(plan({ x: 348, y: 152, i: 2, map }, goal), String(goal));
	}
	assert.deepEqual(
		[380, 810, 1070, 1220, 1400].map((m) => rhythm(m).visit),
		["windowSeat", "bed", "range", "stars", "nook"],
	);
});

it("waits for the actual cat and does not double-book the residents", async () => {
	const { studio } = await import("../motion.js");
	const { socialClock } = await import("../social.js");
	const map = studio();
	const team = map.seats.map(([x, y], i) => ({ x, y, i, path: [], map }));
	const cat = { x: 416, y: 136, walk: true, stage: "roam" };
	const social = socialClock();
	const move = (p: (typeof team)[number], [x, y]: number[]) => {
		p.x = x;
		p.y = y;
	};
	assert.ok(social.meet(0, 1, team, cat, move));
	assert.equal(social.meet(1, 2, team, cat, move), null);
	assert.equal(social.tick(3, team, move, true)?.begin, null);
	Object.assign(cat, { x: 132, y: 160, walk: false });
	assert.equal(social.tick(4, team, move, true)?.begin, 4);
	assert.equal(social.tick(25, team, move, true), null);
	assert.equal(team[0].x, map.seats[0][0]);
});

it("keeps the late reader in place for ten minutes after arrival, not departure", async () => {
	const { studio } = await import("../motion.js");
	const { rhythm } = await import("../homelife.js");
	const { upstairs } = await import("../routines.js");
	const map = studio();
	const team = map.seats.map(([x, y], i) => ({ x, y, i, map, path: [], trip: null }));
	const routine = upstairs((p: (typeof team)[number], [x, y]: number[]) => {
		p.x = x;
		p.y = y;
	});
	routine.schedule(team, 40, true, false, rhythm(1400));
	const reader = team[4];
	routine.tick(reader, 62);
	routine.tick(reader, 661);
	assert.ok(reader.trip);
	routine.tick(reader, 662);
	assert.equal(reader.trip, null);
});

it("calls Grok from the balcony to tea via the same door instead of skipping his seat", async () => {
	const { studio, plan } = await import("../motion.js");
	const { socialClock } = await import("../social.js");
	const map = studio();
	const team = map.seats.map(([x, y], i) => ({ x, y, i, map, path: [], balcony: i === 1 ? map.balcony[0] : null }));
	const grok = team[1];
	[grok.x, grok.y] = map.balcony[0];
	const clock = socialClock();
	clock.ring(3);
	const meal = clock.tick(3, team, () => {}, true);
	assert.ok(meal);
	assert.equal(meal.team.length, 5);
	assert.equal(grok.balcony, null);
	assert.ok(plan(grok, meal.places[meal.team.indexOf(grok)]));
});

it("keeps lift traffic in the public gallery outside the river bedroom", async () => {
	const { studio, floor, plan } = await import("../motion.js");
	const map = studio();
	for (let x = 44; x <= 202; x += 2) {
		assert.ok(floor(x, -32, map));
		if (x < 140 || x >= 184) assert.equal(floor(x, -48, map), false);
	}
	for (const goal of [...map.skySeats, ...map.beds]) {
		const path = plan({ map, i: 1, x: 24, y: -20 }, goal);
		assert.ok(path);
		assert.ok(path.every(([x, y]: number[]) => x < 52 || x >= 204 || y >= -40));
	}
	assert.ok(plan({ map, i: 5, pet: true, x: 224, y: -48 }, map.bedside));
});

it("walks to every new destination and back through the right threshold, including the landing and pier", async () => {
	const { studio, send, advance, floor } = await import("../motion.js");
	const { outings } = await import("../grounds.js");
	const map = studio();
	for (const [key, target] of Object.entries(outings)) {
		const upper = key.startsWith("cinema") || key === "terrace";
		const seat = map.seats[1];
		const p = { map, i: 1, x: seat[0], y: seat[1], path: [], trip: true };
		for (const goal of [target, seat]) {
			let crossed = false;
			send(p, goal, [p], 0);
			assert.ok(p.path.length, key);
			for (let j = 0; j < 1800 && p.path.length; j++) {
				advance(p, [p], 0.05, j * 0.05);
				assert.ok(floor(p.x, p.y, map), `${key} ${p.x},${p.y}`);
				if (!upper && Math.abs(p.y - 320) < 2) {
					crossed = true;
					assert.ok((p.x >= 252 && p.x <= 292) || (p.x >= 880 && p.x <= 924) || (p.x >= 1584 && p.x <= 1616));
				}
				if (Math.abs(p.x - 1244) < 2) {
					crossed = true;
					assert.ok(upper ? p.y <= 68 && p.y >= 28 : p.y >= 266);
				}
			}
			assert.ok(crossed, key);
			assert.deepEqual([p.x, p.y], goal, key);
		}
	}
	for (const [x, y] of [
		[1244, 115],
		[1564, 133],
		[1712, -30],
		[1956, -60],
		[1792, -150],
		[1450, 254],
		[1356, 114],
	])
		assert.equal(floor(x, y, map), false);
});

it("opens the south deck from both the studio and greenhouse; the bank and rail stay solid", async () => {
	const { floor, studio, plan } = await import("../motion.js");
	const map = studio();
	for (const [x, y] of [
		[272, 320],
		[900, 320],
		[266, 392],
		[536, 392],
		[904, 392],
		[1136, 392],
		[288, 640],
	])
		assert.ok(floor(x, y, map));
	for (const [x, y] of [
		[352, 320],
		[650, 320],
		[1180, 320],
		[410, 392],
		[723, 392],
		[804, 649],
		[240, 630],
		[1370, 355],
	])
		assert.equal(floor(x, y, map), false);
	const path = plan({ x: 348, y: 152, i: 2, map }, map.dock);
	assert.ok(path?.length);
	assert.ok(path.every(([x]: number[]) => x < 400));
});
it("centres the new courtyard view on the house, not the bottom edge, on extra-wide screens", async () => {
	const { camera } = await import("../camera.js");
	const view = document.createElement("div"),
		layer = document.createElement("div"),
		reset = document.createElement("button");
	layer.dataset.court = "true";
	view.getBoundingClientRect = () => new DOMRect(0, 0, 1640, 640);
	Object.defineProperty(layer, "offsetHeight", { value: 960 });
	const lens = camera(view, layer, reset);
	lens.resize();
	reset.click();
	const [, top, , high] = lens.bounds;
	assert.ok(top * 960 < 150 && (top + high) * 960 > 700);
	assert.ok(reset.hidden);
	lens.destroy();
});

it("links the entry steps to the front gate around the east side of the tea pavilion", async () => {
	const { studio, plan, floor } = await import("../motion.js");
	const map = studio();
	const path = plan({ map, x: 1596, y: 284, i: 1 }, map.gate);
	assert.ok(path);
	assert.ok(path.every(([x, y]: number[]) => x >= 1052 && (y >= 524 || x >= 1584)));
	for (const [x, y] of [
		[1596, 336],
		[1596, 508],
		[1520, 578],
		[1376, 596],
		[1196, 592],
	])
		assert.ok(floor(x, y, map));
	assert.equal(floor(1368, 556, map), false);
	assert.equal(floor(1632, 488, map), false);
});

it("fills the width with one continuous scene and pans vertically at minimum zoom", async () => {
	const { camera } = await import("../camera.js");
	const view = document.createElement("div"),
		layer = document.createElement("div"),
		reset = document.createElement("button");
	layer.dataset.court = "true";
	view.getBoundingClientRect = () => new DOMRect(0, 0, 844, 326);
	const lens = camera(view, layer, reset);
	lens.resize();
	const initial = lens.bounds;
	assert.equal(initial[2], 1);
	assert.ok(initial[1] > 0 && initial[3] < 0.67);
	assert.ok(reset.hidden);
	assert.equal(lens.skyHeight, 96);
	layer.dispatchEvent(new WheelEvent("wheel", { deltaY: 1100, clientX: 450, clientY: 200 }));
	assert.deepEqual(lens.bounds, initial);
	view.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
	assert.equal(Math.abs(lens.bounds[1]), 0);
	assert.ok(!reset.hidden);
	for (let i = 0; i < 3; i++) view.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
	assert.ok(Math.abs(lens.bounds[1] + lens.bounds[3] - 1) < 1e-6);
	reset.click();
	assert.deepEqual(lens.bounds, initial);
	view.getBoundingClientRect = () => new DOMRect(0, 0, 1024, 768);
	lens.fitWidth();
	assert.deepEqual(lens.bounds, [0, 0, 1, 1]);
	assert.equal(lens.skyHeight, 367);
	assert.ok(reset.hidden);
	lens.destroy();
});
it("starts a rainy-day chore once and waits for both the line and greenhouse", async () => {
	const { studio } = await import("../motion.js");
	const { socialClock } = await import("../social.js");
	const map = studio();
	const team = map.seats.map(([x, y], i) => ({ x, y, i, path: [], map }));
	const social = socialClock(),
		cat = { x: 416, y: 136, stage: "roam" };
	const route = () => {};
	const tick = (t: number) => social.tick(t, team, route, true, cat, null, true);
	const e = tick(15);
	assert.equal(e.story.kind, "rain");
	team[0].x = 916;
	team[0].y = 220;
	assert.equal(tick(19).begin, null);
	team[2].x = 1336;
	team[2].y = 592;
	assert.equal(tick(40).begin, 40);
	assert.equal(tick(61), null);
	assert.notEqual(tick(140)?.story?.kind, "rain");
});
it("stores only known diary events once per day, shares pause and clears the book", async () => {
	const { keepsakes } = await import("../journal.js");
	const book = keepsakes();
	book.clear();
	book.write("dash");
	assert.equal(book.days.length, 0);
	book.toggle();
	book.write("unknown");
	book.write("groom");
	book.write("groom");
	book.write("sketch");
	assert.deepEqual(book.days[0].codes, ["groom", "sketch"]);
	book.toggle();
	book.write("draft");
	assert.deepEqual(book.days[0].codes, ["groom", "sketch"]);
	book.clear();
	assert.equal(book.days.length, 0);
	book.toggle();
});

it("starts once at the door, shares the walkable map and resets the drink on departure", async () => {
	const { homecoming, threshold, controls } = await import("../homecoming.js");
	const { studio, floor } = await import("../motion.js");
	const div = document.createElement("div");
	div.innerHTML = `<div class="scene"></div>${controls}${threshold}`;
	const $ = (id: string) => div.querySelector<HTMLElement>(id)!;
	let t = 0,
		dinners = 0;
	const map = studio(),
		cat = { i: 5, pet: true, x: 440, y: 168, stage: "roam", until: 0, map },
		actors: unknown[] = [cat];
	const visit = homecoming($, actors, cat, {
		map: () => map,
		now: () => ({ t, minute: 630, season: 2 }),
		say() {},
		focus() {},
		away() {},
		meal() {
			dinners++;
		},
	});
	visit.arrive();
	visit.arrive();
	assert.equal(div.querySelector("dialog[open]"), null);
	$("#me").click();
	assert.ok($("#pour").hidden);
	$("#coat").click();
	$("#foldVisit").click();
	const p = visit.player!;
	assert.equal(actors.length, 2);
	assert.equal(p.x, 1504);
	assert.equal(p.coat, 1);
	assert.equal(visit.drink, 0);
	function walk(key: string) {
		$("#me").click();
		$(`[data-go="${key}"]`).click();
		for (let k = 0; k < 800; k++) {
			t += 0.05;
			visit.tick(0.05, t);
			assert.ok(floor(p.x, p.y, map));
			if (!p.path.length && p.m !== "walk" && !p.retry) break;
		}
	}
	walk("desk");
	assert.deepEqual([p.x, p.y], map.desks[5]);
	assert.equal(p.sit, 1);
	assert.equal(div.querySelector("dialog[open]"), null);
	visit.click(372, 233, "drink5");
	assert.ok(!$("#pour").hidden);
	$("#pour button:nth-child(3)").click();
	assert.equal(visit.drink, 2);
	walk("pat");
	assert.equal(p.m, "pet");
	walk("dinner");
	assert.deepEqual([p.x, p.y], map.guest);
	assert.equal(dinners, 1);
	walk("bedroom");
	assert.deepEqual([p.x, p.y], [144, -64]);
	assert.equal(map.lift?.rider, null);
	$("#me").click();
	$("#goodbye").click();
	assert.equal(visit.player, null);
	assert.equal(visit.drink, 0);
	assert.equal(actors.length, 1);
	assert.equal($("#me").textContent, "回家");
	assert.ok($("#locate").hidden);
	$("#me").click();
	assert.equal(actors.length, 2);
	assert.equal(p.x, 1504);
	assert.equal(p.y, 288);
	assert.equal(visit.drink, 0);
});
it("walks both diagonal pairs and cardinal directions without leaving the deck", async () => {
	const { studio, advance, send, floor } = await import("../motion.js");
	const map = studio();
	const facing = new Set<string>();
	for (const dx of [-1, 0, 1])
		for (const dy of [-1, 0, 1]) {
			if (!dx && !dy) continue;
			const p = { i: 2, map, x: 600, y: 360, dir: 1, face: "front", path: [] };
			send(p, [600 + dx * 20, 360 + dy * 16], [p], 0);
			for (let n = 0; n < 60 && p.path.length; n++) {
				advance(p, [p], 0.04, n * 0.04);
				assert.ok(floor(p.x, p.y, map));
				facing.add(p.face + (p.face === "front" || p.face === "back" ? 0 : p.dir));
			}
		}
	assert.equal(facing.size, 8);
});
it("changes clothes and expression with the current scene", async () => {
	const { attire, mood } = await import("../residents.js");
	const q = { x: 230, y: 176, m: "idle", i: 1 };
	assert.equal(attire(q, 3, 600), "常服");
	assert.equal(attire(q, 1, 1360), "睡衣");
	q.y = 500;
	assert.equal(attire(q, 1, 600), "出门外套");
	assert.equal(attire(q, 3, 600), "围巾和冬衣");
	assert.equal(mood({ ...q, waving: 5 }, 4), "笑了");
	assert.equal(mood({ ...q, m: "tucked" }, 3), "困了");
});

it("uses a handle only on crossings, turns back and shuts the leaf after passing", async () => {
	const { studio, send, advance } = await import("../motion.js");
	const { bedrooms } = await import("../doors.js");
	const base = studio();
	const doors = bedrooms(base, () => {}),
		map = { ...base, doors };
	for (let i = 0; i < 5; i++) {
		const p = { map, i, x: 1008, y: -52, path: [] as number[][], handle: null as null | { back: boolean } };
		let t = 0;
		for (const goal of [map.beds[i], [24, -20]]) {
			const poses = new Set();
			send(p, goal, [p], t);
			for (let k = 0; k < 700 && p.path.length; k++) {
				t += 0.05;
				doors.update([p], t, 0.05, true, false);
				advance(p, [p], 0.05, t);
				if (p.handle) poses.add(p.handle.back);
				assert.ok(doors.leaves.every((d, j) => j === i + 1 || d.active.size === 0));
			}
			assert.deepEqual([p.x, p.y], goal);
			assert.equal(poses.size, 2);
		}
	}
});
it("keeps visitors on the landing and lets the cat wait for an opening", async () => {
	const { studio, send, advance } = await import("../motion.js");
	const { bedrooms } = await import("../doors.js");
	const base = studio();
	let calls = 0;
	const doors = bedrooms(base, () => {
			calls++;
		}),
		map = { ...base, doors };
	const owner = { map, x: 144, y: -64, i: 6, owner: true, path: [] };
	const cat = { map, x: 224, y: -40, pet: true, i: 5, path: [] };
	const friend = { map, x: 316, y: -40, i: 2, path: [] };
	let t = 0;
	doors.toggle();
	doors.toggle();
	assert.equal(doors.leaves[0].rest, 0);
	function walk(p: typeof friend, steps: number) {
		const actors = [p, owner];
		for (let k = 0; k < steps; k++) {
			t += 0.05;
			doors.update(actors, t, 0.05, false, false);
			advance(p, actors, 0.05, t);
		}
	}
	send(friend, map.landingVisit, [friend, owner], t);
	walk(friend, 95);
	assert.deepEqual([friend.x, friend.y], map.landingVisit);
	send(friend, map.bedside, [friend, owner], t);
	walk(friend, 45);
	assert.ok(friend.y >= -46);
	send(cat, map.bedside, [cat, owner], t);
	walk(cat, 36);
	assert.equal(calls, 1);
	assert.ok(cat.y >= -46);
	doors.toggle();
	walk(cat, 45);
	assert.deepEqual([cat.x, cat.y], map.bedside);
	doors.toggle();
	doors.toggle();
	send(cat, [224, -40], [cat, owner], t);
	walk(cat, 95);
	assert.deepEqual([cat.x, cat.y], [224, -40]);
	assert.equal(doors.leaves[0].angle, 0);
});

it("uses the actual chair, bed and seats instead of asking the owner to configure them", async () => {
	const { homecoming, threshold, controls, furniture } = await import("../homecoming.js");
	const { studio, floor } = await import("../motion.js");
	const { bedrooms } = await import("../doors.js");
	const div = document.createElement("div");
	div.innerHTML = `<div class="scene"></div>${controls}${threshold}`;
	const $ = (id: string) => div.querySelector<HTMLElement>(id)!;
	const base = studio(),
		map = { ...base, doors: bedrooms(base, () => {}) };
	let t = 0;
	const cat = { pet: true, i: 5, map, x: 480, y: 108 },
		reader = { i: 1, map, x: 448, y: 276, trip: { destination: "nook" } },
		actors: unknown[] = [cat, reader];
	const visit = homecoming($, actors, cat, {
		map: () => map,
		now: () => ({ t, season: 1, minute: 700 }),
		focus() {},
		say() {},
		play() {},
	});
	visit.arrive();
	const p = visit.player!;
	const tick = () => {
		t += 0.06;
		map.doors.update(actors, t, 0.06, false, false);
		visit.tick(0.06, t);
		assert.ok(floor(p.x, p.y, map));
	};
	function tap(x: number, y: number) {
		assert.equal(visit.click(x, y, furniture(x, y)), true);
		for (let k = 0; k < 1200; k++) {
			tick();
			if (!p.path.length && !p.retry && p.m !== "walk") break;
		}
		for (let j = 0; j < 12; j++) tick();
		assert.equal(div.querySelector("dialog[open]"), null);
	}
	tap(348, 249);
	assert.equal(p.sit, 1);
	assert.deepEqual([p.x, p.y], map.desks[5]);
	tap(97, -98);
	assert.equal(p.m, "tucked");
	assert.equal(p.recline, 1);
	assert.equal(map.lift?.rider, null);
	assert.equal(map.doors.leaves[0].active.size, 0);
	tap(80, -112);
	assert.equal(p.m, "idle");
	assert.equal(p.recline, 0);
	tap(342, 41);
	assert.equal(p.lounge, "balcony");
	assert.equal(p.face, "back");
	assert.deepEqual([p.x, p.y], map.balcony[1]);
	tap(452, 112);
	assert.equal(p.lounge, "sofa");
	tap(470, 258);
	assert.equal(p.lounge, "nook");
	assert.notEqual(p.x, reader.x);
	tap(1368, 10);
	assert.equal(p.lounge, "cinema");
	tap(664, 498);
	assert.equal(p.lounge, "swing");
	tap(1492, 444);
	assert.equal(p.lounge, "tea");
});
