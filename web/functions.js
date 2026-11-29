function onMaximize() {
	const btn = document.querySelector("#maximize-btn");
	if (btn === null) return;

	// decide the new state once, then apply it everywhere
	const isMax = !document.querySelector(".big-box")?.classList.contains("max");
	for (const el of document.querySelectorAll(".big-box, .nav")) {
		el.classList.toggle("max", isMax);
	}

	btn.setAttribute("aria-pressed", String(isMax));
	btn.setAttribute("aria-label", isMax ? "Restore window" : "Maximize window");
}

const btn = /** @type {HTMLButtonElement?} */ (
	document.querySelector("#maximize-btn")
);
btn?.addEventListener("click", onMaximize);

function onThemeToggle() {
	const btn = document.querySelector("#theme-toggle");
	if (btn === null) return;

	const root = document.documentElement;
	const next = root.dataset.theme === "dark" ? "light" : "dark";
	const boolNext = String(next === "dark" ? true : false);
	console.log(boolNext);
	btn.setAttribute("aria-pressed", boolNext);
	root.dataset.theme = next;
	localStorage.setItem("theme", next);
}

const themeBtn = /** @type {HTMLButtonElement?} */ (
	document.querySelector("#theme-toggle")
);
themeBtn?.addEventListener("click", onThemeToggle);
