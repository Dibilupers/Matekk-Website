import { loadCcnpEncorQuestionBank } from "../../../../../../utils/ccnpEncorQuestionBankApi";
import { buildCcnpEncorModuleQuizzes } from "./ccnpEncorQuizBuilder";

export const CCNP_ENCOR_MODULE_QUIZ_DURATION_SECONDS = 20 * 60;

let cachedModuleQuizzes = null;
let pendingModuleQuizzes = null;

export { buildCcnpEncorModuleQuizzes };

export async function loadCcnpEncorModuleQuizzes() {
	if (cachedModuleQuizzes) return cachedModuleQuizzes;
	pendingModuleQuizzes ??= loadCcnpEncorQuestionBank()
		.then(({ questions }) => {
			const moduleQuizzes = buildCcnpEncorModuleQuizzes(questions);
			cachedModuleQuizzes = moduleQuizzes;
			return moduleQuizzes;
		})
		.finally(() => { pendingModuleQuizzes = null; });
	return pendingModuleQuizzes;
}

export function getCachedCcnpEncorModuleQuizQuestions(moduleNumber) {
	return cachedModuleQuizzes?.find((quiz) => quiz.number === moduleNumber)?.questions;
}
