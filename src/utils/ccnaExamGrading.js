// Grading helpers for CCNA exam questions.
// Question types:
//   single (default) — options: string[], answer: number            (pick one)
//   multi            — options: string[], answer: number[]          ("Choose two")
//   match            — items: string[], choices: string[],
//                      answer: number[] (choice index for each item; numbered mode may use null for unused items)

export function questionType(question) {
	return question?.type ?? "single";
}

function isMatchingQuestion(question) {
	return ["match", "drag_drop", "click_boxes", "image"].includes(questionType(question));
}

export function isValidQuestion(question) {
	const type = questionType(question);
	if (typeof question?.prompt !== "string" || !question.prompt.trim()) return false;
	if (type === "study") return typeof question?.prompt === "string" && question.prompt.trim().length > 0;
	if (type === "text") {
		return typeof question?.prompt === "string" &&
			question.prompt.trim().length > 0 &&
			typeof question.answer === "string" &&
			question.answer.trim().length > 0;
	}
	if (isMatchingQuestion(question)) {
		const isNumberedMatch = type === "match" && question.matchStyle === "numbers";
		return Array.isArray(question.items) &&
			Array.isArray(question.choices) &&
			Array.isArray(question.answer) &&
			question.answer.length === question.items.length &&
			question.answer.every((a) =>
				(isNumberedMatch && a === null) ||
				(Number.isInteger(a) && a >= 0 && a < question.choices.length),
			) &&
			(!isNumberedMatch || (question.items.length <= 9 && question.answer.some(Number.isInteger))) &&
			(question.type !== "click_boxes" ||
				(question.items.length === question.choices.length &&
					new Set(question.answer).size === question.answer.length));
	}
	if (!Array.isArray(question?.options)) return false;
	if (question.options.length > 1 && question.options.every((option, index) =>
		String(option).trim().toLowerCase() === `option ${String.fromCharCode(65 + index).toLowerCase()}`,
	)) return false;
	if (type === "multi") {
		return Array.isArray(question.answer) &&
			question.answer.length > 0 &&
			question.answer.every((a) => Number.isInteger(a) && a >= 0 && a < question.options.length);
	}
	return Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length;
}

// How many choices a "multi" question needs (e.g. 2 for "Choose two")
export function requiredSelections(question) {
	return questionType(question) === "multi" && Array.isArray(question?.answer)
		? question.answer.length
		: 1;
}

export function isQuestionAnswered(question, value) {
	const type = questionType(question);
	if (type === "study") return value === true;
	if (type === "text") return typeof value === "string" && value.trim().length > 0;
	if (type === "multi") return Array.isArray(question?.answer) && Array.isArray(value) && value.length === question.answer.length;
	if (isMatchingQuestion(question)) {
		if (type === "match" && question.matchStyle === "numbers") {
			const requiredAssignments = groupSizes(question).reduce((total, size) => total + size, 0);
			return Array.isArray(question?.items) &&
				Array.isArray(question?.choices) &&
				Array.isArray(value) &&
				value.length === question.items.length &&
				value.every((entry) =>
					entry === null ||
					(Number.isInteger(entry) && entry >= 0 && entry < question.choices.length),
				) &&
				value.filter(Number.isInteger).length === requiredAssignments;
		}
		return Array.isArray(question?.items) &&
			Array.isArray(question?.choices) &&
			Array.isArray(value) &&
			value.length === question.items.length &&
			value.every((v) => Number.isInteger(v) && v >= 0 && v < question.choices.length);
	}
	return value !== undefined && value !== null;
}

export function isAnswerCorrect(question, value) {
	const type = questionType(question);
	if (type === "study") return false;
	if (type === "text") {
		const normalize = (answer) => answer.trim().replace(/\s+/g, " ").toLocaleLowerCase();
		return typeof value === "string" && typeof question?.answer === "string" &&
			normalize(value) === normalize(question.answer);
	}
	if (type === "multi") {
		if (!Array.isArray(question?.answer) || !Array.isArray(value) || value.length !== question.answer.length) return false;
		const picked = [...value].sort((a, b) => a - b);
		const correct = [...question.answer].sort((a, b) => a - b);
		return picked.every((v, i) => v === correct[i]);
	}
	if (isMatchingQuestion(question)) {
		return Array.isArray(question?.answer) && Array.isArray(value) &&
			question.answer.every((a, i) => value[i] === a);
	}
	return value === question?.answer;
}

