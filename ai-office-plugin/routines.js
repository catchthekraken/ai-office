// Upstairs trips reuse the resident's position and path. A destination is held
// through the outward walk and the stay, never by a second copy of a resident.
export function upstairs(route) {
	let next = 32,
		turn = 0,
		watch = null;
	function free(p) {
		return !(p.trip || p.social || p.balcony || p.returning || p.cushion || p.spin);
	}
	function depart(p, t, destination = "bed", place = 0) {
		if (!free(p) || p.map.reservedSeat === destination) return false;
		const goal =
			destination === "bed" ? p.map.beds[p.i] : destination === "stars" ? p.map.skySeats[place] : p.map[destination];
		if (!goal) return false;
		p.trip = { destination, goal, deadline: t + 90, arrived: null };
		p.activity = null;
		p.atDesk = false;
		p.pauseUntil = 0;
		p.out = true;
		route(p, goal);
		return true;
	}
	function harvest(people, t) {
		const [x, y] = people[0].map.harvest;
		const distance = (p) => Math.abs(p.x - x) + Math.abs(p.y - y);
		return [...people]
			.sort((a, b) => distance(a) - distance(b))
			.find((p) => free(p) && !p.out && p.y > 0 && depart(p, t, "harvest"));
	}
	function invite(people, t, destination) {
		if (people.some((p) => p.trip?.destination === destination)) return null;
		return [...people]
			.sort((a, b) => Math.abs(b.x) - Math.abs(a.x))
			.find((p) => !p.out && !p.path.length && !p.retry && depart(p, t, destination));
	}
	// Reserve both positions before the social clock can assign anyone to supper.
	function stargaze(people, t) {
		if (watch) return watch;
		const waiting = people.find((p) => p.trip?.destination === "stars");
		const group = waiting ? [waiting] : [];
		const available = people.filter((p) => free(p) && !p.out && !p.path.length && !p.retry).sort((a, b) => b.x - a.x);
		if (available.length + group.length < 2) return null;
		for (const p of available) {
			if (group.length === 2) break;
			if (depart(p, t, "stars", group.length)) group.push(p);
		}
		watch = { group, start: null, deadline: t + 98 };
		for (const p of group) p.trip.deadline = watch.deadline;
		return watch;
	}
	function schedule(people, t, night, reduced, period) {
		if (reduced || t < next) return;
		next = t + 6;
		const away = people.filter((p) => p.trip);
		if (period)
			for (const p of away)
				if (p.trip.period && !watch?.group.includes(p) && p.trip.period !== period.name && p.trip.arrived != null)
					home(p, t);
		if (away.length >= (night ? 2 : 1)) return;
		if (period) {
			const p = people[period.resident];
			if (
				!p.path.length &&
				!p.retry &&
				!away.some((q) => q.trip?.destination === period.visit) &&
				depart(p, t, period.visit)
			) {
				p.trip.period = period.name;
				p.trip.stay = period.quiet;
				next = t + (night ? 54 : 100);
				return;
			}
			if (period.name === "夜读" && p.trip?.destination === "nook") {
				const sleeper = people.find((q) => free(q) && !q.path.length && !q.retry);
				if (sleeper && depart(sleeper, t, "bed")) {
					sleeper.trip.period = period.name;
					sleeper.trip.stay = 240;
					next = t + 60;
				}
			}
			return;
		}
		const stars = night && turn % 3 === 1 && !away.some((p) => p.trip.destination === "stars");
		for (let i = 0; i < people.length; i++) {
			const p = people[(turn + i) % people.length];
			if (p.path.length || p.retry) continue;
			if (depart(p, t, stars ? "stars" : !night && turn % 2 === 0 ? "nook" : "bed")) {
				turn += i + 1;
				next = t + (night ? 28 : 85);
				break;
			}
		}
	}
	function home(p, t) {
		p.trip = null;
		p.out = false;
		p.returning = true;
		p.breakAt = t + 42;
		p.atDesk = false;
		route(p, p.map.seats[p.i]);
	}
	function tick(p, t) {
		const trip = p.trip;
		if (!trip) return;
		if (trip.arrived === null && !p.path.length && !p.retry && Math.hypot(p.x - trip.goal[0], p.y - trip.goal[1]) < 1)
			trip.arrived = t;
		if (watch?.group.includes(p)) {
			if (watch.start === null && watch.group.every((q) => q.trip?.arrived != null)) watch.start = t;
			if (t < (watch.start === null ? watch.deadline : watch.start + 24)) return;
			const { group } = watch;
			watch = null;
			for (const q of group) home(q, t);
			return;
		}
		if (
			t >=
			(trip.arrived === null ? trip.deadline : trip.arrived + (trip.stay ?? (trip.destination === "bed" ? 34 : 21)))
		)
			home(p, t);
	}

	return {
		depart,
		schedule,
		change(t) {
			next = t + 7;
		},
		tick,
		invite,
		stargaze,
		harvest,
		get watch() {
			return watch;
		},
	};
}
