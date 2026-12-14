import { stages } from "/shared/components/backgrounds.js";

export async function onJoin() {
	const previous = document.documentElement.dataset.theme;
	document.documentElement.dataset.theme = "dark";

	const cleanup = await stages.waltz_night();

	return async () => {
		document.documentElement.dataset.theme = previous;
		cleanup();
	};
}
