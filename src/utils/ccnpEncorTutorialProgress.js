import { CCNP_ENCOR_CURRICULUM } from "../pages/modules/programs/Cisco/CCNP/CCNPEnterprise/CCNPEncor/ccnpEncorCurriculum.js";

const CCNP_ENCOR_TUTORIAL_PROGRESS_KEY = "matekk-ccnp-encor-tutorial-progress";

function getTutorialProgressKey(userId) {
	if ((typeof userId !== "string" && typeof userId !== "number") || String(userId).trim() === "") {
		throw new TypeError("A signed-in user ID is required to access CCNP ENCOR tutorial progress.");
	}
	return `${CCNP_ENCOR_TUTORIAL_PROGRESS_KEY}:${encodeURIComponent(String(userId))}`;
}

function getValidTutorialNumbers() {
	return new Set(CCNP_ENCOR_CURRICULUM.flatMap((module) => module.tutorials.map((tutorial) => tutorial.number)));
}

export function readCcnpEncorTutorialProgress(userId) {
	const savedProgress = window.localStorage.getItem(getTutorialProgressKey(userId));
	if (!savedProgress) return new Set();

	try {
		const tutorialNumbers = JSON.parse(savedProgress);
		if (!Array.isArray(tutorialNumbers) || tutorialNumbers.some((number) => typeof number !== "string")) {
			throw new TypeError("Saved CCNP ENCOR tutorial progress has an invalid structure.");
		}
		const validTutorialNumbers = getValidTutorialNumbers();
		return new Set(tutorialNumbers.filter((number) => validTutorialNumbers.has(number)));
	} catch (error) {
		console.error("Unable to restore saved CCNP ENCOR tutorial progress.", error);
		return new Set();
	}
}

export function markCcnpEncorTutorialCompleted(userId, tutorialPath) {
	const tutorial = CCNP_ENCOR_CURRICULUM
		.flatMap((module) => module.tutorials)
		.find((item) => item.path === tutorialPath);
	if (!tutorial) return null;

	const completedTutorials = readCcnpEncorTutorialProgress(userId);
	completedTutorials.add(tutorial.number);
	window.localStorage.setItem(
		getTutorialProgressKey(userId),
		JSON.stringify([...completedTutorials]),
	);
	return completedTutorials;
}
