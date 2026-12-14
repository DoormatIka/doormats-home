import { stages } from "/shared/components/backgrounds.js";

export async function onJoin() {
	const previous = document.documentElement.dataset.theme;
	document.documentElement.dataset.theme = "evergreen";

	const cleanup = await stages.shrine();

	return async () => {
		document.documentElement.dataset.theme = previous;
		cleanup();
	};
}
