export function refreshSavedExamQuestion(question, currentBankQuestion) {
	if (!currentBankQuestion) {
		return { question, questionTypeChanged: false };
	}

	const questionTypeChanged = currentBankQuestion.type !== question.type;
	if (questionTypeChanged) {
		return { question: currentBankQuestion, questionTypeChanged };
	}

	const currentBankHasExhibit = Boolean(
		currentBankQuestion.imageUrl ||
		currentBankQuestion.exhibitImage ||
		currentBankQuestion.exhibit ||
		currentBankQuestion.exhibitPanels?.length ||
		currentBankQuestion.exhibitDiagram
	);
	if (!currentBankHasExhibit) {
		return { question, questionTypeChanged };
	}

	return {
		question: {
			...question,
			prompt: typeof currentBankQuestion.prompt === "string" && currentBankQuestion.prompt.trim()
				? currentBankQuestion.prompt
				: question.prompt,
			imageUrl: currentBankQuestion.imageUrl,
			exhibitImage: currentBankQuestion.exhibitImage,
			exhibit: currentBankQuestion.exhibit,
			exhibitPanels: currentBankQuestion.exhibitPanels,
			exhibitDiagram: currentBankQuestion.exhibitDiagram,
			afterExhibitPrompt: currentBankQuestion.afterExhibitPrompt,
			hideExhibitImage: currentBankQuestion.hideExhibitImage,
		},
		questionTypeChanged,
	};
}