export function isScoredQuestion(question) {
	return questionType(question) !== "study";
}

// How a matching question is answered on screen:
//   "assign" — each choice is used exactly once (e.g. order the route sources, match benefits to examples):
//              click a choice box to place it on a row; it disappears from the other rows.
//   "group"  — several items share a few groups (e.g. copper vs single-mode fiber):
//              type the item numbers, group by group, e.g. "1324".
//   "select" — anything else (or 10+ items, where typed numbers would be ambiguous): a dropdown per item.
export function matchMode(question) {
	if (!isMatchingQuestion(question)) return null;
	const { items, choices, answer } = question ?? {};
	if (!Array.isArray(items) || !Array.isArray(choices)) return null;
	if (question.matchStyle === "assign") return "assign";
	if (question.matchStyle === "numbers") {
		return items.length <= 9 &&
			Array.isArray(answer) &&
			answer.length === items.length &&
			answer.some(Number.isInteger) &&
			answer.every((index) =>
				index === null ||
				(Number.isInteger(index) && index >= 0 && index < choices.length),
			)
			? "group"
			: "select";
	}
	if (
		question.type === "image" &&
		Array.isArray(question.groupSizes) &&
		question.groupSizes.length === choices.length &&
		question.groupSizes.reduce((total, size) => total + size, 0) === items.length
	) return "group";
	if (
		!Array.isArray(answer) ||
		answer.length !== items.length ||
		answer.some((index) => !Number.isInteger(index) || index < 0 || index >= choices.length)
	) return "select";
	if (items.length === choices.length && new Set(answer).size === answer.length) return "assign";
	if (choices.length < items.length && items.length <= 9) return "group";
	return "select";
}

// Group mode: how many items belong in each group (shown as slots, like the original exam)
export function groupSizes(question) {
	// Exams from the backend send only the box sizes (the answer key stays on the server)
	const groupSizeTotal = Array.isArray(question?.groupSizes)
		? question.groupSizes.reduce((total, size) => total + size, 0)
		: null;
	if (
		Array.isArray(question?.groupSizes) &&
		question.groupSizes.length === question.choices?.length &&
		(groupSizeTotal === question.items?.length ||
			(question.matchStyle === "numbers" && groupSizeTotal <= question.items?.length))
	) return question.groupSizes;
	if (!Array.isArray(question?.choices) || !Array.isArray(question?.answer)) return [];
	return question.choices.map((_, choiceIndex) => question.answer.filter((a) => a === choiceIndex).length);
}

// Group mode: turns typed digits ("1324") into a choice index per item, or explains what's wrong
export function parseGroupCode(question, code) {
	// Exams send box sizes instead of the answer key, so either one is enough here
	if (!Array.isArray(question?.items) || !Array.isArray(question?.choices) || (!Array.isArray(question?.answer) && !Array.isArray(question?.groupSizes))) {
		return { value: null, error: "This matching question has invalid data. Reload the exam and try again." };
	}
	const digits = String(code ?? "").replace(/\s+/g, "");
	const total = question.items.length;
	if (!digits) return { value: question.items.map(() => null), error: "" };
	if (!/^\d+$/.test(digits)) return { value: null, error: "Use numbers only." };
	const numbers = [...digits].map(Number);
	if (numbers.some((n) => n < 1 || n > total)) return { value: null, error: `Use item numbers 1 to ${total}.` };
	if (new Set(numbers).size !== numbers.length) return { value: null, error: "Each number can only be used once." };
	const requiredAssignments = groupSizes(question).reduce((sum, size) => sum + size, 0);
	if (numbers.length > requiredAssignments) return { value: null, error: `Use no more than ${requiredAssignments} item numbers.` };
	const value = question.items.map(() => null);
	let position = 0;
	groupSizes(question).forEach((size, choiceIndex) => {
		for (let k = 0; k < size && position < numbers.length; k += 1, position += 1) value[numbers[position] - 1] = choiceIndex;
	});
	return { value, error: numbers.length > total ? "Too many numbers." : "" };
}

// Group mode: the number string for a set of answers, each group's numbers in ascending order
export function groupCode(question, value) {
	if (!Array.isArray(question?.choices) || !Array.isArray(value)) return "";
	return question.choices.map((_, choiceIndex) => value
		.map((choice, itemIndex) => (choice === choiceIndex ? itemIndex + 1 : null))
		.filter((n) => n !== null)
		.join("")).join("");
}
