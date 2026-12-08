import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, CheckCircle2, ChevronLeft, ChevronRight, Flag, Moon, RotateCcw, Sun, X } from "lucide-react";
import { Link, useBlocker } from "react-router-dom";
import { useAuth } from "../../../../../context/auth-context";
import TrainingLogo from "../../../../../assets/MATEKK_training_logo.png";
import ExamBrand from "../../../../../components/ExamBrand";
import { isAnswerCorrect, isQuestionAnswered } from "../../../../../utils/ccnaExamGrading";
import { isCcnaQuestionModule } from "../../../../../utils/ccnaQuestionModule";
import { loadCcnaAllQuestionsBank } from "../../../../../utils/ccnaQuestionBankApi";
import { loadCachedCcnaAllQuestionsBank } from "../../../../../utils/ccnaOfflineQuestionBank";
import { QuestionExhibits, QuestionInput, QuestionPrompt, QuestionReview } from "./ccnaExamQuestionViews";
import { applyNativeExhibit } from "./ccnaCompositeSetQuestions";
import {
	getOfflineLegacyQuestionBank,
	getOfflineReferExhibitQuestionBank,
} from "./ccnaOfflineExamQuestions";

function isValidSavedAnswer(question, answer) {
	if (["match", "drag_drop", "click_boxes", "image"].includes(question.type)) {
		const validMatchingAnswer = Array.isArray(answer) &&
			answer.length === question.items.length &&
			answer.every((index) => Number.isInteger(index) && index >= 0 && index < question.choices.length);
		return validMatchingAnswer &&
			(question.type !== "click_boxes" ||
				(question.items.length === question.choices.length && new Set(answer).size === answer.length));
	}
	if (question.type === "multi") {
		return Array.isArray(answer) &&
			answer.length === question.answer.length &&
			answer.every((index) => Number.isInteger(index) && index >= 0 && index < question.options.length);
	}
	return Number.isInteger(answer) && answer >= 0 && answer < question.options.length;
}

