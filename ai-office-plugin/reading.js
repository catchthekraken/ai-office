// Three pocket stories, each with a bookmark kept for this visit.
const volumes = [
	[
		"末班车的窗户",
		"河上的末班车每天都有一扇窗特别亮。年糕趴在窗台上，等那点橘色从桥头走到桥尾。",
		"有一夜，桥上停了电。小屿用手电筒照着一片橘子皮，沿着窗台，慢慢走了一遍。",
		"第二天列车照常经过。那扇窗里有人举起一片橘子皮，朝这边晃了晃。",
	],
	[
		"借一场雨",
		"花房的蕨菜从没淋过雨。它知道雨来的时候，玻璃屋顶会长出一条条会跑的小河。",
		"我们把六只茶杯摆在屋檐下。雨停了，端回来五杯，最后一杯里浮着一只打盹的瓢虫。",
		"那天蕨菜喝到了雨。瓢虫醒来时，发现自己有了一片带露台的绿房子。",
	],
	[
		"空白的最后一页",
		"这本书的最后一页一直空着。有人提议画一幅全家福，可每次摆好椅子，就有谁跑去找年糕。",
		"有天清早，刚浇过花的窗台边多了一串泥脚印。它们穿过茶桌，走过摊开的书，在纸上拐了个弯。",
		"我们没再擦那一页。沿着脚印往前看，尽头正好是你常坐的那把椅子。",
	],
];
export function bookcase($, invite, note) {
	const book = $("#book"),
		marks = [1, 1, 1],
		paper = $("#book canvas"),
		c = paper.getContext("2d");
	let index = 0;
	function render() {
		const n = marks[index];
		if (n === 3) note?.(`read${index}`, `读完《${volumes[index][0]}》`);
		$("#bookTitle").textContent = volumes[index][0];
		$("#book p").textContent = volumes[index][n];
		$("#folio").textContent = `${n} / 3`;
		$("#earlier").disabled = n === 1;
		$("#later").textContent = n === 3 ? "换一本" : "下一页";
		const rect = (x, y, w, h, color) => {
			c.fillStyle = color;
			c.fillRect(Math.round(x), Math.round(y), w, h);
		};
		const sky = ["#33355c", "#5e8a89", "#d79160"][index],
			ink = "#293040",
			gold = "#ffcb6b",
			cream = "#ffedc4";
		rect(0, 0, 224, 44, sky);
		for (let j = 0; j < 45; j++) rect((j * 37) % 224, (j * 11) % 27, 1, index === 1 ? 4 : 1, cream);
		for (let x = 0; x < 224; x++) {
			const y = 21 + Math.sin(x / 17) * 4 + Math.cos(x / 7) * 2;
			rect(x, y, 1, 20, "#385560");
		}
		rect(0, 31, 224, 13, "#2e4658");
		for (let j = 0; j < 33; j++) rect((j * 53) % 224, 32 + ((j * 7) % 12), 3 + (j % 6), 1, "#79988f");
		if (!index) {
			rect(0, 26, 224, 3, ink);
			for (let x = 4; x < 224; x += 28) rect(x, 29, 3, 9, ink);
			for (let j = 0; j < 3; j++) {
				const x = 12 + n * 40 + j * 22;
				rect(x, 18, 22, 8, ink);
				rect(x + 1, 19, 20, 6, cream);
				for (let u = 0; u < 5; u++) rect(x + 2 + 4 * u, 20, 2, 3, u === 3 ? gold : sky);
				rect(x + 1, 24, 20, 1, "#cc5b40");
			}
		} else if (index === 1) {
			for (let j = 0; j < 6; j++) {
				const x = 26 + j * 32;
				rect(x, 23, 13, 10, ink);
				rect(x + 1, 24, 11, 8, cream);
				rect(x + 1, 24, 11, 2, "#71bace");
				rect(x + 13, 25, 3, 5, gold);
			}
			rect(189, 21, 5, 3, "#f14840");
			for (let j = 0; j < 15; j++) {
				rect(12 + j * 2, 40 - j * 2, 2, 3, ink);
				rect(12 + j * 2, 39 - j * 2, 6, 2, "#98c968");
			}
		} else
			for (let j = 0; j < 5 + n; j++) {
				const x = 12 + j * 26,
					y = 22 + (j % 2) * 6;
				rect(x - 4, y, 9, 5, cream);
				for (const u of [-6, -2, 2, 6]) rect(x + u - 1, y - 6 + Math.abs(u) / 2, 3, 3, gold);
			}
	}
	function open(i = index) {
		index = i;
		render();
		if (!book.open) book.showModal();
	}
	$("#earlier").onclick = () => {
		marks[index] = Math.max(1, marks[index] - 1);
		render();
	};
	$("#later").onclick = () => {
		if (marks[index] === 3) {
			marks[index] = 1;
			open((index + 1) % 3);
		} else {
			marks[index]++;
			render();
		}
	};
	$("#readTogether").onclick = () => {
		book.close();
		invite();
	};
	$("#bookClose").onclick = () => book.close();
	return open;
}
