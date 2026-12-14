import { loadCcnpEncorQuestionBank } from "../../../../../../../utils/ccnpEncorQuestionBankApi";
import { CCNP_ENCOR_PART1_QUESTIONS } from "./encorPart1Questions";
import { CCNP_ENCOR_PART2_QUESTIONS } from "./encorPart2Questions";
import { CCNP_ENCOR_PART3_QUESTIONS } from "./encorPart3Questions";
import { CCNP_ENCOR_PART4_QUESTIONS } from "./encorPart4Questions";
import { CCNP_ENCOR_PART5_QUESTIONS } from "./encorPart5Questions";
import { CCNP_ENCOR_PART6_QUESTIONS } from "./encorPart6Questions";
import { CCNP_ENCOR_PART7_QUESTIONS } from "./encorPart7Questions";
import { CCNP_ENCOR_PART8_QUESTIONS } from "./encorPart8Questions";
import { buildCcnpEncorModuleQuizzes } from "./ccnpEncorQuizBuilder";

export const CCNP_ENCOR_MODULE_QUIZ_DURATION_SECONDS = 20 * 60;

const BUNDLED_ENCOR_QUESTIONS = [
	...CCNP_ENCOR_PART1_QUESTIONS,
	...CCNP_ENCOR_PART2_QUESTIONS,
	...CCNP_ENCOR_PART3_QUESTIONS,
	...CCNP_ENCOR_PART4_QUESTIONS,
	...CCNP_ENCOR_PART5_QUESTIONS,
	...CCNP_ENCOR_PART6_QUESTIONS,
	...CCNP_ENCOR_PART7_QUESTIONS,
	...CCNP_ENCOR_PART8_QUESTIONS,
];

let cachedModuleQuizzes = null;
let pendingModuleQuizzes = null;

export { buildCcnpEncorModuleQuizzes };

export async function loadCcnpEncorModuleQuizzes() {
	if (cachedModuleQuizzes) return cachedModuleQuizzes;
	pendingModuleQuizzes ??= loadCcnpEncorQuestionBank()
		.then(({ questions }) => {
			const moduleQuizzes = buildCcnpEncorModuleQuizzes(questions, BUNDLED_ENCOR_QUESTIONS);
			cachedModuleQuizzes = moduleQuizzes;
			return moduleQuizzes;
		})
		.finally(() => { pendingModuleQuizzes = null; });
	return pendingModuleQuizzes;
}

export function getCachedCcnpEncorModuleQuizQuestions(moduleNumber) {
	return cachedModuleQuizzes?.find((quiz) => quiz.number === moduleNumber)?.questions;
}