function shuffleQuestions(items) {
	const shuffled = [...items];
	for (let index = shuffled.length - 1; index > 0; index -= 1) {
		const randomIndex = Math.floor(Math.random() * (index + 1));
		[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
	}
	return shuffled;
}

export default function CCNAAllQuestionsExam({ exhibitsOnly = false }) {
	const { profile, isOnline } = useAuth();
	const isAdmin = profile?.role?.trim().toLowerCase() === "admin";
	const hideExamExhibitImages = true;
	const baseStorageKey = profile?.userId === null || profile?.userId === undefined
		? null
		: `matekk-ccna-all-questions:${encodeURIComponent(String(profile.userId))}`;
	const storageKey = baseStorageKey
		? `${baseStorageKey}${exhibitsOnly ? ":offline-exhibits" : ""}`
		: null;
	const [loadState, setLoadState] = useState({ status: "loading", error: null });
	const [questionBankSource, setQuestionBankSource] = useState(null);
	const [loadAttempt, setLoadAttempt] = useState(0);
	const [questions, setQuestions] = useState([]);
	const [answers, setAnswers] = useState({});
	const [flaggedQuestions, setFlaggedQuestions] = useState({});
	const [currentIndex, setCurrentIndex] = useState(0);
	const [furthestOpenedIndex, setFurthestOpenedIndex] = useState(0);
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [isDark, setIsDark] = useState(false);
	const [score, setScore] = useState(0);
	const [storageError, setStorageError] = useState(null);
	const [questionNumberInput, setQuestionNumberInput] = useState("1");
	const [isRetakeConfirmationOpen, setIsRetakeConfirmationOpen] = useState(false);
	const [isSubmitConfirmationOpen, setIsSubmitConfirmationOpen] = useState(false);
	const blocker = useBlocker(({ currentLocation, nextLocation }) =>
		!isSubmitted &&
		(currentLocation.pathname !== nextLocation.pathname ||
			currentLocation.search !== nextLocation.search ||
			currentLocation.hash !== nextLocation.hash),
	);
	// Results page: show only correct / incorrect / unanswered questions when stepping through the review
	const [reviewFilter, setReviewFilter] = useState("all");
	const questionCardRef = useRef(null);
	const reviewSectionRef = useRef(null);
	const resultSummaryRef = useRef(null);
	const previouslySubmittedRef = useRef(false);
	const question = questions[currentIndex];
	const canSkipQuestion = isAdmin;
	const answeredCount = useMemo(
		() => questions.reduce((count, item, index) => count + Number(isQuestionAnswered(item, answers[index])), 0),
		[answers, questions],
	);
	const unansweredCount = questions.length - answeredCount;
	const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;
	const answeredPercentage = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
	const percentage = questions.length ? Math.round((score / questions.length) * 100) : 0;
	const reviewStatuses = useMemo(
		() => (isSubmitted
			? questions.map((item, index) => (isAnswerCorrect(item, answers[index])
				? "correct"
				: isQuestionAnswered(item, answers[index]) ? "incorrect" : "unanswered"))
			: []),
		[answers, isSubmitted, questions],
	);
	const reviewCounts = useMemo(() => reviewStatuses.reduce(
		(counts, status) => ({ ...counts, [status]: counts[status] + 1 }),
		{ all: reviewStatuses.length, correct: 0, incorrect: 0, unanswered: 0 },
	), [reviewStatuses]);
	const matchesReviewFilter = (index) => reviewFilter === "all" || reviewStatuses[index] === reviewFilter;
	// The nearest question before / after the current one that fits the chosen filter (-1 if none)
	const findReviewIndex = (from, step) => {
		for (let index = from + step; index >= 0 && index < questions.length; index += step) {
			if (matchesReviewFilter(index)) return index;
		}
		return -1;
	};
	const previousReviewIndex = isSubmitted ? findReviewIndex(currentIndex, -1) : -1;
	const nextReviewIndex = isSubmitted ? findReviewIndex(currentIndex, 1) : -1;

	useEffect(() => {
		let isActive = true;
		setLoadState({ status: "loading", error: null });
		const bankRequest = exhibitsOnly
			? Promise.resolve({
				questions: getOfflineReferExhibitQuestionBank(),
				skippedCount: 0,
				source: "bundled",
			})
			: isOnline
			? loadCcnaAllQuestionsBank().then((bank) => ({ ...bank, source: "online" }))
			: loadCachedCcnaAllQuestionsBank().then((questions) => questions
				? { questions, skippedCount: 0, source: "cached-online" }
				: {
					questions: getOfflineLegacyQuestionBank(),
					skippedCount: 0,
					source: "bundled",
				});
		bankRequest
			.then(({ questions: validQuestions, source }) => {
				const bankQuestions = [...validQuestions]
					.filter((item) => !isOnline || isCcnaQuestionModule(item.moduleTitle ?? item.module))
					.map((item) => source !== "bundled" ? applyNativeExhibit(item) : item)
					.sort((left, right) => left.bankId - right.bankId);
				if (!bankQuestions.length) {
					throw new TypeError("The Questions table has no questions that can be rendered and graded.");
				}
				if (!isActive) return;

				let orderedQuestions = exhibitsOnly ? bankQuestions : shuffleQuestions(bankQuestions);
				if (storageKey) {
					try {
						const saved = window.localStorage.getItem(storageKey);
						if (saved) {
							const parsed = JSON.parse(saved);
							const questionById = new Map(bankQuestions.map((item) => [item.bankId, item]));
							const savedQuestionIds = parsed?.version === 1 && Array.isArray(parsed.questionIds)
								? parsed.questionIds
								: [];
							const matchesBank = parsed?.version === 1 &&
								savedQuestionIds.length === bankQuestions.length &&
								new Set(savedQuestionIds).size === bankQuestions.length &&
								savedQuestionIds.every((id) => questionById.has(id)) &&
								(!exhibitsOnly || savedQuestionIds.every((id, index) => id === bankQuestions[index].bankId));
							if (matchesBank) {
								orderedQuestions = savedQuestionIds.map((id) => questionById.get(id));
								const restoredAnswers = {};
								if (parsed.answers && typeof parsed.answers === "object" && !Array.isArray(parsed.answers)) {
									for (const [indexText, answer] of Object.entries(parsed.answers)) {
										const index = Number(indexText);
										if (Number.isInteger(index) && orderedQuestions[index] && isValidSavedAnswer(orderedQuestions[index], answer)) {
											restoredAnswers[index] = answer;
										}
									}
								}
								setAnswers(restoredAnswers);
								const restoredIndex = Number.isInteger(parsed.currentIndex)
									? Math.max(0, Math.min(parsed.currentIndex, orderedQuestions.length - 1))
									: 0;
								const restoredFurthestIndex = Number.isInteger(parsed.furthestOpenedIndex)
									? Math.max(restoredIndex, Math.min(parsed.furthestOpenedIndex, orderedQuestions.length - 1))
									: restoredIndex;
								setCurrentIndex(restoredIndex);
								setFurthestOpenedIndex(restoredFurthestIndex);
								if (parsed.isSubmitted === true) {
									setIsSubmitted(true);
									setScore(orderedQuestions.reduce(
										(total, item, index) => total + Number(isAnswerCorrect(item, restoredAnswers[index])),
										0,
									));
								}
								const restoredFlags = {};
								if (parsed.flaggedQuestions && typeof parsed.flaggedQuestions === "object" && !Array.isArray(parsed.flaggedQuestions)) {
									for (const [indexText, isFlagged] of Object.entries(parsed.flaggedQuestions)) {
										const index = Number(indexText);
										if (Number.isInteger(index) && index >= 0 && index < orderedQuestions.length && isFlagged === true) {
											restoredFlags[index] = true;
										}
									}
								}
								setFlaggedQuestions(restoredFlags);
							} else {
								window.localStorage.removeItem(storageKey);
							}
						}
					} catch (error) {
						console.error("Unable to restore all-questions exam progress.", error);
						setStorageError("Saved progress could not be restored. You can still continue this exam.");
					}
				}
				setQuestions(orderedQuestions);
				setQuestionBankSource(source);
				setLoadState({ status: "ready", error: null });
			})
			.catch((error) => {
				console.error("Unable to load the full CCNA question bank.", error);
				if (isActive) setLoadState({
					status: "error",
					error: error instanceof Error ? error.message : "The online question bank could not be loaded.",
				});
			});
		return () => {
			isActive = false;
		};
	}, [exhibitsOnly, isOnline, loadAttempt, storageKey]);

	useEffect(() => {
		if (loadState.status !== "ready" || !storageKey || questions.length === 0) return;
		try {
			window.localStorage.setItem(storageKey, JSON.stringify({
				version: 1,
				questionIds: questions.map((item) => item.bankId),
				answers,
				flaggedQuestions,
				currentIndex,
				furthestOpenedIndex,
				isSubmitted,
			}));
			setStorageError(null);
		} catch (error) {
			console.error("Unable to save all-questions exam progress.", error);
			setStorageError("Your latest progress could not be saved in this browser.");
		}
	}, [answers, currentIndex, flaggedQuestions, furthestOpenedIndex, isSubmitted, loadState.status, questions, storageKey]);

	useEffect(() => {
		setQuestionNumberInput(String(currentIndex + 1));
	}, [currentIndex]);

	useEffect(() => {
		if (!question) return;
		const justSubmitted = isSubmitted && !previouslySubmittedRef.current;
		previouslySubmittedRef.current = isSubmitted;
		const animationFrame = window.requestAnimationFrame(() => {
			const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			(justSubmitted ? resultSummaryRef : questionCardRef).current?.scrollIntoView({
				behavior: reduceMotion ? "auto" : "smooth",
				block: "start",
			});
		});
		return () => window.cancelAnimationFrame(animationFrame);
	}, [currentIndex, isSubmitted, question]);

	function goToQuestion(index, { skipUnanswered = false } = {}) {
		if (!Number.isInteger(index) || index < 0 || index >= questions.length) return;
		if (!isSubmitted) {
			if (index > currentIndex &&
				!isQuestionAnswered(question, answers[currentIndex]) &&
				!(skipUnanswered && canSkipQuestion)) return;
			if (index > furthestOpenedIndex + 1) return;
			setFurthestOpenedIndex((furthest) => Math.max(furthest, index));
		}
		setCurrentIndex(index);
	}

	function jumpToQuestion(event) {
		event.preventDefault();
		const questionNumber = Number(questionNumberInput);
		const lastAllowed = isSubmitted ? questions.length : furthestOpenedIndex + 1;
		if (Number.isInteger(questionNumber) && questionNumber >= 1 && questionNumber <= lastAllowed) {
			goToQuestion(questionNumber - 1);
		} else {
			setQuestionNumberInput(String(currentIndex + 1));
		}
	}

	function chooseReviewFilter(filter) {
		setReviewFilter(filter);
		if (filter === "all" || reviewStatuses[currentIndex] === filter) return;
		const first = reviewStatuses.findIndex((status) => status === filter);
		if (first >= 0) goToQuestion(first);
	}

	function scrollToSection(sectionRef) {
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		sectionRef.current?.scrollIntoView({
			behavior: reduceMotion ? "auto" : "smooth",
			block: "start",
		});
	}

	function reviewAnswers() {
		scrollToSection(reviewSectionRef);
	}

	function finishReview() {
		scrollToSection(resultSummaryRef);
	}

	function submitExam() {
		const finalScore = questions.reduce(
			(total, item, index) => total + Number(isAnswerCorrect(item, answers[index])),
			0,
		);
		setIsSubmitConfirmationOpen(false);
		setScore(finalScore);
		setIsSubmitted(true);
		goToQuestion(0);
	}

	function restartExam() {
		if (!exhibitsOnly) setQuestions((currentQuestions) => shuffleQuestions(currentQuestions));
		setAnswers({});
		setFlaggedQuestions({});
		setCurrentIndex(0);
		setFurthestOpenedIndex(0);
		setIsSubmitted(false);
		setScore(0);
		setReviewFilter("all");
		setQuestionNumberInput("1");
		setIsRetakeConfirmationOpen(false);
	}

	if (loadState.status !== "ready") {
		return (
			<main className="flex min-h-screen items-center justify-center bg-[#f5f9f9] px-4 py-16 text-[#17233d] sm:px-8">
				<section className="w-full max-w-xl rounded-2xl border border-[#d6e5e7] bg-white p-8 text-center shadow-sm">
					<h1 className="text-2xl font-bold">
						{loadState.status === "loading" ? "Loading the full question bank" : "Unable to load the question bank"}
					</h1>
					<p role={loadState.status === "error" ? "alert" : undefined} className="mt-3 text-sm leading-6 text-[#64748b]">
						{loadState.status === "loading"
							? "Preparing every usable question in random order. This may take a moment."
							: loadState.error}
					</p>
					{loadState.status === "error" && (
						<button
							type="button"
							onClick={() => setLoadAttempt((attempt) => attempt + 1)}
							className="mt-6 rounded-full bg-[#005b6b] px-6 py-3 font-semibold text-white transition hover:bg-[#004653]"
						>
							Try again
						</button>
					)}
				</section>
			</main>
		);
	}

	if (exhibitsOnly && isOnline) {
		return (
			<main className="flex min-h-screen items-center justify-center bg-[#f5f9f9] px-4 py-16 text-[#17233d] sm:px-8">
				<section className="w-full max-w-xl rounded-2xl border border-[#d6e5e7] bg-white p-8 text-center shadow-sm">
					<h1 className="text-2xl font-bold">Offline Refer to Exhibit exam</h1>
					<p className="mt-3 text-sm leading-6 text-[#64748b]">
						This question set is available only while the app is offline.
					</p>
					<Link to="/modules/programs/ccna" className="mt-6 inline-flex rounded-full bg-[#005b6b] px-6 py-3 font-semibold text-white transition hover:bg-[#004653]">
						Return to CCNA
					</Link>
				</section>
			</main>
		);
	}

	if (!question) return null;

	return (
		<main data-theme={isDark ? "dark" : "light"} className="ccna-page-enter min-h-screen bg-[#f5f9f9] px-4 py-6 text-[#17233d] sm:px-8 sm:py-8">
			<div className="mx-auto max-w-[1125px]">
				<header className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#d6e5e7] pb-5">
					<div className="flex min-w-0 items-center gap-4">
						{isOnline ? (
							<Link to="/modules/programs/ccna" aria-label="Back to CCNA course" className="ccna-training-logo shrink-0 rounded-lg bg-white px-3 py-2 shadow-sm">
								<img src={TrainingLogo} alt="MATEKK Cybercore Academy" className="h-auto w-32 sm:w-36" />
							</Link>
						) : (
							<ExamBrand to="/modules/programs/ccna" isDark={isDark} />
						)}
						<div className="hidden min-w-0 border-l border-[#cbd5e1] pl-4 sm:block">
							<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#70809a]">CCNA composite exam</p>
							<p className="mt-1 truncate text-sm font-bold text-[#17233d]">
								{exhibitsOnly ? "Refer to Exhibit Exam" : "All Questions Exam"} · {questionBankSource === "cached-online"
									? "Saved Online Question Bank"
									: questionBankSource === "bundled"
										? "Built-in Offline Question Bank"
										: "Online Question Bank"}
							</p>
						</div>
					</div>
					<div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
						<button
							type="button"
							onClick={() => setIsDark((current) => !current)}
							aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
							aria-pressed={isDark}
							className="ccna-dark-hover inline-flex shrink-0 items-center gap-2 rounded-full border border-[#c9dfe2] bg-white px-3 py-2 text-xs font-semibold text-[#005b6b] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md hover:bg-[#e8f3f4] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-4 sm:text-sm"
						>
							{isDark ? <Sun size={16} /> : <Moon size={16} />}
							<span className="hidden sm:inline">{isDark ? "Light mode" : "Dark mode"}</span>
						</button>
						<Link to="/modules/programs/ccna" className="ccna-dark-hover inline-flex shrink-0 items-center gap-2 rounded-full border border-[#c9dfe2] bg-white px-3 py-2 text-xs font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4] sm:px-4 sm:text-sm">
							<X size={16} /> Exit exam
						</Link>
					</div>
				</header>

				{storageError && (
					<p role="status" className="mb-4 rounded-xl border border-[#f0d79e] bg-[#fffaf0] px-4 py-3 text-sm text-[#805b12]">
						{storageError}
					</p>
				)}
				{questionBankSource === "bundled" && (
					<p role="status" className="mb-4 rounded-xl border border-[#f0d79e] bg-[#fffaf0] px-4 py-3 text-sm leading-6 text-[#805b12]">
						This device has not saved the complete online question bank. Connect to the internet and open this exam once to save it for offline use.
					</p>
				)}
				{!isSubmitted ? (
					<>
						<section aria-label="Exam progress" className="mb-5 rounded-2xl border border-[#d6e5e7] bg-white p-5 shadow-sm sm:mb-6 sm:p-8">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<p className="rounded-xl bg-[#e1f5ef] px-4 py-2 text-sm font-semibold text-[#075b4a]">
									{exhibitsOnly ? "Refer to Exhibit Exam" : "All Questions Exam"}
								</p>
								<div className="shrink-0 rounded-full border border-[#c9dfe2] bg-white px-3 py-2 text-xs font-semibold text-[#005b6b] sm:px-4 sm:text-sm">
									No time limit
								</div>
							</div>
							<div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
								<h1 className="text-xl font-semibold text-[#17233d] sm:text-2xl">
									Question {currentIndex + 1} <span className="text-base font-normal text-[#64748b] sm:text-lg">of {questions.length.toLocaleString()}</span>
								</h1>
								<form onSubmit={jumpToQuestion} className="flex items-center gap-2 text-sm text-[#64748b]">
									<label htmlFor="ccna-all-question-number">Go to</label>
									<input
										id="ccna-all-question-number"
										type="number"
										min="1"
										max={Math.min(questions.length, furthestOpenedIndex + 1)}
										value={questionNumberInput}
										onChange={(event) => setQuestionNumberInput(event.target.value)}
										className="w-24 rounded-lg border border-[#c9dfe2] bg-white px-3 py-2 text-[#17233d]"
									/>
									<button type="submit" className="rounded-lg bg-[#e8f3f4] px-3 py-2 font-semibold text-[#005b6b] hover:bg-[#d8ebed]">
										Go
									</button>
								</form>
							</div>
							<p className="mt-2 text-sm text-[#64748b] sm:text-base">
								{answeredCount.toLocaleString()} answered <span aria-hidden="true">·</span> {answeredPercentage}%
							</p>
							<div
								role="progressbar"
								aria-label="Exam progress"
								aria-valuemin={0}
								aria-valuemax={questions.length}
								aria-valuenow={answeredCount}
								aria-valuetext={`${answeredCount} of ${questions.length} answered, ${answeredPercentage}%`}
								className={`exam-progress-track mt-3 h-2 overflow-hidden rounded-full ${isDark ? "bg-[#303a60]" : "bg-[#e7e7e7]"}`}
							>
								<div className={`exam-progress-fill h-full rounded-full transition-[width] ${isDark ? "bg-[#20c5d6] shadow-[0_0_10px_rgba(32,197,214,0.55)]" : "bg-[#159b73]"}`} style={{ width: `${answeredPercentage}%` }} />
							</div>
							<div className={`mt-4 flex flex-wrap gap-2.5 text-sm ${isDark ? "text-[#cbd5e1]" : "text-[#526584]"}`}>
								<span className={`exam-progress-badge rounded-xl px-3 py-2 ${isDark ? "bg-[#1b2947]" : "bg-[#f8fafb]"}`}>
									{answeredCount.toLocaleString()} answered
								</span>
								<button
									type="button"
									onClick={() => setFlaggedQuestions((previous) => ({
										...previous,
										[currentIndex]: !previous[currentIndex],
									}))}
									aria-label={`${flaggedQuestions[currentIndex] ? "Unflag" : "Flag"} question ${currentIndex + 1}; ${flaggedCount} flagged`}
									aria-pressed={Boolean(flaggedQuestions[currentIndex])}
									className={`exam-progress-badge inline-flex items-center gap-2 rounded-xl px-3 py-2 transition ${flaggedQuestions[currentIndex]
										? isDark ? "bg-[#42291f] text-[#ffc28e]" : "bg-[#fff1d6] text-[#8a5200]"
										: isDark ? "bg-[#1b2947] hover:bg-[#263654]" : "bg-[#f8fafb] hover:bg-[#eef3f5]"
										} ${flaggedQuestions[currentIndex] ? "exam-progress-flagged" : ""}`}
								>
									<Flag size={15} fill={flaggedQuestions[currentIndex] ? "currentColor" : "none"} />
									{flaggedCount.toLocaleString()} flagged
								</button>
								<span className={`exam-progress-badge rounded-xl px-3 py-2 ${isDark ? "bg-[#1b2947]" : "bg-[#f8fafb]"}`}>
									{unansweredCount.toLocaleString()} left
								</span>
							</div>
						</section>

						<section key={`question-${currentIndex}`} ref={questionCardRef} className="ccna-question-transition scroll-mt-4 rounded-[20px] border border-[#d6e5e7] bg-white p-4 shadow-sm sm:p-7">
							<p className="mb-2 text-sm text-[#70809a]">
								Question {currentIndex + 1} of {questions.length.toLocaleString()}
							</p>
							{!question.hidePrompt && (
								<QuestionPrompt
									prompt={question.prompt}
									hideExhibitImage={question.hideExhibitImage}
									hideExhibitImages={hideExamExhibitImages}
									offline={!isOnline}
									compactExhibit
									hasSeparateExhibit={Boolean(question.afterExhibit || question.exhibit || question.exhibitDiagram)}
								/>
							)}
							<QuestionExhibits question={question} className="mb-6" compact includeOfflineSourceImages={exhibitsOnly} hideExhibitImages={hideExamExhibitImages} />
							<QuestionInput
								key={currentIndex}
								question={question}
								value={answers[currentIndex]}
								onChange={(value) => setAnswers((previous) => ({ ...previous, [currentIndex]: value }))}
							/>
							<div className="mt-7 flex flex-wrap items-center justify-end gap-3">
								{canSkipQuestion && currentIndex < questions.length - 1 && (
									<button
										type="button"
										onClick={() => goToQuestion(currentIndex + 1, { skipUnanswered: true })}
										className="inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] bg-white px-6 py-3 font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]"
									>
										Skip question <ChevronRight size={18} />
									</button>
								)}
								{currentIndex === questions.length - 1 ? (
									<button type="button" onClick={() => setIsSubmitConfirmationOpen(true)} className="rounded-full bg-[#005b6b] px-6 py-3 font-semibold text-white transition hover:bg-[#004653]">
										Finish and review
									</button>
								) : (
									<button
										type="button"
										onClick={() => goToQuestion(currentIndex + 1)}
										disabled={!isQuestionAnswered(question, answers[currentIndex])}
										className="inline-flex items-center gap-2 rounded-full bg-[#005b6b] px-6 py-3 font-semibold text-white transition hover:bg-[#004653] disabled:cursor-not-allowed disabled:opacity-40"
									>
										Next Question <ChevronRight size={18} />
									</button>
								)}
							</div>
							{currentIndex < questions.length - 1 && (
								<button type="button" onClick={() => setIsSubmitConfirmationOpen(true)} className="mt-5 text-sm font-semibold text-[#71819b] underline decoration-[#c9dfe2] underline-offset-4 transition hover:text-[#005b6b]">
									Finish exam and see score
								</button>
							)}
						</section>
					</>
				) : (
					<>
						<section ref={resultSummaryRef} className="mb-6 grid scroll-mt-6 items-center gap-8 rounded-[24px] border border-[#d6e5e7] bg-white px-6 py-8 shadow-sm sm:px-10 lg:grid-cols-[1fr_0.8fr] lg:px-14">
							<div>
								<p className="inline-flex items-center gap-2 rounded-full bg-[#e8f3f4] px-3 py-1.5 text-xs font-bold tracking-wide text-[#005b6b]">
									<CheckCircle2 size={15} /> Exam complete
								</p>
								<h1 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-[#17233d] sm:text-4xl">
									Your score: <span className="text-[#005b6b]">{score.toLocaleString()} of {questions.length.toLocaleString()}</span>
								</h1>
								<p className="mt-3 max-w-xl leading-7 text-[#64748b]">
									You answered {answeredCount.toLocaleString()} of {questions.length.toLocaleString()} questions. Review your answers below.
								</p>
								<div className="mt-7 flex flex-wrap gap-3">
									<button
										type="button"
										onClick={() => setIsRetakeConfirmationOpen(true)}
										className="inline-flex items-center gap-2 rounded-full bg-[#005b6b] px-6 py-3 font-semibold text-white transition hover:bg-[#004653]"
									>
										<RotateCcw size={16} /> Retake exam
									</button>
									<button
										type="button"
										onClick={reviewAnswers}
										className="ccna-result-review-button inline-flex items-center gap-2 rounded-full border border-[#9fc8ce] px-6 py-3 font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]"
									>
										Review Answers <ArrowDown size={16} />
									</button>
								</div>
								<div className="mt-8 grid max-w-sm grid-cols-2 divide-x divide-[#dce5f2]">
									<div className="pr-4">
										<strong className="block text-2xl font-extrabold tabular-nums text-[#17233d]">{score.toLocaleString()}</strong>
										<span className="text-xs leading-4 text-[#71819b]">Your score<br />out of {questions.length.toLocaleString()}</span>
									</div>
									<div className="pl-4">
										<strong className="block text-2xl font-extrabold tabular-nums text-[#17233d]">{questions.length.toLocaleString()}</strong>
										<span className="text-xs leading-4 text-[#71819b]">Total<br />questions</span>
									</div>
								</div>
							</div>
							<div className="flex justify-center py-3">
								<div
									role="img"
									aria-label={`${percentage}% correct answers`}
									className="relative flex h-56 w-56 items-center justify-center rounded-full bg-[#dceff1] sm:h-64 sm:w-64"
								>
									<div className="absolute inset-[12px] rounded-full bg-[#eef7f8]" />
									<svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
										<circle cx="50" cy="50" r="46" fill="none" stroke="#dceff1" strokeWidth="4.5" />
										<circle
											cx="50"
											cy="50"
											r="46"
											fill="none"
											stroke="#005b6b"
											strokeWidth="4.5"
											strokeDasharray={`${2 * Math.PI * 46}`}
											strokeDashoffset={`${2 * Math.PI * 46 * (1 - percentage / 100)}`}
										/>
									</svg>
									<div className="absolute inset-[25px] rounded-full border-[10px] border-white" />
									<div className="relative z-10 text-center">
										<strong className="block text-5xl font-extrabold tracking-tight tabular-nums text-[#005b6b]">{percentage}%</strong>
										<span className="mt-1 block text-sm font-semibold text-[#64748b]">correct answers</span>
									</div>
								</div>
							</div>
						</section>
						<section ref={reviewSectionRef} aria-label="Find a question" className="mb-5 flex scroll-mt-6 flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d6e5e7] bg-white p-4 shadow-sm sm:p-5">
							<div role="group" aria-label="Show questions" className="flex flex-wrap gap-2">
								{[
									["all", "All"],
									["incorrect", "Incorrect"],
									["unanswered", "Unanswered"],
									["correct", "Correct"],
								].map(([filter, label]) => (
									<button
										key={filter}
										type="button"
										onClick={() => chooseReviewFilter(filter)}
										disabled={reviewCounts[filter] === 0}
										aria-pressed={reviewFilter === filter}
										className={`rounded-full border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${reviewFilter === filter ? "border-[#005b6b] bg-[#005b6b] text-white" : "border-[#c9dfe2] bg-white text-[#005b6b] hover:bg-[#e8f3f4]"}`}
									>
										{label} <span className="tabular-nums opacity-80">({reviewCounts[filter].toLocaleString()})</span>
									</button>
								))}
							</div>
							<form onSubmit={jumpToQuestion} className="flex items-center gap-2 text-sm text-[#64748b]">
								<label htmlFor="ccna-all-review-number">Go to</label>
								<input
									id="ccna-all-review-number"
									type="number"
									min="1"
									max={questions.length}
									value={questionNumberInput}
									onChange={(event) => setQuestionNumberInput(event.target.value)}
									className="w-24 rounded-lg border border-[#c9dfe2] bg-white px-3 py-2 text-[#17233d]"
								/>
								<button type="submit" className="rounded-lg bg-[#e8f3f4] px-3 py-2 font-semibold text-[#005b6b] hover:bg-[#d8ebed]">
									Go
								</button>
							</form>
						</section>
						<section key={`review-${currentIndex}`} ref={questionCardRef} className="ccna-question-transition scroll-mt-4 rounded-[20px] border border-[#d6e5e7] bg-white p-4 shadow-sm sm:p-7">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<h2 className="text-lg font-bold text-[#17233d]">
									Question {currentIndex + 1} of {questions.length.toLocaleString()}
								</h2>
								<span className={`rounded-full px-3 py-1 text-xs font-bold ${isAnswerCorrect(question, answers[currentIndex]) ? "bg-[#e8f3f4] text-[#005b6b]" : "bg-[#fff0e8] text-[#b4532a]"}`}>
									{isAnswerCorrect(question, answers[currentIndex]) ? "Correct" : isQuestionAnswered(question, answers[currentIndex]) ? "Incorrect" : "Unanswered"}
								</span>
							</div>
							{!question.hidePrompt && (
								<QuestionPrompt
									prompt={question.prompt}
									hideExhibitImage={question.hideExhibitImage}
									hideExhibitImages={hideExamExhibitImages}
									offline={!isOnline}
									compactExhibit
									hasSeparateExhibit={Boolean(question.afterExhibit || question.exhibit || question.exhibitDiagram)}
								/>
							)}
							<QuestionExhibits question={question} className="mb-6" compact includeOfflineSourceImages={exhibitsOnly} hideExhibitImages={hideExamExhibitImages} />
							<QuestionReview question={question} value={answers[currentIndex]} />
							{question.explanation && <p className="mt-5 rounded-xl bg-[#f5f9f9] px-4 py-3 text-sm leading-6 text-[#596983]"><strong className="text-[#005b6b]">Explanation: </strong>{question.explanation}</p>}
							<div className={`mt-7 flex flex-wrap gap-3 ${isOnline ? "justify-between" : "justify-end"}`}>
								{isOnline && (
									<button
										type="button"
										onClick={() => goToQuestion(previousReviewIndex)}
										disabled={previousReviewIndex < 0}
										className="inline-flex items-center gap-2 rounded-full border border-[#9fc8ce] px-5 py-3 font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4] disabled:cursor-not-allowed disabled:opacity-40"
									>
										<ChevronLeft size={18} /> Previous
									</button>
								)}
								<button
									type="button"
									onClick={() => goToQuestion(nextReviewIndex)}
									disabled={nextReviewIndex < 0}
									className="inline-flex items-center gap-2 rounded-full bg-[#005b6b] px-6 py-3 font-semibold text-white transition hover:bg-[#004653] disabled:cursor-not-allowed disabled:opacity-40"
								>
									Next <ChevronRight size={18} />
								</button>
								<button
									type="button"
									onClick={finishReview}
									className="inline-flex items-center gap-2 rounded-full border border-[#9fc8ce] px-5 py-3 font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]"
								>
									<CheckCircle2 size={18} /> Finish exam
								</button>
							</div>
						</section>
					</>
				)}
			</div>
			{isSubmitConfirmationOpen && createPortal(
				<div data-theme={isDark ? "dark" : "light"} className="fixed inset-0 z-[120] grid place-items-center bg-[#071126]/60 p-4 backdrop-blur-sm">
					<section
						role="alertdialog"
						aria-modal="true"
						aria-labelledby="ccna-all-submit-title"
						aria-describedby="ccna-all-submit-description"
						className="w-full max-w-md rounded-2xl border border-[#d6e5e7] bg-white p-5 text-[#17233d] shadow-2xl sm:p-8"
					>
						<p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#005b6b]">Finish exam</p>
						<h2 id="ccna-all-submit-title" className="mt-2 text-xl font-bold sm:text-2xl">
							Are you sure you want to finish this exam?
						</h2>
						<p id="ccna-all-submit-description" className="mt-3 text-sm leading-6 text-[#64748b]">
							You answered {answeredCount.toLocaleString()} of {questions.length.toLocaleString()} questions. Your answers will be scored and you’ll move to the results page. You won’t be able to change them after submitting.
						</p>
						<div className="mt-6 flex flex-wrap justify-end gap-3">
							<button
								type="button"
								onClick={() => setIsSubmitConfirmationOpen(false)}
								className="rounded-full border border-[#c9dfe2] px-5 py-2.5 text-sm font-semibold text-[#42516b] transition hover:bg-[#f5f9f9]"
							>
								Continue exam
							</button>
							<button
								type="button"
								onClick={submitExam}
								className="rounded-full bg-[#005b6b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004653]"
							>
								Yes, finish exam
							</button>
						</div>
					</section>
				</div>,
				document.body,
			)}
			{isRetakeConfirmationOpen && createPortal(
				<div data-theme="light" className="fixed inset-0 z-[120] grid place-items-center bg-[#071126]/60 p-4 backdrop-blur-sm">
					<section
						role="alertdialog"
						aria-modal="true"
						aria-labelledby="ccna-all-retake-title"
						aria-describedby="ccna-all-retake-description"
						className="w-full max-w-md rounded-2xl border border-[#d6e5e7] bg-white p-5 text-[#17233d] shadow-2xl sm:p-8"
					>
						<p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#005b6b]">New exam attempt</p>
						<h2 id="ccna-all-retake-title" className="mt-2 text-xl font-bold sm:text-2xl">
							Are you sure you want to retake the all-questions exam?
						</h2>
						<p id="ccna-all-retake-description" className="mt-3 text-sm leading-6 text-[#64748b]">
							This will clear your answers and review state and restart from question 1.
						</p>
						<div className="mt-6 flex flex-wrap justify-end gap-3">
							<button
								type="button"
								onClick={() => setIsRetakeConfirmationOpen(false)}
								className="rounded-full border border-[#c9dfe2] px-5 py-2.5 text-sm font-semibold text-[#42516b] transition hover:bg-[#f5f9f9]"
							>
								Cancel
							</button>
							<button
								type="button"
								onClick={restartExam}
								className="rounded-full bg-[#005b6b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004653]"
							>
								Yes, retake exam
							</button>
						</div>
					</section>
				</div>,
				document.body,
			)}
			{blocker.state === "blocked" && createPortal(
				<div data-theme={isDark ? "dark" : "light"} className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-[#071126]/55 p-4 backdrop-blur-[2px] sm:p-6">
					<section
						role="alertdialog"
						aria-modal="true"
						aria-labelledby="ccna-all-questions-exit-title"
						aria-describedby="ccna-all-questions-exit-description"
						className="w-full max-w-md rounded-2xl border border-[#d6e5e7] bg-white p-5 text-[#17233d] shadow-2xl sm:p-8"
					>
						<p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#005b6b]">Exam in progress</p>
						<h2 id="ccna-all-questions-exit-title" className="mt-2 text-xl font-bold sm:text-2xl">
							Are you sure you want to exit the exam?
						</h2>
						<p id="ccna-all-questions-exit-description" className="mt-3 text-sm leading-6 text-[#64748b] sm:text-base">
							{storageKey && !storageError
								? "Your answers and flagged questions are saved automatically. You can continue this exam when you return."
								: storageError
									? "Your latest progress could not be saved. If you exit now, you may lose your recent changes."
									: "Your progress may not be saved after you exit this exam."}
						</p>
						<div className="mt-6 flex flex-wrap justify-end gap-3">
							<button
								type="button"
								onClick={() => blocker.reset()}
								className="ccna-modal-stay rounded-full border border-[#c9dfe2] px-4 py-2.5 text-sm font-semibold text-[#42516b] transition hover:bg-[#f5f9f9] sm:px-5"
							>
								Stay in exam
							</button>
							<button
								type="button"
								onClick={() => blocker.proceed()}
								className="rounded-full bg-[#005b6b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004653] sm:px-5"
							>
								Exit exam
							</button>
						</div>
					</section>
				</div>,
				document.body,
			)}
		</main>
	);
}
