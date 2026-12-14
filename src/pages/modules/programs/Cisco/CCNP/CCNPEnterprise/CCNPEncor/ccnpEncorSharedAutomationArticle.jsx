import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import CcnaAnsibleTutorial from "../../../CCNA/ccnaAnsibleTutorial";
import CcnaChefTutorial from "../../../CCNA/ccnaChefTutorial";
import CcnaJsonTutorial from "../../../CCNA/ccnaJsonTutorial";
import CcnaPuppetTutorial from "../../../CCNA/ccnaPuppetTutorial";
import CcnaRestApiTutorial from "../../../CCNA/ccnaRestApiTutorial";

const LESSONS = {
	"rest-api": { number: "6.4", title: "REST API Tutorial", Lesson: CcnaRestApiTutorial },
	puppet: { number: "6.5", title: "Puppet Tutorial", Lesson: CcnaPuppetTutorial },
	chef: { number: "6.6", title: "Chef Tutorial", Lesson: CcnaChefTutorial },
	ansible: { number: "6.7", title: "Ansible Tutorial", Lesson: CcnaAnsibleTutorial },
	json: { number: "6.8", title: "JSON Tutorial", Lesson: CcnaJsonTutorial },
};

export default function CCNPEncorSharedAutomationArticle({ lessonId }) {
	const lesson = LESSONS[lessonId];
	if (!lesson) throw new Error(`Unknown CCNP ENCOR automation lesson: ${lessonId}`);
	const { Lesson } = lesson;

	return (
		<main className="min-h-screen bg-[#f5f9f9] text-[#526584]">
			<div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10">
				<nav className="mb-8 flex min-w-0 flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
					<Link to="/modules/programs/ccnp/enterprise/encor" className="font-semibold text-[#005b6b] hover:underline">CCNP ENCOR</Link>
					<span aria-hidden="true">/</span>
					<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="font-semibold text-[#005b6b] hover:underline">Knowledge Hub</Link>
					<span aria-hidden="true">/</span>
					<span className="min-w-0 truncate text-[#8492a9]">{lesson.title}</span>
				</nav>

				<header className="overflow-hidden rounded-[28px] bg-[#0865c2] px-6 py-8 text-white shadow-[0_16px_38px_rgba(8,101,194,0.16)] sm:px-10 sm:py-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold">
						<BookOpen size={16} /> CCNP ENCOR · {lesson.number} Automation
					</div>
					<h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{lesson.title}</h1>
				</header>

				<article className="mt-8 min-w-0 break-words rounded-3xl border border-[#d6e5e7] bg-white p-5 sm:p-8">
					<Lesson />
				</article>

				<Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] px-5 py-2.5 text-sm font-semibold text-[#005b6b] transition hover:bg-[#e8f3f4]">
					<ArrowLeft size={16} /> Back to CCNP ENCOR Knowledge Hub
				</Link>
			</div>
		</main>
	);
}
