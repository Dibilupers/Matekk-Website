import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../../../../../../../context/auth-context";
import { loadCcnpEncorQuestionBank } from "../../../../../../../utils/ccnpEncorQuestionBankApi";
import ProgramCompositeExam from "../../../CCNA/programCompositeExam";
import {
	buildCcnpEncorExamFormatsForVersion,
	normalizeCcnpEncorVersion,
} from "./encorPart1ExamFormats";

export default function CcnpEncorExam() {
	const { isOnline } = useAuth();
	const [searchParams] = useSearchParams();
	const version = normalizeCcnpEncorVersion(searchParams.get("version"));
	const [state, setState] = useState({ version: null, attempt: null, status: "loading", formats: null, error: null });
	const [loadAttempt, setLoadAttempt] = useState(0);

	useEffect(() => {
		let active = true;
		if (!isOnline) return () => { active = false; };
		loadCcnpEncorQuestionBank(`CCNP ENCOR ${version}`)
			.then(({ questions }) => {
				if (!active) return;
				if (!questions.length) {
					throw new Error(`The Supabase CCNP ENCOR ${version} question bank is empty.`);
				}
				const formats = buildCcnpEncorExamFormatsForVersion(questions, version);
				setState({ version, attempt: loadAttempt, status: "ready", formats, error: null });
			})
			.catch((error) => {
				if (!active) return;
				setState({
					version,
					attempt: loadAttempt,
					status: "error",
					formats: null,
					error: error instanceof Error
						? error.message
						: "The Supabase CCNP ENCOR question bank could not be loaded.",
				});
			});

		return () => { active = false; };
	}, [isOnline, loadAttempt, version]);

	const visibleState = !isOnline
		? {
			status: "error",
			formats: null,
			error: "Connect to the internet to load the CCNP ENCOR questions from Supabase.",
		}
		: state.version !== version || state.attempt !== loadAttempt
			? { status: "loading", formats: null, error: null }
			: state;

	if (visibleState.status === "loading") {
		return (
			<main className="flex min-h-screen items-center justify-center bg-[#f5f9f9] px-4 text-[#17233d]">
				<p role="status" className="rounded-2xl border border-[#d6e5e7] bg-white px-6 py-4 text-sm font-semibold text-[#005b6b] shadow-sm">
					Loading Supabase CCNP ENCOR questions...
				</p>
			</main>
		);
	}

	if (visibleState.status === "error") {
		return (
			<main className="flex min-h-screen items-center justify-center bg-[#f5f9f9] px-4 text-[#17233d]">
				<section className="w-full max-w-xl rounded-2xl border border-[#d6e5e7] bg-white p-6 shadow-sm sm:p-8">
					<p className="text-sm font-bold uppercase tracking-wide text-[#005b6b]">CCNP ENCOR Exam</p>
					<h1 className="mt-2 text-2xl font-extrabold">Could not load exam questions</h1>
					<p role="alert" className="mt-3 text-sm leading-6 text-[#526584]">{visibleState.error}</p>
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
			examFormats={visibleState.formats}
			dashboardPath="/modules/programs/ccnp/enterprise/encor"
		/>
	);
}
