import { useEffect, useState } from "react";
import { useAuth } from "../../../../../../../context/auth-context";
import { loadCcnpEncorQuestionBank } from "../../../../../../../utils/ccnpEncorQuestionBankApi";
import ProgramCompositeExam from "../../../CCNA/programCompositeExam";
import {
	buildCcnpEncorExamFormats,
	CCNP_ENCOR_EXAM_FORMATS,
} from "./encorPart1ExamFormats";
import { CCNP_ENCOR_PART8_QUESTIONS } from "./encorPart8Questions.js";

export default function CcnpEncorExam() {
	const { isOnline } = useAuth();
	const [state, setState] = useState({ status: "loading", formats: null, error: null });
	const [loadAttempt, setLoadAttempt] = useState(0);

	useEffect(() => {
		let active = true;
		if (!isOnline) {
			setState({
				status: "error",
				formats: null,
				error: "Connect to the internet to load the CCNP ENCOR questions from Supabase.",
			});
			return () => { active = false; };
		}

		setState({ status: "loading", formats: null, error: null });
		loadCcnpEncorQuestionBank()
			.then(({ questions }) => {
				if (!active) return;
				if (!questions.length) {
					throw new Error("The Supabase CCNP ENCOR question bank is empty.");
				}
				const formats = buildCcnpEncorExamFormats([
					...questions,
					...CCNP_ENCOR_PART8_QUESTIONS,
				]);
				if (CCNP_ENCOR_EXAM_FORMATS.latest_addition) {
					formats.latest_addition = CCNP_ENCOR_EXAM_FORMATS.latest_addition;
				}
				setState({ status: "ready", formats, error: null });
			})
			.catch((error) => {
				if (!active) return;
				setState({
					status: "error",
					formats: null,
					error: error instanceof Error
						? error.message
						: "The Supabase CCNP ENCOR question bank could not be loaded.",
				});
			});

		return () => { active = false; };
	}, [isOnline, loadAttempt]);

	if (state.status === "loading") {
		return (
			<main className="flex min-h-screen items-center justify-center bg-[#f5f9f9] px-4 text-[#17233d]">
				<p role="status" className="rounded-2xl border border-[#d6e5e7] bg-white px-6 py-4 text-sm font-semibold text-[#005b6b] shadow-sm">
					Loading Supabase CCNP ENCOR questions...
				</p>
			</main>
		);
	}

	if (state.status === "error") {
		return (
			<main className="flex min-h-screen items-center justify-center bg-[#f5f9f9] px-4 text-[#17233d]">
				<section className="w-full max-w-xl rounded-2xl border border-[#d6e5e7] bg-white p-6 shadow-sm sm:p-8">
					<p className="text-sm font-bold uppercase tracking-wide text-[#005b6b]">CCNP ENCOR Exam</p>
					<h1 className="mt-2 text-2xl font-extrabold">Could not load exam questions</h1>
					<p role="alert" className="mt-3 text-sm leading-6 text-[#526584]">{state.error}</p>
					<button
						type="button"
						onClick={() => setLoadAttempt((attempt) => attempt + 1)}
						className="mt-6 rounded-full bg-[#005b6b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#004653]"
					>
						Try again
					</button>
				</section>
			</main>
		);
	}

	return (
		<ProgramCompositeExam
			programKey="ccnp-encor"
			examFormats={state.formats}
			dashboardPath="/modules/programs/ccnp/enterprise/encor"
		/>
	);
}
