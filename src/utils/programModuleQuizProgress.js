import {
	CCNA_MODULE_QUIZ_VERSION,
	getCcnaModuleQuizAttemptHistory,
	recordCcnaModuleQuizAttempt,
} from "./ccnaModuleQuizProgress.js";

const PROGRAM_QUIZ_PROGRESS_KEY = "matekk-program-module-quiz-progress";
const CCNA_CYBERSECURITY_MODULE_2_QUIZ_VERSION = CCNA_MODULE_QUIZ_VERSION + 1;

function getProgressKey(programKey, userId) {
	if (!["ccna-automation", "ccna-cybersecurity", "ccnp-encor", "ccnp-enarsi", "comptia-network-plus", "comptia-security-plus", "fortinet-fortios"].includes(programKey)) {
		throw new TypeError(`Unsupported program quiz key: ${programKey}`);
	}
	if ((typeof userId !== "string" && typeof userId !== "number") || String(userId).trim() === "") {
		throw new TypeError("A signed-in user ID is required to access program module quiz progress.");
	}
	return `${PROGRAM_QUIZ_PROGRESS_KEY}:${programKey}:${encodeURIComponent(String(userId))}`;
}

function createEmptyProgress() {
	return { activeModule: null, modules: {} };
}

export function getProgramModuleQuizVersion(programKey, moduleNumber) {
	if (programKey === "ccna-cybersecurity" && moduleNumber === "2.0") {
		return CCNA_CYBERSECURITY_MODULE_2_QUIZ_VERSION;
	}
	if (programKey === "ccnp-encor" || programKey === "ccnp-enarsi") return 1;
	return CCNA_MODULE_QUIZ_VERSION;
}

export function isCurrentProgramModuleQuizAttempt(attempt, programKey, moduleNumber) {
	return attempt?.quizVersion === getProgramModuleQuizVersion(programKey, moduleNumber);
}

export function readProgramModuleQuizProgress(programKey, userId) {
	const savedProgress = window.localStorage.getItem(getProgressKey(programKey, userId));
	if (!savedProgress) return createEmptyProgress();
	try {
		const progress = JSON.parse(savedProgress);
		if (!progress || typeof progress !== "object" || !progress.modules || typeof progress.modules !== "object") {
			throw new TypeError("Saved program module quiz progress has an invalid structure.");
		}
		return {
			activeModule: typeof progress.activeModule === "string" ? progress.activeModule : null,
			modules: progress.modules,
		};
	} catch (error) {
		console.error(`Unable to restore saved ${programKey} quiz progress.`, error);
		return createEmptyProgress();
	}
}

export function saveProgramModuleQuizProgress(programKey, userId, progress) {
	window.localStorage.setItem(getProgressKey(programKey, userId), JSON.stringify(progress));
}

export function beginProgramModuleQuiz(programKey, userId, moduleNumber, durationSeconds) {
	const progress = readProgramModuleQuizProgress(programKey, userId);
	const previousAttempt = progress.modules[moduleNumber];
	const quizVersion = getProgramModuleQuizVersion(programKey, moduleNumber);
	if (
		isCurrentProgramModuleQuizAttempt(previousAttempt, programKey, moduleNumber) &&
		previousAttempt.status === "in-progress" &&
		(!Number.isFinite(previousAttempt.deadline) || previousAttempt.deadline > Date.now())
	) {
		saveProgramModuleQuizProgress(programKey, userId, { ...progress, activeModule: moduleNumber });
		return previousAttempt;
	}

	const attempt = {
		status: "in-progress",
		currentIndex: 0,
		answers: {},
		lockedQuestions: {},
		checked: false,
		deadline: Date.now() + durationSeconds * 1000,
		quizVersion,
		attempts: (previousAttempt?.attempts ?? 0) + 1,
		bestScore: isCurrentProgramModuleQuizAttempt(previousAttempt, programKey, moduleNumber) ? previousAttempt.bestScore ?? null : null,
		attemptHistory: getCcnaModuleQuizAttemptHistory(previousAttempt, previousAttempt?.maxScore),
	};
	saveProgramModuleQuizProgress(programKey, userId, {
		...progress,
		activeModule: moduleNumber,
		modules: { ...progress.modules, [moduleNumber]: attempt },
	});
	return attempt;
}

export function expireProgramModuleQuizAttempt(programKey, userId, moduleNumber, questions) {
	const progress = readProgramModuleQuizProgress(programKey, userId);
	const attempt = progress.modules[moduleNumber];
	if (
		!isCurrentProgramModuleQuizAttempt(attempt, programKey, moduleNumber) ||
		attempt.status !== "in-progress" ||
		!Number.isFinite(attempt.deadline) ||
		attempt.deadline > Date.now()
	) {
		return false;
	}
	if (!Array.isArray(questions) || questions.length === 0) {
		throw new TypeError("Quiz questions are required to record an expired program quiz attempt.");
	}

	const score = questions.reduce(
		(total, question, index) => total + (attempt.answers?.[index] === question.answer ? 1 : 0),
		0,
	);
	const expiredAttempt = recordProgramModuleQuizAttempt({
		...attempt,
		status: "expired",
		score,
		maxScore: questions.length,
		submittedAt: Date.now(),
		bestScore: Math.max(attempt.bestScore ?? 0, score),
	}, questions.length);

	saveProgramModuleQuizProgress(programKey, userId, {
		...progress,
		activeModule: progress.activeModule === moduleNumber ? null : progress.activeModule,
		modules: { ...progress.modules, [moduleNumber]: expiredAttempt },
	});
	return true;
}

export function recordProgramModuleQuizAttempt(attempt, maxScore) {
	return recordCcnaModuleQuizAttempt(attempt, maxScore);
}
