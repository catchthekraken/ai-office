import { gatheringFor } from "./homelife.js";
// Short gatherings in the shared house.
export function gathering(map, people, supper, family = false) {
	const available = people.filter((p) => {
		if (p.trip || p.cushion || p.spin) return false;
		if (family && !map.tall && p.y >= 0 && !p.yielding && p !== map.lift?.rider) return true;
		return !p.balcony && !p.returning;
	});
	if (available.length < 2) return null;
	const meal = supper && (available.length >= 3 || (family && !map.tall));
	const count = meal ? (family && !map.tall ? Math.min(5, available.length) : 3) : 2;
	for (let i = available.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[available[i], available[j]] = [available[j], available[i]];
	}
	const team = available.slice(0, count).sort((a, b) => a.x - b.x);
	const places = meal
		? map.tall
			? [
					[164, 472],
					[216, 460],
					[268, 472],
				]
			: map.dining.slice(0, count).sort((a, b) => a[0] - b[0] || a[1] - b[1])
		: map.tall
			? [
					[116, 308],
					[188, 308],
				]
			: [
					[240, 192],
					[300, 192],
				];
	return { team, places, supper: meal };
}
export function socialClock() {
	let event = null,
		next = 14,
		supper = false,
		bell = false,
		turn = 0,
		rainDone = false,
		retryRain = 0;
	function begin(group, t, route) {
		event = { ...group, begin: null, until: t + (group.story ? 94 : group.supper ? 68 : 21) };
		group.team.forEach((p, j) => {
			p.social = true;
			p.returning = false;
			p.balcony = null;
			p.stay = 0;
			p.out = true;
			p.pauseUntil = 0;
			p.activity = null;
			route(p, group.places[j]);
		});
		return event;
	}
	function finish(t, route) {
		if (event)
			for (const p of event.team) {
				p.social = false;
				p.returning = true;
				p.activity = null;
				p.atDesk = false;
				p.pauseUntil = 0;
				p.out = false;
				p.breakAt = t + 15;
				route(p, p.map.seats[p.i]);
			}
		event = null;
		next = bell ? t + 1 : t + 30 + Math.random() * 18;
	}
	return {
		meet(i, t, people, cat, route) {
			if (event || bell) return null;
			const group = gatheringFor(i, people, cat);
			return group ? begin(group, t, route) : null;
		},
		ring(t) {
			if (event?.supper) return;
			bell = true;
			next = t;
		},
		reset(t) {
			bell = false;
			if (event) for (const p of event.team) p.social = false;
			event = null;
			next = t + 14;
		},
		/** @param {{x:number,y:number,stage:string}|null} cat */
		tick(t, people, route, enabled, cat = null, period = null, raining = false) {
			if (!raining) rainDone = false;
			if (event) {
				if (event.story?.kind === "rain" && event.begin != null && t - event.begin >= 8) rainDone = true;
				if (!enabled || t > event.until || (bell && !event.supper)) {
					finish(t, route);
					return null;
				}
				if (
					event.begin == null &&
					(!event.cat ||
						(!event.cat.walk &&
							event.cat.stage === "roam" &&
							Math.hypot(event.cat.x - event.story.cat[0], event.cat.y - event.story.cat[1]) < 1)) &&
					event.team.every(
						(p, j) =>
							Math.hypot(p.x - event.places[j][0], p.y - event.places[j][1]) < 1 && !p.path.length && !p.retry,
					)
				) {
					event.begin = t;
					event.until = t + (event.story ? 19 : event.supper ? 26 : 6);
				}
				return event;
			}
			if (!enabled) return null;
			if (!bell && raining && !rainDone && cat && t >= retryRain) {
				retryRain = t + 5;
				const chore = gatheringFor(7, people, cat);
				if (chore) return begin(chore, t, route);
			}
			if (t < next) return null;
			next = t + 6;
			if (!bell && period?.name === "夜读") {
				next = t + 100;
				return null;
			}
			if (!bell && cat && (!supper || period?.name !== "晚饭")) {
				const choice = [0, 4, 5, 6, 1, 2, 3][turn % 7];
				const scene = gatheringFor(raining && choice === 5 ? 4 : choice, people, cat);
				turn++;
				if (scene) {
					supper = true;
					return begin(scene, t, route);
				}
			}
			const group = gathering(people[0].map, people, bell || supper || period?.name === "晚饭", bell);
			if (!group || (bell && !group.supper)) return null;
			bell = false;
			supper = !group.supper;
			return begin(group, t, route);
		},
	};
}
