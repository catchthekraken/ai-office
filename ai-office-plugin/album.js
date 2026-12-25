// A print is only the two painted game canvases. No screen capture or storage.
export function album($, room, vista, lens, note) {
	const dialog = $("#album"),
		print = $("#print"),
		photos = [],
		moments = new Set();
	let current = 0,
		serial = 0;
	const label = $("#printTitle"),
		counter = $("#printCount");
	function render() {
		const { paper, title, number } = photos[current];
		print.width = paper.width;
		print.height = paper.height;
		print.getContext("2d").drawImage(paper, 0, 0);
		print.setAttribute("aria-label", title);
		label.textContent = title;
		counter.textContent = `${current + 1} / ${photos.length}`;
		$("#beforePhoto").disabled = $("#afterPhoto").disabled = photos.length < 2;
		$("#savePhoto").textContent = `保存 PNG · ${String(number).padStart(2, "0")}`;
	}
	function snap(title, crop, tag) {
		if (tag && moments.has(tag)) return;
		if (tag) moments.add(tag);
		const full = room.height + vista.height;
		const [x, y, width, height] = crop ?? [0, 0, room.width, full];
		const zoom = Math.max(1, Math.min(4, Math.floor(1480 / width), Math.floor(900 / height)));
		const paper = document.createElement("canvas");
		paper.width = width * zoom + 56;
		paper.height = height * zoom + 100;
		const c = paper.getContext("2d");
		c.imageSmoothingEnabled = false;
		const rect = (a, b, w, h, color) => {
			c.fillStyle = color;
			c.fillRect(a, b, w, h);
		};
		const w = paper.width,
			h = paper.height;
		rect(0, 0, w, h, "#ffefcb");
		rect(22, 22, w - 44, h - 88, "#5e4438");
		rect(25, 25, w - 50, h - 94, "#cc9656");
		c.save();
		c.beginPath();
		c.rect(28, 28, w - 56, h - 100);
		c.clip();
		c.translate(28 - x * zoom, 28 - (y + (tag ? vista.height - 96 : 0)) * zoom);
		c.scale(zoom, zoom);
		c.drawImage(vista, 0, 0);
		c.drawImage(room, 0, vista.height);
		c.restore();
		const number = ++serial,
			red = "#ae503c";
		c.fillStyle = "#49302d";
		c.font = 'bold 25px "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui,sans-serif';
		c.fillText(title, 29, h - 28, w - 256);
		c.fillStyle = red;
		c.font = "bold 16px Georgia,serif";
		c.fillText(`RIVERSIDE  /  ${String(number).padStart(2, "0")}`, w - 211, h - 30);
		for (const [i, u] of [-14, -5, 4, 13].entries())
			rect(w - 45 + u, h - 49 + (i === 0 || i === 3 ? 6 : 0), 6, 7, red);
		rect(w - 51, h - 37, 18, 10, red);
		rect(w - 54, h - 33, 24, 8, red);
		if (!tag && photos.filter((p) => !p.tag).length >= 6)
			photos.splice(
				photos.findIndex((p) => !p.tag),
				1,
			);
		photos.push({ paper, title, number, tag });
		if (tag) note?.(tag, title, paper);
		if (!tag || !dialog.open) current = photos.length - 1;
		if (dialog.open) render();
		$("#albumLink").textContent = `相册 · ${photos.length}`;
	}
	function view() {
		const crop = lens.photoBounds;
		if (crop?.every(Number.isFinite) && crop[2] > 0) {
			snap("栖岸 · 这一刻", crop.map(Math.round));
			return;
		}
		const bounds = lens.bounds;
		const [a, b, u, v] = bounds.every(Number.isFinite) ? bounds : [0, 0, 1, 1];
		const h = room.height + vista.height;
		snap("栖岸 · 这一刻", [
			Math.round(a * room.width),
			Math.round(b * h),
			Math.round(u * room.width),
			Math.round(v * h),
		]);
	}
	function open(shutter = false) {
		if (shutter) view();
		else if (!photos.length) snap("栖岸 · 欢迎回家");
		render();
		if (!dialog.open) dialog.showModal();
	}
	function step(by) {
		current = (current + by + photos.length) % photos.length;
		render();
	}
	$("#beforePhoto").onclick = () => step(-1);
	$("#afterPhoto").onclick = () => step(1);
	$("#wholePhoto").onclick = () => snap("栖岸 · 家的全景");
	$("#takePhoto").onclick = view;
	$("#closePhoto").onclick = () => dialog.close();
	$("#savePhoto").onclick = () => {
		const a = document.createElement("a");
		a.download = `Riverside-${String(photos[current].number).padStart(2, "0")}.png`;
		a.href = print.toDataURL("image/png");
		a.click();
	};
	return {
		postmark({ mark, color }, read = false) {
			const tag = `bay${mark}-${color}`;
			if (!read) {
				snap(
					["西湾心愿 · 这盏灯为你而亮", "西湾星光 · 星星也有回家的路", "西湾花火 · 春天折进了信封"][mark],
					[8, 0, 368, 96],
					tag,
				);
				return;
			}
			const i = photos.findIndex((p) => p.tag === tag);
			if (i >= 0) current = i;
			open();
		},
		open,
		remember(t, people, skyAge, night, event, partyAge = -1) {
			if (event?.story && event.begin != null && t - event.begin > 4.5)
				snap(event.story.title, event.story.crop, `story${event.story.kind ?? event.story.ids.join("")}`);
			if (partyAge >= 2.8) snap("栖岸草莓茶会 · 第六颗给你", [989, 409, 259, 199], "berries");
			if (
				partyAge < 0 &&
				!event?.tea &&
				event?.supper &&
				event.team.length === 5 &&
				event.begin != null &&
				t - event.begin > 1.2
			)
				snap("开饭啦，给你留了位置", [989, 409, 259, 199], "supper");
			if (
				!moments.has("book") &&
				people.some((p) => p.m === "read" && p.trip?.destination === "nook" && t - p.trip.arrived > 1)
			)
				snap("咖啡香里的半页故事", [354, 420, 213, 188], "book");
			if (skyAge > 3.3 && skyAge < 4.1)
				snap(night ? "两个人的流星雨" : "风筝飞过栖岸", [0, 0, 384, 288], night ? "meteor" : "kite");
		},
		destroy() {
			dialog.close();
			photos.length = 0;
			print.width = 0;
		},
	};
}
