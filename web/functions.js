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

/** @type {string[]} */
const themes = ["light", "dark", "evergreen"];

/** @returns {string} */
function currentTheme() {
	const theme = document.documentElement.dataset.theme;
	return theme !== undefined && themes.includes(theme) ? theme : "light";
}

/** @param {HTMLButtonElement} btn */
function syncThemeButton(btn) {
	btn.setAttribute("aria-pressed", String(currentTheme() !== "light"));
}

function onThemeToggle() {
	const btn = /** @type {HTMLButtonElement?} */ (
		document.querySelector("#theme-toggle")
	);
	if (btn === null) return;

	const root = document.documentElement;
	const next = themes[(themes.indexOf(currentTheme()) + 1) % themes.length];
	root.dataset.theme = next;
	localStorage.setItem("theme", next);
	syncThemeButton(btn);
}

const themeBtn = /** @type {HTMLButtonElement?} */ (
	document.querySelector("#theme-toggle")
);
if (themeBtn) syncThemeButton(themeBtn);
themeBtn?.addEventListener("click", onThemeToggle);
