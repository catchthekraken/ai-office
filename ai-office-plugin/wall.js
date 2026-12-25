const cheers = [
	"Welcome home.",
	"Tea is ready.",
	"One step at a time.",
	"Stay curious.",
	"Watch the river.",
	"Stay for tea.",
	"You got this!",
	"Take your time.",
];
export function pageAt(seconds, weather) {
	return weather && seconds % 30 >= 18 ? 2 : 1;
}
export function condition(code) {
	if (code === 0) return "Clear";
	if (code === 1) return "Mostly clear";
	if (code === 2) return "Cloudy";
	if (code === 3) return "Overcast";
	if ([45, 48].includes(code)) return "Fog";
	if ([56, 57, 66, 67].includes(code)) return "Freezing rain";
	if ([51, 53, 55].includes(code)) return "Drizzle";
	if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snow";
	if ([61, 63, 65, 80, 81, 82].includes(code)) return "Rain";
	if ([95, 96, 99].includes(code)) return "Thunderstorm";
	return "Unknown";
}
export function message(t) {
	return cheers[Math.floor(t / 40) % cheers.length];
}
// A cork rail with a pinned illustration and a handwritten card, also used
// for the larger view. No ticker, screen bezel or luminous progress lights.
export function poster(c, page, t, weather, scale = 1) {
	c.save();
	c.scale(scale, scale);
	const ink = "#473039",
		wood = "#865239",
		cream = "#ffefc9",
		blue = "#395467",
		red = "#a44240";
	function r(x, y, w, h, color) {
		c.fillStyle = color;
		c.fillRect(Math.round(x), Math.round(y), w, h);
	}
	function note(x, y, w, h, col) {
		r(x + 2, y + 2, w, h, "#452c3c70");
		r(x, y, w, h, col);
		r(x + 1, y, w - 2, 1, "#fff3d2");
		r(x, y + h - 1, w, 1, "#bd8758");
	}
	function label(str, x, y, size, col) {
		c.fillStyle = col;
		c.font = `bold ${size}px Georgia,serif`;
		c.fillText(str, x, y, 132 - x);
	}
	r(0, 0, 144, 60, ink);
	r(1, 1, 142, 58, wood);
	r(2, 1, 140, 1, "#edbf7a");
	r(4, 4, 136, 52, "#593b36");
	r(5, 6, 134, 49, "#b78054");
	for (let j = 0; j < 140; j++)
		r(6 + ((j * 71) % 130), 7 + ((j * 29) % 46), 1 + (j % 3), 1, j % 2 ? "#d59f68" : "#a16b49");
	note(11, 9, 43, 41, cream);
	r(14, 12, 37, 32, "#90bac4");
	r(14, 25, 37, 19, "#f2c391");
	const night = page === 2 && !weather.day;
	if (night) r(14, 12, 37, 32, blue);
	r(34, 15, 9, 7, cream);
	r(35, 14, 7, 9, cream);
	if (night) r(33, 13, 7, 8, blue);
	for (let j = 0; j < 37; j++) {
		const y = Math.round(27 + Math.sin(j * 0.27) * 3 + Math.sin(j * 0.54));
		r(14 + j, y, 1, 34 - y, night ? "#24293e" : "#727e8a");
	}
	r(14, 33, 37, 11, night ? "#294152" : "#568392");
	for (let j = 0; j < 6; j++) r(35 + ((j * 7) % 9), 34 + j, 4, 1, "#ffdf9e");
	if (page === 1) {
		// Niangao peeking over the lower edge of the instant print.
		r(17, 30, 18, 14, ink);
		for (let j = 0; j < 6; j++) for (const d of [-1, 1]) r(25 + d * (8 - j * 0.5) - j / 2, 25 + j, j + 1, 2, ink);
		r(18, 31, 16, 13, "#de8045");
		r(19, 28, 3, 5, "#f4a45b");
		r(30, 28, 3, 5, "#f4a45b");
		for (const x of [23, 26, 29]) r(x, 31, 1, 3, "#a94a32");
		r(21, 39, 10, 5, cream);
		for (const x of [20, 29]) {
			r(x, 36, 3, 1, ink);
			r(x, 43, 4, 3, cream);
		}
		r(25, 39, 2, 1, red);
	} else if (weather.code) {
		r(20, 23, 24, 4, cream);
		r(23, 20, 18, 6, cream);
		r(27, 18, 9, 5, cream);
		if (weather.code >= 51) for (let j = 0; j < 5; j++) r(22 + 5 * j, 28 + (j % 2) * 2, 1, 3, cream);
	}
	note(58, 10, 74, 40, cream);
	for (const y of [23, 37, 46]) r(62, y, 66, 1, "#d8b68e");
	if (page === 1) {
		label("For you", 65, 21, 9, red);
		label(message(t), 64, 35, 10, ink);
		r(65, 41, 19, 1, "#a37765");
		r(86, 41, 8, 1, "#a37765");
		r(97, 41, 13, 1, "#a37765");
		for (let j = 0; j < 4; j++) r(119 + j, 41 + j, 7 - j * 2, 1, red);
		r(119, 40, 3, 1, red);
		r(123, 40, 3, 1, red);
	} else {
		const { degrees, at, code } = weather;
		label(`BEIJING  ${new Date(at + 8 * 3600000).toISOString().slice(11, 16)}`, 63, 21, 8, red);
		label(`${degrees}°C`, 63, 35, 13, blue);
		label(condition(code), 63, 46, 9, ink);
	}
	for (const [x, y] of [
		[30, 8],
		[92, 9],
	]) {
		r(x - 1, y, 5, 5, ink);
		r(x - 1, y - 1, 4, 4, red);
		r(x, y, 2, 1, "#ffd096");
	}
	c.restore();
}
