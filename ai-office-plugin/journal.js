import { drawDiary, lines } from "./everyday.js";
import { spreads, treasures } from "./haven.js";

const key = "local.ai-office.hearth.v1";
const names = ["春 · 樱", "夏 · 萤", "秋 · 枫", "冬 · 雪"];
// Only small game illustrations, fixed titles and dates. Never keep manual photos.
function thumbnail(paper) {
	if (!paper) return "";
	const c = document.createElement("canvas");
	c.width = 112;
	c.height = 64;
	const g = c.getContext("2d");
	const w = paper.width - 56,
		h = paper.height - 100,
		k = Math.min(112 / w, 64 / h);
	g.fillStyle = "#25303e";
	g.fillRect(0, 0, 112, 64);
	g.drawImage(paper, 28, 28, w, h, (112 - w * k) / 2, (64 - h * k) / 2, w * k, h * k);
	const pixels = g.getImageData(0, 0, 112, 64)?.data;
	return pixels ? btoa(String.fromCharCode(...pixels)) : "";
}
function restore(raw) {
	if (typeof raw !== "string" || raw.length !== 38232 || !/^[A-Za-z0-9+/]+={0,2}$/.test(raw)) return null;
	try {
		const c = document.createElement("canvas");
		c.width = 112;
		c.height = 64;
		const g = c.getContext("2d"),
			im = g.createImageData(112, 64),
			bytes = atob(raw);
		if (bytes.length !== im.data.length) return null;
		for (let j = 0; j < bytes.length; j++) im.data[j] = bytes.charCodeAt(j);
		g.putImageData(im, 0, 0);
		return c;
	} catch {
		return null;
	}
}
export function keepsakes() {
	const decor = { bed: 0, item: 0 },
		entries = [],
		days = [],
		books = new Set(),
		frames = [];
	let local = true,
		enabled = true;
	function index() {
		books.clear();
		frames.length = 0;
		for (const e of entries) {
			if (/^read[012]$/.test(e.tag)) books.add(+e.tag.at(-1));
			if (e.image && frames.length < 4) frames.push(e.image);
		}
	}
	try {
		const data = JSON.parse(window.localStorage.getItem(key) || "{}");
		enabled = data.enabled !== false;
		if (Number.isInteger(data.bed) && spreads[data.bed]) decor.bed = data.bed;
		if (Number.isInteger(data.item) && treasures[data.item]) decor.item = data.item;
		if (Array.isArray(data.days))
			for (const day of data.days.slice(0, 30)) {
				if (!/^\d{4}-\d\d-\d\d$/.test(day?.day) || !Array.isArray(day.codes)) continue;
				const codes = day.codes.filter((k) => typeof k === "string" && Object.hasOwn(lines, k)).slice(0, 20);
				if (codes.length) days.push({ day: day.day, codes });
			}
		if (Array.isArray(data.entries))
			for (const e of data.entries.slice(0, 40))
				if (typeof e?.title === "string" && typeof e.tag === "string" && /^\d{4}-\d\d-\d\d$/.test(e.day)) {
					const image = restore(e.raw);
					entries.push({
						title: e.title.slice(0, 50),
						tag: e.tag.slice(0, 32),
						day: e.day,
						raw: image ? e.raw : "",
						image,
					});
				}
		index();
	} catch {
		local = false;
	}
	function save() {
		try {
			window.localStorage.setItem(
				key,
				JSON.stringify({
					...decor,
					days,
					enabled,
					entries: entries.map(({ tag, title, day, raw }) => ({ tag, title, day, raw })),
				}),
			);
			local = true;
		} catch {
			local = false;
		}
	}
	function note(tag, title, paper) {
		if (!enabled || entries.some((e) => e.tag === tag)) return;
		const d = new Date(),
			day = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join(
				"-",
			);
		let raw = "";
		try {
			raw = thumbnail(paper);
		} catch {
			local = false;
		}
		entries.unshift({ tag, title, day, raw, image: restore(raw) });
		entries.length = Math.min(40, entries.length);
		index();
		save();
	}
	return {
		days,
		write(code) {
			if (!enabled || !Object.hasOwn(lines, code)) return;
			const d = new Date(),
				day = [
					d.getFullYear(),
					String(d.getMonth() + 1).padStart(2, "0"),
					String(d.getDate()).padStart(2, "0"),
				].join("-");
			if (days[0]?.day !== day) {
				days.unshift({ day, codes: [] });
				days.length = Math.min(30, days.length);
			}
			if (days[0].codes.includes(code)) return;
			days[0].codes.push(code);
			save();
		},
		entries,
		books,
		frames,
		decor,
		save,
		note,
		get enabled() {
			return enabled;
		},
		get local() {
			return local;
		},
		toggle() {
			enabled = !enabled;
			save();
		},
		clear() {
			entries.length = days.length = 0;
			decor.bed = decor.item = 0;
			enabled = false;
			index();
			save();
		},
	};
}
export function journal($, store, actions) {
	const dialog = $("#journal"),
		body = $("#memories"),
		label = $("#archiveHint");
	let month = new Date();
	month.setDate(1);
	let pageIndex = 0,
		selected = 0,
		confirm = false;
	function draw() {
		const tab = ["回忆", "布置", "相约", "日记"][selected];
		$("#journalTitle").textContent = `河景房 · ${tab}`;
		for (const [j, btn] of [...dialog.querySelectorAll("[data-page]")].entries())
			btn.setAttribute("aria-pressed", String(selected === j));
		body.replaceChildren();
		const add = (type, text, parent = body) => {
			const el = document.createElement(type);
			el.textContent = text;
			parent.append(el);
			return el;
		};
		function button(text, fn, parent = body) {
			const b = add("button", text, parent);
			b.onclick = fn;
			return b;
		}
		label.textContent = !store.local
			? "本地存储不可用，新的回忆只在这次打开时保留。"
			: store.enabled
				? "仅此浏览器 · 自动留存特别瞬间的小图、日期、日记和房间布置。手拍不留存。"
				: "自动纪念已关闭 · 布置仍在此浏览器保存。";
		if (selected === 3) {
			drawDiary(add, button, store.days, pageIndex, (i) => {
				pageIndex = i;
				draw();
				dialog.scrollTop = 0;
			});
			return;
		}
		if (selected === 1) {
			const { decor } = store;
			add("b", "换一床被子");
			const row = add("div", "");
			for (const [i, [name]] of spreads.entries())
				button(
					name,
					() => {
						decor.bed = i;
						store.save();
						draw();
					},
					row,
				).setAttribute("aria-pressed", String(i === decor.bed));
			add("b", "床头想放什么？");
			const line = add("div", "");
			for (const [i, name] of treasures.entries())
				button(
					name,
					() => {
						decor.item = i;
						store.save();
						draw();
					},
					line,
				).setAttribute("aria-pressed", String(decor.item === i));
			add("b", "窗外的季节 · 预览不改变天气");
			const seasons = add("div", "");
			for (const [j, name] of ["随月份", ...names].entries())
				button(
					name,
					() => {
						actions.season(j - 1);
						dialog.close();
					},
					seasons,
				).setAttribute("aria-pressed", String(actions.current() === j - 1));
			button("回房间看看", () => {
				dialog.close();
				actions.room();
			});
			return;
		}
		if (selected === 2) {
			add("p", "等伙伴们走到一起，故事才会开始。忙的时候可以稍后再邀。");
			for (const [i, name] of actions.stories.entries())
				button(name, () => {
					dialog.close();
					actions.meet(i);
				});
			return;
		}
		const y = month.getFullYear(),
			m = month.getMonth();
		const line = add("div", "");
		button(
			"‹",
			() => {
				month.setMonth(m - 1);
				draw();
			},
			line,
		);
		add("b", `${y} 年 ${m + 1} 月`, line);
		button(
			"›",
			() => {
				month.setMonth(m + 1);
				draw();
			},
			line,
		);
		button(
			"今天",
			() => {
				month = new Date();
				month.setDate(1);
				draw();
			},
			line,
		);
		const calendar = add("section", "");
		calendar.className = "dates";
		for (const day of "日一二三四五六") add("small", day, calendar);
		const list = store.entries.filter((e) => e.day.startsWith(`${y}-${String(m + 1).padStart(2, "0")}-`));
		for (let j = 0; j < month.getDay(); j++) add("span", "", calendar);
		for (let j = 1; j <= new Date(y, m + 1, 0).getDate(); j++) {
			const day = add("span", String(j), calendar);
			if (list.some((e) => +e.day.slice(-2) === j)) day.className = "marked";
		}
		if (!list.length) add("p", "这个月还没有印记。读完一本书，或邀伙伴相聚吧。");
		for (const e of list) {
			const row = add("article", "");
			if (e.image) row.append(e.image);
			add("span", `${e.day.slice(-2)} 日 · ${e.title}`, row);
		}
		const controls = add("div", "");
		button(
			store.enabled ? "暂停自动纪念" : "开启自动纪念",
			() => {
				store.toggle();
				draw();
			},
			controls,
		);
		button(
			confirm ? "确认清空并停用" : "清空回忆、日记和布置",
			() => {
				if (confirm) store.clear();
				confirm = !confirm;
				draw();
			},
			controls,
		);
		if (confirm)
			button(
				"取消",
				() => {
					confirm = false;
					draw();
				},
				controls,
			);
	}
	function show(page = 0) {
		selected = page;
		pageIndex = 0;
		confirm = false;
		draw();
		if (!dialog.open) dialog.showModal();
	}
	dialog.querySelectorAll("[data-page]").forEach((b, i) => {
		b.onclick = () => show(i);
	});
	$("#journalClose").onclick = () => dialog.close();
	return show;
}
