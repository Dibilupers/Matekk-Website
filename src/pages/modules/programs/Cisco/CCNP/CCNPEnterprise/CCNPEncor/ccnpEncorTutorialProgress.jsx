import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../../../../../../context/auth-context";
import { markCcnpEncorTutorialCompleted, readCcnpEncorTutorialProgress } from "../../../../../../../utils/ccnpEncorTutorialProgress";
import { CCNP_ENCOR_CURRICULUM } from "./ccnpEncorCurriculum";

export default function CCNPEncorTutorialProgress({ children }) {
	const { pathname } = useLocation();
	const { profile } = useAuth();
	const userId = profile?.userId;
	const lessonEndRef = useRef(null);
	const tutorial = CCNP_ENCOR_CURRICULUM
		.flatMap((module) => module.tutorials)
		.find((item) => item.path === pathname);

	useEffect(() => {
		if (!userId || !tutorial) return undefined;
		if (readCcnpEncorTutorialProgress(userId).has(tutorial.number)) return undefined;

		const lessonEnd = lessonEndRef.current;
		if (!lessonEnd) return undefined;

		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			markCcnpEncorTutorialCompleted(userId, tutorial.path);
			observer.disconnect();
		});
		observer.observe(lessonEnd);
		return () => observer.disconnect();
	}, [tutorial, userId]);

	return (
		<>
			{children}
			<div ref={lessonEndRef} aria-hidden="true" className="h-px" />
		</>
	);
}
