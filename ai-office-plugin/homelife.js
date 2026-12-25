// Presets affect the scene only. The calendar and weather always stay real.
export function rhythm(m) {
	if (m < 330 || m >= 1290) return { name: "夜读", quiet: 600, visit: "nook", resident: 4 };
	if (m < 600) return { name: "晨光", quiet: 75, visit: "windowSeat", resident: 0 };
	if (m < 720) return { name: "上午", quiet: 110, visit: "nook", resident: 2 };
	if (m < 960) return { name: "午睡", quiet: 240, visit: "bed", resident: 3 };
	if (m < 1020) return { name: "午后", quiet: 130, visit: "windowSeat", resident: 2 };
	if (m < 1170) return { name: "晚饭", quiet: 65, visit: "range", resident: 4 };
	return { name: "黄昏", quiet: 160, visit: "stars", resident: 1 };
}
export const encounters = [
	{ title: "小屿和年糕 · 失踪的轮子", ids: [0], places: [[100, 160]], cat: [132, 160], crop: [0, 338, 210, 149] },
	{
		title: "格罗克和 Claude · 听完这一面",
		ids: [1, 4],
		places: [
			[204, 176],
			[240, 184],
		],
		crop: [104, 360, 224, 147],
	},
	{
		title: "DeepSeek 和 Gemini · 画一尾鱼",
		ids: [3, 2],
		places: [
			[84, 248],
			[128, 256],
		],
		crop: [0, 447, 207, 151],
	},
	{
		title: "小屿和格罗克 · 转角聊一会儿",
		ids: [0, 1],
		places: [
			[1188, 68],
			[1220, 68],
		],
		crop: [1035, 232, 213, 186],
	},
	{
		kind: "duo",
		title: "格罗克和小屿 · 留一边耳朵",
		ids: [1, 0],
		places: [
			[204, 176],
			[244, 184],
		],
		crop: [115, 360, 200, 148],
	},
	{
		kind: "sketch",
		title: "Gemini 和年糕 · 画里的橘子",
		ids: [2],
		places: [[516, 472]],
		cat: [580, 472],
		crop: [420, 646, 238, 159],
	},
	{
		kind: "draft",
		title: "Claude 和 DeepSeek · 页边的星星",
		ids: [4, 3],
		places: [
			[152, 288],
			[204, 288],
		],
		crop: [64, 446, 222, 152],
	},
	{
		kind: "rain",
		title: "Gemini 和小屿 · 一起收衣关窗",
		ids: [2, 0],
		places: [
			[1336, 592],
			[916, 220],
		],
		crop: [856, 447, 550, 465],
	},
];
export function gatheringFor(i, people, cat) {
	const story = encounters[i],
		team = story.ids.map((id) => people[id]);
	if (team.some((p) => !p || p.trip || p.returning || p.social || p.cushion || p.balcony || p.spin)) return null;
	if (
		story.cat &&
		(!cat ||
			cat.perch ||
			cat.stage === "tower" ||
			cat.y < 0 ||
			cat.x > 970 ||
			people.some((p) => p.activity === "pet"))
	)
		return null;
	return { team, places: story.places, supper: false, story, cat: story.cat ? cat : null };
}
export function storyArt({ r, oval, tile, haze }) {
	const ink = "#342139",
		cream = "#ffedc5",
		gold = "#ffb851";
	return (event, t, still) => {
		if (!event?.story || event.begin == null) return;
		const age = t - event.begin,
			f = still ? 3 : age,
			story = event.story;
		if (story.kind) return;
		if (story.cat) {
			// A screwdriver and loose wheel keep moving between the same two actors.
			for (let j = 0; j < 11; j++) r(108 + j, 149 - j + Math.sin(f * 4) * 2, 2, 2, j < 6 ? "#b9503b" : "#c8d5dd");
			const x = 116 + Math.sin(f * 2) * 6;
			oval(x, 159, 4, 3, ink);
			oval(x, 159, 2, 2, gold);
			r(x, 158, 1, 1, cream);
			r(123, 153 + Math.sin(f * 3) * 2, 7, 3, "#ffad4a");
			if (Math.sin(f * 2) > 0.6) haze(x, 155, 12, "#ffef9275");
		} else if (story === encounters[1]) {
			tile(230, 179, 21, 8, ink, "#925239", gold);
			r(232, 180, 17, 2, "#ce8260");
			for (let j = 0; j < 3; j++) {
				const a = (f * 5 + j * 7) % 20,
					x = 211 + Math.sin(f + j) * 9,
					y = 119 - a;
				oval(x, y, 2, 1, cream);
				r(x + 2, y - 6, 1, 6, gold);
				r(x + 3, y - 6, 3, 2, gold);
			}
		} else if (story === encounters[2]) {
			tile(91, 235, 25, 18, ink, "#fff4c4", gold);
			const progress = Math.min(1, f / 4);
			for (let j = 0; j < Math.ceil(progress * 14); j++) {
				const h = Math.sin((j * Math.PI) / 14) * 4;
				r(96 + j, 244 - h, 1, 1 + h * 2, "#e36d39");
			}
			if (progress === 1) {
				r(110, 241, 3, 7, gold);
				r(98, 242, 2, 2, ink);
				r(101, 241, 2, 7, cream);
			}
			for (let j = 0; j < 12; j++) r(97 + progress * 12 + j, 245 - j + Math.sin(f * 5), 1, 2, ink);
		} else {
			for (const x of [1196, 1212]) {
				tile(x - 3, 55, 7, 7, ink, cream, gold);
				for (let j = 0; j < 3; j++) r(x + Math.sin(f + j), 54 - ((f * 3 + j * 3) % 9), 1, 2, cream);
			}
		}
	};
}
export function seasonalArt({ r, oval, haze }) {
	return (season, f, night) => {
		const leaf = ["#ffacb7", "#8bc989", "#ed9036", "#e7f3ff"][season];
		// Clusters on the balcony posts, and a different arrangement in the kitchen.
		for (const x of [251, 403, 1080, 1236]) {
			const y = x < 500 ? 19 : 175;
			for (let i = 0; i < 14; i++) {
				const u = x + Math.cos(i * 4) * 6,
					v = y + i * 0.97;
				oval(u, v, 3, 2, ["#9b6065", "#307651", "#9f4c31", "#8aaabf"][season]);
				oval(u, v - 1, 2, 1, leaf);
				if (season === 0) r(u, v - 1, 1, 1, "#fff5eb");
			}
		}
		if (season === 1) {
			for (let j = 0; j < 16; j++) {
				const x = 586 + j * 25 + Math.cos(j + f) * 7,
					y = 224 + Math.sin(j * 7 + f * 0.7) * 18;
				if (night && Math.sin(f * 2 + j) > 0) {
					haze(x, y, 7, "#f2ff688c");
					r(x, y, 1, 2, "#feff96");
				}
			}
			// A small cicada on the balustrade, opening its wings.
			oval(377, 57, 3, 4, "#714636");
			for (const d of [-1, 1]) oval(377 + 3 * d, 58, 2, 3 + Math.sin(f * 8), "#fbf6cdaf");
		}
		if (season === 2)
			for (let j = 0; j < 28; j++) r(311 + ((j * 37) % 84), 50 + ((j * 19) % 7), 3, 2, j % 2 ? golden : leaf);
		if (season === 3) {
			for (const x of [246, 302]) r(x, 54, x === 246 ? 14 : 104, 2, leaf);
			for (let j = 0; j < 16; j++) r(305 + 6 * j, 55, 1, 2 + (j % 4), leaf);
		}
		if (season === 0 || season === 2)
			for (let j = 0; j < 9; j++) {
				const y = (j * 9 + f * 7) % 58;
				r(258 + j * 16 + Math.sin(y * 0.13 + j) * 6, y, 2, 1, leaf);
			}
	};
}
const golden = "#ffc455";
