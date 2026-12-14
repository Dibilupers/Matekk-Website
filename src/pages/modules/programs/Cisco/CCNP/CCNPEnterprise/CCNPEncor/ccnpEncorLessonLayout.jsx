import { useLocation } from "react-router-dom";
import { CCNP_ENCOR_CURRICULUM } from "./ccnpEncorCurriculum";
import CCNPEncorTutorialProgress from "./ccnpEncorTutorialProgress";
import CCNPEncorTutorialSidebar from "./ccnpEncorTutorialSidebar";

export default function CCNPEncorLessonLayout({ children }) {
	const { pathname } = useLocation();
	const activeTutorial = CCNP_ENCOR_CURRICULUM
		.flatMap((section) => section.tutorials)
		.find((tutorial) => tutorial.path === pathname);

	return (
		<div className="min-h-screen bg-white">
			<div className="mx-auto grid max-w-[1600px] gap-6 px-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
				<div className="min-w-0"><CCNPEncorTutorialProgress>{children}</CCNPEncorTutorialProgress></div>
				<CCNPEncorTutorialSidebar key={activeTutorial?.number} activeNumber={activeTutorial?.number} />
			</div>
		</div>
	);
}
