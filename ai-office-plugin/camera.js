import { worldHeight, worldWidth } from "./courtyard.js";
// The scene and its hit testing share the same transform, even while coasting.
export function camera(view, layer, reset) {
	const court = layer.dataset?.court === "true",
		points = new Map(),
		reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
	let scale = 1,
		x = 0,
		y = 0,
		width = 0,
		span = 0,
		height = 0,
		depth = 0,
		drag = false,
		origin,
		layout,
		vx = 0,
		vy = 0,
		last = 0,
		raf = 0,
		timer = 0,
		following = false;
	const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
	function coordinates() {
		return [
			scale,
			x === 0 ? 0 : (width / 2 - x) / (span * scale),
			scale === 1 && Math.abs(y - homeY()) < 1 ? -1 : y === 0 ? 0 : (height / 2 - y) / (depth * scale),
		];
	}
	function save() {
		if (court || !layout || !width || !height) return;
		try {
			sessionStorage.setItem("local.ai-office.camera.courtyard", JSON.stringify(coordinates()));
		} catch {}
	}
	function stop() {
		following = false;
		cancelAnimationFrame(raf);
		raf = 0;
		vx = vy = 0;
	}
	// Wide screens crop the river and lawn evenly, never the entire upstairs.
	function homeY() {
		if (depth < height) return court ? height - depth : (height - depth) / 2;
		return court ? Math.min(0, Math.max(height - depth, height * 0.52 - depth * 0.456)) : height - depth;
	}

	function apply() {
		x = span * scale < width ? (width - span * scale) / 2 : clamp(x, width - span * scale, 0);
		y = depth * scale < height ? (height - depth * scale) / (court ? 1 : 2) : clamp(y, height - depth * scale, 0);
		layer.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
		reset.hidden = !following && scale === 1 && x > -2 && Math.abs(y - homeY()) < 2;
		const label = following ? "停止跟随" : scale === 1 ? "复位" : `${Math.round(scale * 100)}% · 还原`;
		if (reset.textContent !== label) reset.textContent = label;
	}
	function resize() {
		const rect = view.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		const fit = court;
		const extent = fit ? rect.width : Math.max(rect.width, layer.offsetWidth || 0),
			vertical = fit ? (rect.width * worldHeight) / worldWidth : Math.max(rect.height, layer.offsetHeight || 0);
		if (layout && width === rect.width && height === rect.height && span === extent && depth === vertical) return;
		const resume = following;
		stop();
		points.clear();
		let state = layout ? coordinates() : [1, 0, -1];
		if (!layout && !court) {
			try {
				const v = JSON.parse(sessionStorage.getItem("local.ai-office.camera.courtyard"));
				if (Array.isArray(v) && v.length === 3 && v.every(Number.isFinite)) state = v;
			} catch {}
		}
		layout = true;
		width = rect.width;
		height = rect.height;
		depth = vertical;
		span = extent;
		scale = clamp(state[0], 1, 3);
		x = state[1] ? width / 2 - span * scale * state[1] : 0;
		y = state[2] === -1 ? homeY() : state[2] ? height / 2 - depth * scale * state[2] : 0;
		following = resume;
		apply();
	}
	function home() {
		stop();
		points.clear();
		scale = 1;
		x = 0;
		y = homeY();
		apply();
		save();
	}
	function zoom(z, a, b = a) {
		const next = clamp(z, 1, 3);
		x = b.x - ((a.x - x) * next) / scale;
		y = b.y - ((a.y - y) * next) / scale;
		scale = next;
		apply();
	}
	function local(e) {
		const rect = view.getBoundingClientRect();
		return { x: e.clientX - rect.left, y: e.clientY - rect.top };
	}
	function center() {
		const [a, b = a] = points.values();
		return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)) };
	}
	function coast(now) {
		const dt = clamp(now - last, 1, 32);
		last = now;
		const oldX = x,
			oldY = y;
		x += vx * dt;
		y += vy * dt;
		apply();
		const decay = Math.exp(-dt / 98);
		vx = oldX === x ? 0 : vx * decay;
		vy = oldY === y ? 0 : vy * decay;
		if (Math.hypot(vx, vy) > 0.025) raf = requestAnimationFrame(coast);
		else {
			stop();
			save();
		}
	}
	layer.onpointerdown = (e) => {
		if (e.button !== 0 || points.size >= 2) return;
		stop();
		apply();
		const a = local(e);
		if (!points.size) {
			drag = false;
			origin = a;
		} else drag = true;
		points.set(e.pointerId, a);
		last = performance.now();
		e.target.setPointerCapture?.(e.pointerId);
	};
	layer.onpointermove = (e) => {
		if (!points.has(e.pointerId)) return;
		const a = center(),
			v = local(e);
		if (!drag && Math.hypot(v.x - origin.x, v.y - origin.y) < 5) return;
		drag = true;
		points.set(e.pointerId, v);
		const b = center(),
			now = performance.now(),
			dt = Math.max(12, now - last);
		last = now;
		if (points.size === 1 && e.pointerType === "touch") {
			vx = clamp((b.x - a.x) / dt, -1, 1);
			vy = clamp((b.y - a.y) / dt, -1, 1);
		}
		zoom((scale * b.d) / a.d, a, b);
	};
	layer.onpointerup =
		layer.onpointercancel =
		layer.onlostpointercapture =
			(e) => {
				if (!points.delete(e.pointerId) || points.size) return;
				const now = performance.now();
				if (scale > 1 && scale < 1.035) zoom(1, { x: width / 2, y: height / 2 });
				if (!reduced?.matches && e.type === "pointerup" && now - last < 75 && Math.hypot(vx, vy) > 0.1) {
					last = now;
					raf = requestAnimationFrame(coast);
				} else save();
			};
	layer.addEventListener(
		"click",
		(e) => {
			if (drag && e.detail) {
				e.preventDefault();
				e.stopImmediatePropagation();
			}
		},
		true,
	);
	layer.addEventListener(
		"wheel",
		(e) => {
			if (e.ctrlKey || e.metaKey) return;
			e.preventDefault();
			stop();
			if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
				x -= e.deltaX || e.deltaY;
				apply();
			} else zoom(scale * Math.exp(-e.deltaY * (e.deltaMode ? 0.04 : 0.0018)), local(e));
			clearTimeout(timer);
			timer = setTimeout(save, 160);
		},
		{ passive: false },
	);
	layer.ondblclick = (e) => {
		if (e.target.id === "room") {
			if (scale !== 1) home();
			else {
				zoom(1.8, local(e));
				save();
			}
		}
	};
	view.onkeydown = (e) => {
		if (e.key === "Escape" || e.key === "0") home();
		else if (["ArrowUp", "ArrowDown"].includes(e.key)) {
			e.preventDefault();
			stop();
			y += height * (e.key === "ArrowUp" ? 0.42 : -0.42);
			apply();
			save();
		} else if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
			e.preventDefault();
			stop();
			x += width * (e.key === "ArrowLeft" ? 0.45 : -0.45);
			apply();
			save();
		} else if (["+", "=", "-"].includes(e.key)) {
			e.preventDefault();
			stop();
			zoom(scale * (e.key === "-" ? 0.8 : 1.25), { x: width / 2, y: height / 2 });
			save();
		}
	};
	function go(u, v, z = 1.6) {
		stop();
		points.clear();
		const a = x,
			b = y,
			s = scale,
			began = performance.now(),
			endX = clamp(width * 0.5 - span * u * z, width - span * z, 0),
			endY = clamp(height * 0.5 - depth * v * z, height - depth * z, 0);
		function pan(now) {
			const f = reduced?.matches ? 1 : clamp((now - began) / 500, 0, 1),
				k = f * f * (3 - 2 * f);
			scale = s + (z - s) * k;
			x = a + (endX - a) * k;
			y = b + (endY - b) * k;
			apply();
			if (f < 1) raf = requestAnimationFrame(pan);
			else {
				raf = 0;
				save();
			}
		}
		pan(began);
	}
	reset.onclick = () => {
		if (!following) {
			home();
			return;
		}
		stop();
		apply();
		save();
	};
	return {
		fitWidth() {
			resize();
			home();
		},
		resize,
		go,
		follow() {
			stop();
			following = true;
			scale = Math.max(scale, 1.6);
		},
		track(u, v, dt) {
			if (!following) return;
			const k = 1 - Math.exp(-dt * 6);
			x += (width * 0.5 - span * u * scale - x) * k;
			y += (height * 0.53 - depth * v * scale - y) * k;
			apply();
		},
		get following() {
			return following;
		},
		get skyHeight() {
			return court && span ? 96 + Math.ceil((Math.max(0, height - depth) * worldWidth) / span) : 96;
		},
		get photoBounds() {
			return [
				(-x * worldWidth) / (span * scale),
				this.skyHeight - 96 - (y * worldHeight) / (depth * scale),
				(width * worldWidth) / (span * scale),
				(height * worldHeight) / (depth * scale),
			];
		},
		get bounds() {
			return [
				Math.max(0, -x / (scale * span)),
				Math.max(0, -y / (scale * depth)),
				Math.min(1, width / (span * scale)),
				Math.min(1, height / (depth * scale)),
			];
		},
		westBay() {
			go(193 / worldWidth, 0, span ? Math.min(3, (width * worldWidth) / (span * 378)) : 2);
		},
		focusRiver(fraction) {
			stop();
			scale = 2;
			x = width * 0.5 - span * fraction * scale;
			y = 0;
			apply();
			save();
		},
		atRiver(fraction) {
			return (
				scale > 1.1 &&
				y > -height * 0.24 &&
				x + span * scale * fraction >= 0 &&
				x + span * scale * fraction <= width
			);
		},
		destroy() {
			stop();
			clearTimeout(timer);
			save();
		},
		get ratio() {
			return Math.sqrt(scale);
		},
	};
}
