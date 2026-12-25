// Only a completed action can leave a line. The archive stores codes, not free text.
export const lines = {
	wheel: "沙发底下那枚轮子找到了。小屿拧了一圈，年糕伸爪又拨了半圈。",
	record: "格罗克和 Claude 一起听唱片。这一面，谁也没急着换。",
	fish: "DeepSeek 和 Gemini 在鱼缸旁画了一尾鱼，鱼尾点了一笔橘黄。",
	stair: "小屿在楼梯转角碰见格罗克。两杯热饮，一小段闲话。",
	duo: "格罗克落下唱针，小屿搬了个矮凳，坐在旁边听。",
	sketch: "Gemini 把画架搬进院子。画上多了一道橘色，画架下多了一只年糕。",
	draft: "Claude 把新写的一页递给 DeepSeek。两个人在页边画了一颗小星星。",
	rain: "Gemini 收了晾衣绳上的衣裳，小屿合上了花房的窗。",
	meal: "碗里的菜快凉了，饭桌上的话还没说完。红心那把椅子照旧留着。",
	dash: "年糕忽然跑得飞快，像是刚想起一件特别要紧的事。",
	chair: "椅子刚空出来，年糕就跳了上去，团成了一只橘子。",
	pencil: "年糕跳上桌沿，把一支铅笔推远了半寸。",
	groom: "年糕认真舔了舔前爪，又拿爪子抹了一把脸。",
	sun: "阳台上有一小块阳光。年糕把自己摊在了正中央。",
	window: "夜里，年糕独自在河景房的窗台上坐了一会儿。",
	tart: "草莓挞烤好了。厨房里多了一圈金黄的酥皮。",
	bread: "面包出炉了。烤箱前那一小块地方最暖和。",
	tea: "六份草莓挞摆上了桌，红心椅前也有一份。",
};
export const notes = ["wheel", "record", "fish", "stair", "duo", "sketch", "draft", "rain"];
export function vignette({ r, oval, tile }) {
	const ink = "#42293c",
		paper = "#fff2ce",
		oak = "#9d6241",
		gold = "#ffc776";
	return (event, t, still) => {
		if (event?.begin == null) return;
		const age = t - event.begin,
			f = still ? 8 : age,
			kind = event.story?.kind;
		if (kind === "duo") {
			for (let j = 0; j < 4; j++) {
				const v = (f * 6 + j * 6) % 24,
					x = 205 + Math.sin(v * 0.22 + j) * 11;
				oval(x, 119 - v, 2, 1, paper);
				r(x + 2, 113 - v, 1, 6, gold);
				r(x + 3, 113 - v, 3, 2, gold);
			}
		} else if (kind === "sketch") {
			for (let k = 0; k < 48; k++) for (const d of [-1, 1]) r(552 + d * k * 0.33, 425 + k, 3, 2, oak);
			tile(536, 428, 35, 29, ink, paper, gold);
			r(539, 431, 29, 15, "#9bc5d2");
			r(539, 446, 29, 8, "#558392");
			for (let j = 0; j < Math.min(28, Math.floor(f * 6)); j++)
				r(539 + j, 442 + Math.sin(j * 0.29) * 3, 1, 5, "#668061");
			if (f > 4) {
				oval(553, 449, 5, 3, "#da7638");
				r(549, 444, 2, 4, oak);
				r(554, 444, 2, 4, oak);
			}
			for (let j = 0; j < 17; j++) r(525 + j, 451 - j * 0.5 + Math.sin(f * 4) * 4, 2, 2, j > 13 ? "#d96737" : ink);
			tile(532, 455, 42, 5, ink, oak, gold);
		} else if (kind === "draft") {
			const x = 157 + Math.min(18, f * 4);
			tile(x, 267, 20, 24, ink, paper, gold);
			for (let j = 0; j < 5; j++) r(x + 4, 271 + j * 3, 10 - (j % 2) * 3, 1, "#675675");
			if (f > 4) {
				r(x + 14, 281, 2, 7, oak);
				r(x + 12, 283, 6, 2, oak);
			}
			for (let j = 0; j < 12; j++) r(x + 13 + j, 284 - j + Math.sin(f * 5), 2, 2, j < 3 ? ink : "#ad4d45");
		} else if (kind === "rain") {
			tile(1322, 587, 39, 16, ink, oak, gold);
			for (let i = 0; i < 7; i++)
				if (f > i + 1) r(1325 + (i % 2) * 4, 587 - i * 2, 29, 3, [paper, "#cc7970", "#96b7ce"][i % 3]);
			const slide = Math.min(1, f / 2);
			for (let j = 0; j < 3; j++) {
				const x = 890 + j * 36;
				tile(x, 177, 35, 17, ink, "#3d4d67", gold);
				tile(x, 177, Math.max(5, 35 * slide), 17, ink, "#84aab6", paper);
				r(x + 4, 183, 7, 1, paper);
			}
			r(916, 190, 2, 12, oak);
			r(913, 198, 8, 3, gold);
			if (f < 2.4) r(915, 200, 4, 7, paper);
		} else if (event.supper && age >= 11) {
			const speaker = event.team[Math.floor((f - 11) / 2.5) % event.team.length];
			if (!speaker) return;
			const x = speaker.x - 10,
				y = speaker.y - 52;
			tile(x, y, 23, 12, ink, paper, gold);
			r(x + 9, y + 10, 4, 4, paper);
			for (let j = 0; j < 3; j++) oval(x + 6 + j * 5, y + 6 + Math.sin(f * 4 + j), 1, 1, oak);
		}
	};
}
export function drawDiary(add, button, days, page, turn) {
	const entry = days[page];
	const nav = add("div", "");
	button("‹ 早一天", () => turn(page + 1), nav).disabled = page + 1 >= days.length;
	add("b", entry ? entry.day.replaceAll("-", " · ") : "第一张空白页", nav);
	button("晚一天 ›", () => turn(page - 1), nav).disabled = !page;
	const leaf = add("section", "");
	leaf.className = "leaf";
	const picture = add("canvas", "", leaf);
	picture.width = 216;
	picture.height = 39;
	picture.setAttribute("aria-hidden", "true");
	const g = picture.getContext("2d");
	const rect = (x, y, w, h, c) => {
		g.fillStyle = c;
		g.fillRect(Math.round(x), Math.round(y), w, h);
	};
	const ink = "#604341",
		wood = "#ab6452",
		paper = "#ffe7a9";
	for (let j = 0; j < 216; j++) {
		const h = 4 + Math.sin(j * 0.11) * 3 + Math.cos(j * 0.07) * 3;
		rect(j, 28 - h, 1, 10, "#c5b69b");
	}
	rect(0, 29, 216, 10, "#95b5ba");
	for (let j = 0; j < 38; j++) rect((17 * j) % 216, 30 + ((j * 5) % 8), 6, 1, "#ffefce");
	for (const [x, w, h] of [
		[12, 36, 12],
		[46, 28, 16],
		[72, 19, 11],
	]) {
		rect(x, 29 - h, w, h, ink);
		rect(x + 1, 30 - h, w - 2, h - 2, "#d99c68");
		for (let j = 0; j < 8; j++) rect(x - 2 + j, 29 - h - j, w + 4 - j * 2, 1, j % 3 ? wood : ink);
		for (let u = 3; u < w - 4; u += 8) rect(x + u, 32 - h, 4, 5, paper);
	}
	for (let i = 0; i < 4; i++) rect(100 + i * 9, 27, 2, 8, ink);
	rect(97, 28, 36, 2, ink);
	const cat = [
		"10000001000",
		"11000011000",
		"11111111000",
		"10111101000",
		"11122111000",
		"01111110001",
		"01111110001",
		"11111111011",
		"11111111110",
	];
	cat.forEach((row, j) => {
		[...row].forEach((v, k) => {
			if (+v) rect(107 + k * 2, 10 + j * 2, 2, 2, v === "1" ? "#d67e38" : paper);
		});
	});
	for (let j = -6; j <= 6; j++) {
		const a = Math.floor(Math.sqrt(42 - j * j));
		rect(181 - a, 14 + j, a * 2, 1, "#ea9c63");
	}
	for (const code of entry?.codes ?? []) add("p", lines[code], leaf);
	if (!entry) add("p", "还没有落笔。等一件小事发生，或到「相约」里约大家见一面。", leaf);
	add("small", "栖岸 · 只记在家时发生的小事", leaf);
}
