import { advance, floor, near, send } from "./motion.js";
import { portrait } from "./residents.js";
export const threshold = `<dialog id="visitor" aria-labelledby="visitTitle"><div class="line"><b id="visitTitle">回到栖岸</b><button id="foldVisit">收好</button></div>
<section><canvas width="96" height="96" aria-label="我的像素形象"></canvas><div><button id="hair">发型</button><button id="tone">肤色</button><button id="coat">衣服</button></div></section>
<p id="visitHelp"></p><div id="destinations"><button data-go="desk">我的座位</button><button data-go="dinner">一起吃饭</button><button data-go="pat">摸摸年糕</button><button data-go="bedroom">河景房</button><button data-go="walkway">去木廊</button><button data-go="pier">去河边</button></div>
<section id="doorActions" hidden><button id="changeDoor">开关房门</button><button id="doorCall">请伙伴来敲门</button></section><section id="pour" hidden><b>桌上的杯子</b><div><button>空杯</button><button>清水</button><button>红茶</button><button>牛奶</button></div></section>
<footer><button id="chairColor">椅子配色</button><button id="decorate">房间布置</button><button id="goodbye">离开家</button></footer></dialog>`;
export const controls = `<div id="steps" hidden><button id="me">我</button><button id="locate">找我</button></div>`;
export const clothesCSS = `#visitor[data-cup] > :not(.line):not(#pour),#visitor[data-cup] #pour b{display:none}#visitor[data-cup]{width:min(92vw,340px)}#visitor{width:min(92vw,410px);background:#253344;border:3px solid #c99562;padding:14px}#visitor button,#steps button{font-size:13px;height:32px;padding:0 11px;background:#46516b;color:#fff2ce;border-color:#1d2437}#visitor .line,#visitor footer,#visitor section,#visitor section div,#steps,#destinations{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}#visitor .line,#visitor footer{justify-content:space-between}#visitor section{margin:10px auto;gap:14px}#visitor section:first-of-type div{display:grid}#visitor canvas{width:120px}#visitor p{margin:9px 0;font-size:13px;color:#efddb3}#visitor footer{margin-top:12px}#steps{position:absolute;bottom:max(10px,env(safe-area-inset-bottom));left:10px;gap:3px;border-radius:7px;background:#162134cb;padding:3px}#steps button{height:28px;font-size:12px}#steps #me,#pour button[aria-pressed=true],#atlas #arrive{background:#f6ce89;color:#412738}#visitor #goodbye{background:#753a45}#visitor button:hover,#steps button:hover{color:#ffdb8d;border-color:#ffbd71}#person{background:#243142;border:3px solid #d69a68;padding:16px}#person .line canvas{width:min(160px,36vw,38dvh);height:auto;border:3px solid #97614a;box-shadow:0 2px 0 #142130}#person #who{font-size:20px}#person .line button{margin-left:auto;align-self:flex-start}#person #outfit{display:block;margin-top:9px;font-size:12px;color:#e6c297}#person #summary{line-height:1.8;font-size:14px}#avatarHint{color:#edd2a1;font-size:12px}#atlas .line{gap:5px;flex-wrap:wrap}@media(max-height:490px){#visitor{max-height:94dvh;padding:8px;width:min(92vw,630px)}#visitor canvas{width:99px}#visitor section:first-of-type{float:left;margin:8px 12px 4px 0}#visitor footer{justify-content:flex-end}#visitor button{height:29px}#visitor #pour{gap:6px}#visitor section:first-of-type div{gap:3px}}`;
// Furniture gets the first hit, before the larger room and sightseeing zones.
export function furniture(x, y) {
	if (x >= 62 && x <= 138 && y >= -127 && y <= -72) return "sleep";
	if (Math.abs(x - 348) <= 16 && y >= 245 && y <= 278) return "desk";
	if (Math.abs(x - 1160) <= 15 && y >= 266 && y <= 293) return "guest";
	if (x >= 319 && x <= 395 && y >= 31 && y <= 51) return "balcony";
	if (x >= 433 && x <= 524 && y >= 82 && y <= 122) return "sofa";
	if (x >= 421 && x <= 528 && y >= 226 && y <= 272) return "nook";
	if (x >= 1306 && x <= 1419 && y >= -25 && y <= 25)
		return x < 1352 ? "cinemaLeft" : x > 1384 ? "cinemaRight" : "cinema";
	if (x >= 1470 && x <= 1549 && y >= -26 && y <= 10) return "terrace";
	if (x >= 628 && x <= 700 && y >= 488 && y <= 515) return "swing";
	if (x >= 1464 && x <= 1541 && y >= 427 && y <= 471) return "tea";
	return null;
}
const seats = ["sofa", "nook", "cinema", "cinemaLeft", "cinemaRight", "terrace", "swing", "tea"];
export function destination(map, x, y, actors, self, radius = 52) {
	const a = Math.round(x / 4) * 4,
		b = Math.round(y / 4) * 4;
	let best = null,
		dist = radius * radius + 1;
	for (let u = a - radius; u <= a + radius; u += 4)
		for (let v = b - radius; v <= b + radius; v += 4) {
			const cost = (x - u) ** 2 + (y - v) ** 2;
			if (cost >= dist || !floor(u, v, map) || actors.some((q) => near(u, v, q, self))) continue;
			if (u === 24 && v > -20 && v < 100) continue;
			best = [u, v];
			dist = cost;
		}
	return best;
}
export function homecoming($, actors, cat, actions) {
	const dialog = $("#visitor"),
		bar = $("#steps"),
		art = dialog.querySelector("canvas"),
		cup = $("#pour"),
		go = $("#destinations"),
		me = $("#me"),
		locate = $("#locate");
	const player = {
		owner: true,
		recline: 0,
		lounge: "",
		x: 1504,
		y: 288,
		retry: 0,
		i: 6,
		hair: 0,
		skin: 0,
		coat: 0,
		face: "front",
		dir: 1,
		m: "idle",
		path: [],
		stride: 0,
		sit: 0,
	};
	let wantsDrink = false,
		active = false,
		task = "",
		arrived = false,
		beverage = 0,
		next = 0,
		lastTarget = null,
		limit = 0;
	function render() {
		const { t, season, minute } = actions.now();
		portrait(art, player, t, season, minute);
		$("#hair").textContent = `发型 · ${["栗棕", "微卷", "银灰", "藤紫", "短蓝", "蓬松"][player.hair]}`;
		$("#tone").textContent = `肤色 · ${player.skin + 1}`;
		$("#coat").textContent = `衣服 · ${["酒红", "雾蓝", "焦糖", "鸢尾"][player.coat]}`;
		$("#visitTitle").textContent = "我在家";
		$("#doorActions").hidden = !(active && player.y < -46 && player.x > 57 && player.x < 196);
		cup.hidden = !(active && task === "desk" && arrived);
		$("#visitHelp").textContent = "点椅子坐下，点杯子选饮料。点床睡觉，再点一次起床。";
		[...cup.querySelectorAll("button")].forEach((b, i) => {
			b.setAttribute("aria-pressed", String(i === beverage));
		});
	}
	function show(drinksOnly = false) {
		render();
		dialog.toggleAttribute("data-cup", drinksOnly);
		if (drinksOnly) $("#visitTitle").textContent = "今天喝点什么？";
		if (!dialog.open) dialog.showModal();
	}
	function follow() {
		actions.focus(player);
	}
	function close() {
		dialog.close();
		$(".scene").focus({ preventScroll: true });
	}
	function leave() {
		if (!active) return;
		if (player.map.lift.rider === player) {
			player.map.lift.rider = null;
		}
		player.lounge = "";
		player.recline = 0;
		player.map.reservedSeat = player.map.reservedBench = null;
		actors.splice(actors.indexOf(player), 1);
		active = false;
		task = "";
		arrived = false;
		beverage = 0;
		me.textContent = "回家";
		locate.hidden = true;
		actions.away(player);
		close();
		actions.say("杯子洗好放回原处了。下次见。");
	}
	function arrive() {
		if (!active) {
			const map = actions.map(),
				spot = destination(map, 1504, 288, actors, player, 48);
			if (!spot) {
				actions.say("玄关有点挤，稍等再进门。");
				return;
			}
			Object.assign(player, {
				map,
				x: spot[0],
				y: spot[1],
				goal: spot,
				path: [],
				retry: 0,
				yielding: false,
				m: "idle",
				face: "front",
				dir: 1,
				sit: 0,
				waving: actions.now().t + 1.6,
			});
			actors.push(player);
			active = true;
			bar.hidden = false;
			me.textContent = "我";
			locate.hidden = false;
			actions.say("欢迎回家。");
		}
	}
	function tendCat(t) {
		const p = player;
		if (
			cat.stage === "tower" ||
			cat.stage === "windowVisit" ||
			cat.perch ||
			cat.joining ||
			cat.stage === "up" ||
			cat.stage === "down"
		)
			return false;
		const side = cat.x + (p.x > cat.x ? 20 : -20),
			goal =
				floor(side, cat.y, p.map) &&
				!actors.some((q) => near(side, cat.y, q, p)) &&
				cat.y % 4 === 0 &&
				side % 4 === 0
					? [side, cat.y]
					: destination(p.map, cat.x, cat.y, actors, p, 40);
		if (!goal) return false;
		if (p.map.lift.rider === p) return true;
		if (!lastTarget || Math.hypot(goal[0] - lastTarget[0], goal[1] - lastTarget[1]) >= 8) {
			lastTarget = goal;
			send(p, goal, actors, t);
		}
		next = t + 0.5;
		return true;
	}
	function start(job, spot, pour = false) {
		const p = player,
			{ t } = actions.now();
		if (!active) return;
		if (p.map.lift.rider === p) {
			if (dialog.open) close();
			actions.say("先等升降梯到站。");
			return;
		}
		const fixed = {
			desk: p.map.desks[5],
			sleep: [84, -68],
			sofa: [440, 128],
			nook: [532, 276],
			tea: [1536, 452],
			dinner: p.map.guest,
			// Leave a full walking lane beside the door for the cat.
			bedroom: [144, -64],
			walkway: p.map.veranda,
			pier: p.map.dock,
		};
		if (job === "pat" && (cat.joining || cat.perch || !["nap", "roam", "stretch"].includes(cat.stage))) {
			if (dialog.open) close();
			actions.say("年糕正在忙，等它落地或玩完再摸摸。");
			return;
		}
		let goal = fixed[job] ?? spot;
		if (job === "balcony") {
			goal = [...p.map.balcony]
				.sort((a, b) => Math.abs(a[0] - spot[0]) - Math.abs(b[0] - spot[0]))
				.find((seat) => !actors.some((q) => q !== p && (q.balcony === seat || near(...seat, q, p))));
			if (!goal) {
				actions.say("长椅上已经坐满了。");
				return;
			}
		}
		if (seats.includes(job)) {
			const alternatives = job.startsWith("cinema") ? [job, "cinema", "cinemaLeft", "cinemaRight"] : [job];
			const free = alternatives.find((k) => {
				const pt = fixed[k] ?? p.map[k];
				return !actors.some(
					(q) =>
						q !== p &&
						((q.trip?.destination === k && k !== "nook") ||
							near(...pt, q, p) ||
							(q.goal && near(...pt, { ...q, x: q.goal[0], y: q.goal[1] }, p) && q.path?.length)),
				);
			});
			if (!free) {
				actions.say("这里有人了，先坐别处吧。");
				return;
			}
			job = free;
			goal = fixed[job] ?? p.map[job];
		}

		if (job !== "pat" && !goal) {
			actions.say("这里没有落脚处，试试旁边的地板。");
			return;
		}
		p.map.reservedBench = job === "balcony" ? goal : null;
		wantsDrink = pour;
		// The reader uses the right cushion. The left one stays available for shared reading.
		p.map.reservedSeat = seats.includes(job) && job !== "nook" ? job : null;
		p.lounge = "";
		task = job;
		arrived = false;
		limit = t + 85;
		p.m = "idle";
		p.sit = 0;
		lastTarget = null;
		next = t;

		if (dialog.open) close();
		if (job === "pat") {
			p.path = [];
			p.retry = 0;
			tendCat(t);
		} else send(p, goal, actors, t);
		if (job !== "walk") follow();
	}
	function tick(dt, t) {
		if (!active) return;
		const p = player;
		if (p.recline > 0 && task !== "sleep") {
			p.recline = Math.max(0, p.recline - dt * 3);
			p.m = "idle";
			return;
		}
		if (!arrived && task && t > limit && p.map.lift.rider !== p) {
			task = "";
			p.map.reservedBench = p.map.reservedSeat = null;
			p.path = [];
			p.retry = 0;
			p.m = "idle";
			actions.say("路被挡住了，换个落脚点试试。");
			return;
		}
		if (task === "pat" && !arrived && t >= next) {
			next = t + 0.5;
			tendCat(t);
		}
		const advanced = advance(p, actors, dt, t);
		if (advanced || p.path.length || p.retry) {
			p.m = advanced ? "walk" : "wait";
			p.sit = 0;
			return;
		}
		if (!task) return;
		if (!arrived) {
			if (task === "pat") {
				if (
					cat.joining ||
					cat.perch ||
					!["nap", "roam", "stretch"].includes(cat.stage) ||
					Math.hypot(p.x - cat.x, p.y - cat.y) > 38
				)
					return;
				p.dir = Math.sign(cat.x - p.x) || 1;
				cat.heart = t;
				cat.pattedUntil = t + 2;
				cat.until = Math.max(t + 2, cat.until);
				p.patEnd = t + 2;
				actions.say("年糕蹭了蹭你的手。");
			} else if (!p.goal || Math.hypot(p.x - p.goal[0], p.y - p.goal[1]) > 1) return;
			arrived = true;
			p.m = "idle";
			p.face = "front";
			if (task === "desk") {
				p.m = "rest";
				p.sit = 1;
				if (wantsDrink && !$("dialog[open]")) show(true);
			}
			if (task === "dinner") actions.meal();
			if (seats.includes(task) || task === "balcony") {
				p.lounge = task;
				p.dir = 1;
				if (task.startsWith("cinema")) actions.play();
			}
			if (task === "sleep") actions.say("晚安。再点床或地面就能起身。");
		}
		if (task === "desk" || task === "dinner") {
			p.sit = 1;
			p.face = "back";
			p.m = "rest";
		} else if (task === "sleep") {
			p.recline = Math.min(1, p.recline + dt * 2.2);
			p.m = "tucked";
			p.face = "front";
		} else if (p.lounge) {
			p.m = task === "tea" ? "coffee" : task === "nook" ? "read" : "rest";
			p.face = task.startsWith("cinema") || task === "terrace" || task === "balcony" ? "back" : "front";
		} else if (task === "pat") {
			p.m = t < p.patEnd ? "pet" : "idle";
			p.face = t < p.patEnd ? "side" : "front";
		}
	}
	for (const [id, key, n] of [
		["hair", "hair", 6],
		["tone", "skin", 4],
		["coat", "coat", 4],
	])
		$(`#${id}`).onclick = () => {
			player[key] = (player[key] + 1) % n;
			render();
		};
	go.querySelectorAll("button").forEach((b) => {
		b.onclick = () => start(b.dataset.go);
	});
	cup.querySelectorAll("button").forEach((b, i) => {
		b.onclick = () => {
			if (!active || !arrived || task !== "desk") return;
			beverage = i;
			close();
			actions.say(i ? `给自己倒了一杯${b.textContent}。` : "空杯留在老地方。");
		};
	});
	me.onclick = () => {
		if (active) show();
		else arrive();
	};
	$("#goodbye").onclick = leave;
	$("#foldVisit").onclick = close;
	$("#doorCall").onclick = () => {
		close();
		actions.knock();
	};
	$("#changeDoor").onclick = () => {
		close();
		actions.say(player.map.doors.toggle());
	};
	$("#chairColor").onclick = () => {
		close();
		actions.color();
	};
	$("#decorate").onclick = () => {
		close();
		actions.decorate();
	};
	$("#locate").onclick = follow;
	function click(x, y, target) {
		if (!active) return false;
		if (target === "sleep") {
			if (task === "sleep" && arrived) {
				start("walk", [player.x, player.y]);
				actions.say("起床啦。");
			} else {
				actions.say("回河景房睡觉。");
				start("sleep");
			}
			return true;
		}
		if (target === "desk") {
			if (task !== "desk" || !arrived) {
				actions.say("去自己的座位。");
				start("desk");
			}
			return true;
		}
		if (target === "balcony") {
			start(target, [x, y]);
			return true;
		}
		if (seats.includes(target)) {
			start(target);
			return true;
		}
		if (target === "table") {
			if (task !== "dinner") start("dinner");
			return false;
		}
		if (target === "drink5") {
			if (arrived && task === "desk") show(true);
			else {
				actions.say("去书桌坐下，给杯子添点喝的。");
				start("desk", undefined, true);
			}
			return true;
		}
		if (target === "guest") {
			if (task === "dinner" && arrived) return false;
			actions.say("去红心椅坐下，一起吃饭。");
			start("dinner");
			return true;
		}
		if (target === "cat") {
			actions.say("去摸摸年糕。");
			start("pat");
		} else if (target != null) return false;
		else if (Math.hypot(x - player.x, y - player.y + 20) < 14) show();
		else start("walk", destination(player.map, x, y, actors, player));
		return true;
	}
	return {
		arrive,
		tick,
		click,
		show,
		get drink() {
			return beverage;
		},
		get player() {
			return active ? player : null;
		},
		get seated() {
			return active && arrived && task === "dinner";
		},
	};
}
