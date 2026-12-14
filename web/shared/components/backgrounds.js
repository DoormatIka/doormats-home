/**
 * @param {Array<Element>} cursors
 */
function showCursors(cursors) {
	for (const cursor of cursors) {
		cursor.classList.remove("hide");
	}
}

/**
 * @param {Array<Element>} cursors
 */
function hideCursors(cursors) {
	for (const cursor of cursors) {
		cursor.classList.add("hide");
	}
}

/**
 * @param {string} src
 */
async function createBackgroundStage(src) {
	const umbrellaBg = document.getElementById("umbrella-background");
	if (!umbrellaBg) {
		console.warn("No #umbrella-background found in DOM!");
		return () => {};
	}

	const cursors = Array.from(document.getElementsByClassName("cursor"));
	umbrellaBg.classList.remove("loaded");

	let isCancelled = false;
	const img = new Image();

	img.onload = () => {
		if (isCancelled) return;

		umbrellaBg.replaceChildren(img);

		requestAnimationFrame(() => {
			umbrellaBg.classList.add("loaded");
		});
	};
	img.onerror = () => {
		if (isCancelled) return;
		console.error(`Failed to load background image: ${src}`);
	};
	img.src = src;

	hideCursors(cursors);

	return () => {
		isCancelled = true;
		umbrellaBg.classList.remove("loaded");
		showCursors(cursors);
	};
}

export const stages = {
	shrine: async () =>
		await createBackgroundStage("/shared/images/shrine/ufo-stage1.webp"),
	youmu: async () =>
		await createBackgroundStage(
			"/shared/images/shrine/Perfect Cherry Blossom - Stage 5 Background.webp",
		),
	waltz_night: async () =>
		await createBackgroundStage(
			"/shared/images/mapping/waltz-of-the-night/bg.webp",
		),
};
