import { useEffect, useState } from "react";
import { ArrowLeft, ArrowLeftRight, ArrowRight, BookOpen, Check, ChevronDown, ChevronRight, FileQuestion, X } from "lucide-react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import CCNPEnterpriseBadge from "../../../../../../assets/CCNPEnterprise.webp";
import { useAuth } from "../../../../../../context/auth-context";
import { canAccessEncorLatestAdditionPreview } from "../../../../../../utils/encorPreviewAccess";
import { loadCcnpEncorQuestionBank } from "../../../../../../utils/ccnpEncorQuestionBankApi";
import {
	isCurrentProgramModuleQuizAttempt,
	readProgramModuleQuizProgress,
} from "../../../../../../utils/programModuleQuizProgress";
import {
	buildCcnpEncorExamFormatsForVersion,
	CCNP_ENCOR_EXAM_FORMAT_OPTIONS,
} from "./CCNPEncor/encorPart1ExamFormats";
import { loadCcnpEncorModuleQuizzes } from "./CCNPEncor/ccnpEncorModuleQuizzes";
import { CCNP_ENCOR_CURRICULUM } from "./CCNPEncor/ccnpEncorCurriculum";
import { readCcnpEncorTutorialProgress } from "../../../../../../utils/ccnpEncorTutorialProgress";
import ProgramBackgroundParticles from "../../../ProgramBackgroundParticles";
import ProgramModuleQuizPanel from "../../../ProgramModuleQuizPanel";
import ProgramQuizControls from "../../../ProgramQuizControls";
import ScoreRotationCard from "../../../ScoreRotationCard";

const enterpriseTracks = [
	{ code: "350-401 ENCOR", name: "Enterprise Core", type: "Core exam", summary: "Implement and operate enterprise network core technologies." },
	{ code: "300-410 ENARSI", name: "Advanced Routing and Services", type: "Concentration exam", summary: "Configure and troubleshoot advanced routing and enterprise services." },
	{ code: "300-415 ENSDWI", name: "SD-WAN Solutions", type: "Concentration exam", summary: "Design, deploy, and manage Cisco Catalyst SD-WAN." },
];
const enterpriseFocusAreas = ["Enterprise infrastructure", "Advanced routing", "SD-WAN"];
const courseDetailsPath = "/training/cisco/ccnp/enterprise#services";
const ccnpEncorQuizModules = CCNP_ENCOR_CURRICULUM.map((module) => ({
	...module,
	lessons: module.tutorials.map((tutorial) => ({ slug: tutorial.number })),
}));
const specializations = {
	encor: {
		title: "CCNP ENCOR",
		description: "Build core enterprise networking skills across architecture, infrastructure, network assurance, security, and automation.",
		bannerText: "core enterprise networking.",
		whatItIs: "The mandatory core exam for CCNP Enterprise and the qualifying exam for the CCIE Enterprise Infrastructure track.",
		focusAreas: [
			"Dual-stack architecture (IPv4/IPv6)",
			"Virtualization, campus, and data center architecture",
			"Switching: STP, RSTP, and MSTP",
			"Basic OSPF and BGP routing",
			"Network services and security",
			"Automation: Python, JSON, and Ansible",
			"Software-defined networking: LISP, VXLAN, SD-Access, and SD-WAN",
		],
		track: {
			code: "350-401 ENCOR",
			name: "Enterprise Core",
			type: "Core exam",
			summary: "Implement and operate enterprise network core technologies across architecture, infrastructure, assurance, security, and automation.",
		},
		courseDetailsPath: "/training/cisco/ccnp/enterprise?track=ENCOR#services",
	},
	enarsi: {
		title: "CCNP ENARSI",
		description: "Develop advanced routing and services skills for implementing and troubleshooting enterprise networks.",
		bannerText: "advanced routing and enterprise services.",
		whatItIs: "One of several CCNP Enterprise concentration options, focusing heavily on advanced Layer 3 routing and troubleshooting.",
		focusAreas: [
			"Advanced Layer 3 routing and troubleshooting",
			"EIGRP, OSPF, and BGP",
			"Route redistribution",
			"Policy-based routing (PBR)",
			"VPN services: GRE, DMVPN, and IPsec",
			"Infrastructure security and services",
		],
		track: {
			code: "300-410 ENARSI",
			name: "Advanced Routing and Services",
			type: "Concentration exam",
			summary: "Configure and troubleshoot advanced routing, VPNs, infrastructure services, and enterprise connectivity.",
		},
		courseDetailsPath: "/training/cisco/ccnp/enterprise?track=ENARSI#services",
	},
};

function Stat({ value, label, className = "", highlight = false }) {
	return (
		<div className={`program-stat-item flex min-w-0 flex-col items-center gap-1 px-2 py-4 text-center sm:flex-row sm:justify-center sm:gap-3 sm:px-3 sm:py-5 sm:text-left ${highlight ? "ccnp-stat-highlight" : ""} ${className}`}>
			<strong className="text-xl leading-none tracking-tight text-[#071126] sm:text-[2rem]">{value}</strong>
			<span className="text-[11px] leading-tight text-[#6f7d99] sm:max-w-24 sm:text-sm">{label}</span>
		</div>
	);
}

export default function CCNPEnterpriseDashboard({ specialization }) {
	const { isOnline, profile } = useAuth();
	const navigate = useNavigate();
	const [activeTrackIndex, setActiveTrackIndex] = useState(0);
	const [openModuleIndex, setOpenModuleIndex] = useState(null);
	const [isResultsNoticeOpen, setIsResultsNoticeOpen] = useState(true);
	const [isExamPickerOpen, setIsExamPickerOpen] = useState(false);
	const [isSwitchConfirmationOpen, setIsSwitchConfirmationOpen] = useState(false);
	const [hasScrolled, setHasScrolled] = useState(false);
	const [selectedExamFormat, setSelectedExamFormat] = useState(null);
	const [selectedEncorVersion, setSelectedEncorVersion] = useState("v1.2");
	const [liveEncorExamFormats, setLiveEncorExamFormats] = useState(null);
	const [encorBankLoadError, setEncorBankLoadError] = useState(null);
	const [isEncorQuizBankLoaded, setIsEncorQuizBankLoaded] = useState(false);
	const [encorQuizLoadError, setEncorQuizLoadError] = useState(null);
	const isEncorDashboard = specialization === "encor";
	const nextSpecialization = isEncorDashboard ? "enarsi" : "encor";
	const nextSpecializationTitle = isEncorDashboard ? "CCNP ENARSI" : "CCNP ENCOR";
	const nextSpecializationPath = `/modules/programs/ccnp/enterprise/${nextSpecialization}`;
	const encorQuizProgress = isEncorDashboard && profile?.userId
		? readProgramModuleQuizProgress("ccnp-encor", profile.userId)
		: { modules: {} };
	const encorTutorialProgress = isEncorDashboard && profile?.userId
		? readCcnpEncorTutorialProgress(profile.userId)
		: new Set();
	const completedEncorQuizCount = CCNP_ENCOR_CURRICULUM.filter((module) => {
		const attempt = encorQuizProgress.modules[module.number];
		return isCurrentProgramModuleQuizAttempt(attempt, "ccnp-encor", module.number) &&
			["completed", "expired"].includes(attempt.status);
	}).length;
	const examFormats = liveEncorExamFormats ?? {};
	const ungradableEncorQuestionIds = examFormats.all_questions?.ungradableQuestionIds ?? [];
	const latestAdditionFormat = examFormats.latest_addition;
	const canPreviewLatestAddition = isEncorDashboard &&
		Boolean(latestAdditionFormat) &&
		canAccessEncorLatestAdditionPreview(profile);
	const visibleExamFormatOptions = canPreviewLatestAddition
		? [
			...CCNP_ENCOR_EXAM_FORMAT_OPTIONS,
			{
				key: "latest_addition",
				name: latestAdditionFormat.name,
				questionCount: latestAdditionFormat.questionCount,
				durationSeconds: latestAdditionFormat.durationSeconds,
			},
		]
		: CCNP_ENCOR_EXAM_FORMAT_OPTIONS;
	const isEncorExamBankReady = isEncorDashboard && Object.entries(examFormats).some(([key, format]) =>
		Boolean(format?.path) && (key !== "latest_addition" || canPreviewLatestAddition),
	);
	useEffect(() => {
		function updateScrollState() {
			setHasScrolled(window.scrollY > 120);
		}
		updateScrollState();
		window.addEventListener("scroll", updateScrollState, { passive: true });
		return () => window.removeEventListener("scroll", updateScrollState);
	}, []);
	useEffect(() => {
		if (!isEncorDashboard || !isOnline) return undefined;
		let active = true;
		loadCcnpEncorQuestionBank(`CCNP ENCOR ${selectedEncorVersion}`)
			.then(({ questions }) => {
				if (!questions.length) throw new Error(`The Supabase CCNP ENCOR ${selectedEncorVersion} question bank is empty.`);
				const formats = buildCcnpEncorExamFormatsForVersion(questions, selectedEncorVersion);
				if (active) setLiveEncorExamFormats(formats);
			})
			.catch((error) => {
				console.error("Unable to load the live CCNP ENCOR question count for the exam picker.", error);
				if (active) {
					setEncorBankLoadError(error instanceof Error ? error.message : "The Supabase CCNP ENCOR question bank could not be loaded.");
				}
			});
		return () => { active = false; };
	}, [isEncorDashboard, isOnline, selectedEncorVersion]);
	useEffect(() => {
		if (!isEncorDashboard || !isOnline) return undefined;
		let active = true;
		loadCcnpEncorModuleQuizzes()
			.then(() => {
				if (active) setIsEncorQuizBankLoaded(true);
			})
			.catch((error) => {
				console.error("Unable to load the CCNP ENCOR module quizzes from Supabase.", error);
				if (active) {
					setEncorQuizLoadError("ENCOR quizzes could not be loaded. Please try again in a moment.");
				}
			});
		return () => { active = false; };
	}, [isEncorDashboard, isOnline]);
	useEffect(() => {
		if (!isExamPickerOpen && !isSwitchConfirmationOpen) return undefined;
		function closeOnEscape(event) {
			if (event.key === "Escape") {
				setIsExamPickerOpen(false);
				setIsSwitchConfirmationOpen(false);
			}
		}
		window.addEventListener("keydown", closeOnEscape);
		return () => window.removeEventListener("keydown", closeOnEscape);
	}, [isExamPickerOpen, isSwitchConfirmationOpen]);
	const selectedSpecialization = specializations[specialization];
	const tracks = selectedSpecialization ? [selectedSpecialization.track] : enterpriseTracks;
	const focusAreas = selectedSpecialization ? selectedSpecialization.focusAreas : enterpriseFocusAreas;
	const programTitle = selectedSpecialization ? selectedSpecialization.title : "CCNP Enterprise";
	const description = selectedSpecialization
		? selectedSpecialization.description
		: "Build advanced enterprise networking skills across core technologies, routing, and SD-WAN.";
	const bannerText = selectedSpecialization ? selectedSpecialization.bannerText : "enterprise infrastructure.";
	const selectedCourseDetailsPath = selectedSpecialization
		? selectedSpecialization.courseDetailsPath
		: courseDetailsPath;
	const trackCountLabel = `${tracks.length} exam track${tracks.length === 1 ? "" : "s"}`;
	const concentrationCount = tracks.filter((track) => track.type === "Concentration exam").length;
	const modulesButton = specialization === "encor"
		? <Link to="/modules/programs/ccnp/enterprise/knowledge-hub" className="flex h-12 items-center gap-2 rounded-full border border-[#005b6b] px-5 text-sm font-bold text-[#005b6b] transition hover:bg-[#e8f3f4] sm:h-[58px] sm:px-7 sm:text-base">View All Modules <ArrowRight size={18} /></Link>
		: <a href="#course-tracks" className="flex h-12 items-center gap-2 rounded-full border border-[#005b6b] px-5 text-sm font-bold text-[#005b6b] transition hover:bg-[#e8f3f4] sm:h-[58px] sm:px-7 sm:text-base">View Course Module <ArrowRight size={18} /></a>;

	return (
		<main className="program-faceted-page ccnp-program-page ccna-page-enter relative min-h-screen bg-white text-[#071126]">
			{createPortal(
				<>
					<Link to={isOnline ? "/pages/blank" : "/modules/programs"} className={`fixed left-4 ${isOnline ? "top-24" : "top-5"} z-40 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-sm font-bold text-[#005b6b] shadow-md backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:text-[#004653]`}>
						<ArrowLeft size={20} strokeWidth={2.5} /> Back to Courses
					</Link>
					{!hasScrolled && <div className={`fixed ${isOnline ? "top-24" : "top-5"} right-4 left-auto z-40 translate-x-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2`}>
						<div role="group" aria-label="Switch CCNP course" className="flex items-center rounded-full border border-[#9fc8ce] bg-white p-1 shadow-md">
							<button
								type="button"
								aria-pressed={isEncorDashboard}
								onClick={() => {
									if (!isEncorDashboard) setIsSwitchConfirmationOpen(true);
								}}
								className={`rounded-full px-3 py-2 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 sm:px-5 sm:text-sm ${isEncorDashboard ? "bg-[#005b6b] text-white shadow-sm" : "text-[#005b6b] hover:bg-[#e8f3f4]"}`}
							>
								ENCOR
							</button>
							<button
								type="button"
								aria-pressed={!isEncorDashboard}
								onClick={() => {
									if (isEncorDashboard) setIsSwitchConfirmationOpen(true);
								}}
								className={`rounded-full px-3 py-2 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 sm:px-5 sm:text-sm ${!isEncorDashboard ? "bg-[#005b6b] text-white shadow-sm" : "text-[#005b6b] hover:bg-[#e8f3f4]"}`}
							>
								ENARSI
							</button>
						</div>
					</div>}
				</>,
				document.body,
			)}
			<ProgramBackgroundParticles className="mx-auto max-w-[1440px] px-6 pb-16 pt-14 sm:px-10 lg:px-14 lg:pb-20 lg:pt-16">
				<div className="grid min-w-0 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
					<div>
						<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c9dfe2] bg-[#f0f7f7] px-4 py-2 text-sm font-semibold text-[#005b6b]">
							<span className="h-2 w-2 rounded-full bg-[#c6283d]" /> {programTitle} · Certification learning path
						</div>
						<h1 className="max-w-[700px] text-[2rem] font-bold leading-[1.12] tracking-[-1px] sm:text-6xl sm:leading-[1.08] lg:text-[3.25rem] xl:text-[3.7rem]">
							Continue your path to <span className="text-[#005b6b]">{programTitle}<br className="hidden sm:block" />{" "}<span className="text-[#c6283d]">Certification.</span></span>
						</h1>
						<p className="mt-6 max-w-[555px] text-base leading-[1.8] text-[#66738d] sm:text-lg">{description}</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<button
								type="button"
								disabled={!isEncorDashboard || !isEncorExamBankReady}
								aria-label={isEncorDashboard ? "Start CCNP ENCOR Exam" : "Start Exam (coming soon)"}
								onClick={() => {
									if (!isEncorDashboard) return;
									setSelectedExamFormat(null);
									setIsExamPickerOpen(true);
								}}
								className={`flex h-12 items-center gap-2 rounded-full bg-[#005b6b] px-5 text-sm font-bold text-white sm:h-[58px] sm:px-7 sm:text-base ${isEncorDashboard && isEncorExamBankReady ? "transition hover:-translate-y-0.5 hover:bg-[#004653]" : "cursor-not-allowed opacity-45"}`}
							>
								Start Exam <ArrowRight size={18} />
							</button>
							{isEncorDashboard && isEncorQuizBankLoaded ? (
								<ProgramQuizControls
									programKey="ccnp-encor"
									basePath="/modules/programs/ccnp/enterprise/encor"
									modules={ccnpEncorQuizModules}
									modulesPath="/modules/programs/ccnp/enterprise/knowledge-hub"
									showExamControl={false}
									showModulesLink={false}
									compactControls
								/>
							) : (
								<button type="button" disabled aria-label="Start Quiz (unavailable until the Supabase bank loads)" className="flex h-12 cursor-not-allowed items-center gap-2 rounded-full bg-[#005b6b] px-5 text-sm font-bold text-white opacity-45 sm:h-[58px] sm:px-7 sm:text-base">Start Quiz <ArrowRight size={18} /></button>
							)}
							{modulesButton}
							{isEncorDashboard && encorQuizLoadError && (
								<p role="alert" className="basis-full text-sm text-[#b42318]">{encorQuizLoadError}</p>
							)}
							{isEncorDashboard && isOnline && !isEncorExamBankReady && !encorBankLoadError && (
								<p className="basis-full text-sm text-[#71819b]">Loading CCNP ENCOR exams from Supabase…</p>
							)}
							{isEncorDashboard && encorBankLoadError && (
								<p role="alert" className="basis-full text-sm text-[#b42318]">{encorBankLoadError}</p>
							)}
							{isEncorDashboard && ungradableEncorQuestionIds.length > 0 && (
								<p role="status" className="basis-full text-sm text-[#8a5a00]">
									{ungradableEncorQuestionIds.length} question(s) could not be scored and are excluded. Supabase row IDs: {ungradableEncorQuestionIds.slice(0, 8).join(", ")}{ungradableEncorQuestionIds.length > 8 ? ", …" : ""}.
								</p>
							)}
							{isEncorDashboard && !isOnline && !isEncorQuizBankLoaded && (
								<p className="basis-full text-sm text-[#71819b]">Connect to the internet to load CCNP ENCOR quizzes from Supabase.</p>
							)}
							{isEncorDashboard && (
								<Link to="/modules/programs/ccnp/enterprise/practice-lab" className="flex h-12 items-center gap-2 rounded-full border border-[#005b6b] px-5 text-sm font-bold text-[#005b6b] transition hover:bg-[#e8f3f4] sm:h-[58px] sm:px-7 sm:text-base">
									Practice Lab <ArrowRight size={18} />
								</Link>
							)}
							{isEncorDashboard && (
								<Link to="/modules/programs/ccnp/enterprise/encor-lab-challenges" className="flex h-12 items-center gap-2 rounded-full border border-[#005b6b] px-5 text-sm font-bold text-[#005b6b] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e8f3f4] hover:shadow-sm sm:h-[58px] sm:px-7 sm:text-base">
									ENCOR Lab Challenges <ArrowRight size={18} />
								</Link>
							)}
						</div>
						<div className="mt-8 grid w-full max-w-[680px] grid-cols-3 overflow-hidden rounded-2xl border border-[#c9dfe2] bg-white shadow-[0_8px_24px_rgba(0,91,107,0.12)] sm:mt-11">
							<Stat value={isEncorDashboard ? `${completedEncorQuizCount}/${CCNP_ENCOR_CURRICULUM.length}` : "0/0"} label="Quizzes completed" />
							<Stat value={`0/3`} label="Exams completed" className="border-l border-[#c9dfe2]" highlight />
							<Stat value={tracks.length} label="Modules left" className="border-l border-[#c9dfe2]" />
						</div>
					</div>
					<div className="relative mx-auto flex h-[320px] w-full max-w-[440px] items-center justify-center sm:h-[380px] sm:max-w-[470px]">
						<div aria-hidden="true" className="ccna-logo-circle absolute h-[270px] w-[270px] rounded-full bg-[#e4f0f1] sm:h-[356px] sm:w-[356px]" />
						<div aria-hidden="true" className="absolute h-[250px] w-[250px] rounded-full border border-[#c6283d]/20 sm:h-[330px] sm:w-[330px]" />
						<img src={CCNPEnterpriseBadge} alt={`${programTitle} certification badge`} className="relative z-10 h-[210px] w-[210px] object-contain transition-transform duration-300 hover:scale-105 sm:h-[270px] sm:w-[270px]" />
						<ScoreRotationCard quizScore={null} examScore={null} accentClassName="text-[#b42335]" />
						<button type="button" onClick={() => setIsResultsNoticeOpen((open) => !open)} aria-label={isResultsNoticeOpen ? "Close results reminder" : "Open results reminder"} aria-expanded={isResultsNoticeOpen} className="absolute right-[12%] top-[2%] z-30 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#005b6b] shadow-[0_8px_20px_rgba(15,35,75,0.1)] transition hover:text-[#b42335]">
							<FileQuestion size={21} />
						</button>
						{isResultsNoticeOpen && <div className="absolute bottom-0 right-0 z-30 flex w-[210px] flex-col rounded-2xl border border-[#e4eaf5] bg-white p-3 shadow-[0_14px_28px_rgba(15,35,75,0.1)] sm:right-[-2%] sm:w-[275px] sm:p-4">
							<button type="button" onClick={() => setIsResultsNoticeOpen(false)} aria-label="Close results reminder" className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#64708a] hover:bg-[#fff4f3] hover:text-[#b42335]"><X size={16} /></button>
							<strong className="pr-7 text-sm text-[#005b6b]">{programTitle} updates</strong>
							<p className="mt-2 text-sm leading-snug text-[#64708a]">Your quiz and exam results will appear here when they become available.</p>
							<span className="mt-2 text-xs text-[#7c89a1]">{trackCountLabel} · Coming soon</span>
						</div>}
					</div>
				</div>
			</ProgramBackgroundParticles>
			<div className="border-y border-[#c6283d]/10 bg-[#f0f7f7] px-6 py-10 text-center sm:py-12">
				<p className="text-xl font-bold tracking-tight text-[#071126] sm:text-[28px]">
					Build {selectedSpecialization ? "your skills in" : "advanced skills in"} <span className="text-[#005b6b]">{bannerText}</span>
				</p>
			</div>
			<section id="course-tracks" className="scroll-mt-8 bg-[#f5f9f9]">
				<div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[minmax(0,1fr)_353px] lg:px-14 lg:py-14">
					<div>
						<div className="mb-6 flex flex-wrap items-center justify-between gap-2">
							<h2 className="text-xl font-bold sm:text-[21px]">Course modules</h2>
							<span className="text-sm text-[#7c89a1]">
								{isEncorDashboard
									? `${CCNP_ENCOR_CURRICULUM.length} modules · curriculum outline`
									: selectedSpecialization
									? `${trackCountLabel} · ${tracks[0].type}`
									: `${trackCountLabel} · 1 core · ${concentrationCount} concentration`}
							</span>
						</div>
						{isEncorDashboard ? (
							<div className="space-y-3">
								{CCNP_ENCOR_CURRICULUM.map((module, index) => {
									const isOpen = openModuleIndex === index;
									const completedLessons = module.tutorials.filter((tutorial) => encorTutorialProgress.has(tutorial.number)).length;
									const lessonProgress = module.tutorials.length
										? (completedLessons / module.tutorials.length) * 100
										: 0;
									const usesRedProgress = (index + 1) % 2 === 0;
									const moduleStatus = completedLessons === module.tutorials.length
										? "Completed"
										: completedLessons > 0
											? `${completedLessons} of ${module.tutorials.length} read`
											: "Not started";
									return (
											<div key={module.number} className="overflow-hidden rounded-[18px] border border-[#d6e5e7] bg-white transition-[transform,box-shadow,border-color] duration-200 ease-out hover:z-10 hover:scale-[1.01] hover:border-[#b5d4d9] hover:shadow-[0_10px_24px_rgba(0,91,107,0.1)] motion-reduce:transition-none motion-reduce:hover:scale-100">
												<button
													type="button"
													onClick={() => setOpenModuleIndex(isOpen ? null : index)}
													aria-expanded={isOpen}
													aria-controls={`ccnp-encor-module-content-${index}`}
													className="flex min-h-[92px] w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
												>
													<span
														role="progressbar"
														aria-label={`${module.title} lesson progress`}
														aria-valuemin={0}
														aria-valuemax={module.tutorials.length}
														aria-valuenow={completedLessons}
														className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#c9dfe2] bg-[#edf5f6] text-sm font-bold"
													>
														<span aria-hidden="true" className={`absolute inset-x-0 bottom-0 transition-[height] duration-500 ease-out ${usesRedProgress ? "bg-[#c6283d]" : "bg-[#005b6b]"}`} style={{ height: `${lessonProgress}%` }} />
														<span className={`relative z-10 transition-colors duration-300 ${lessonProgress > 50 ? "text-white" : usesRedProgress ? "text-[#c6283d]" : "text-[#005b6b]"}`}>{index + 1}</span>
													</span>
													<span className="min-w-0 flex-1">
														<strong className="block text-base text-[#111a2d] sm:text-[17px]">{module.title}</strong>
														<span className="mt-1 block text-sm text-[#8a96aa]">{module.number} · {module.tutorials.length} {module.tutorials.length === 1 ? "lesson" : "lessons"} · {moduleStatus}</span>
													</span>
													{isOpen ? <ChevronDown className="text-[#005b6b]" size={19} /> : <ChevronRight className="text-[#91a0b9]" size={19} />}
												</button>
												<div id={`ccnp-encor-module-content-${index}`} aria-hidden={!isOpen} inert={!isOpen} className={`course-module-fold${isOpen ? " is-open" : ""}`}>
													<div className="course-module-fold-inner">
														<div className="space-y-4 border-t border-[#e2ecec] px-6 pb-6 pt-5 sm:pl-[91px]">
															<p className="text-sm leading-6 text-[#66738d]">{module.description}</p>
															<div className="space-y-4">
																{module.tutorials.map((tutorial) => {
																	const isComplete = encorTutorialProgress.has(tutorial.number);
																	return (
																		<Link key={tutorial.number} to={tutorial.path} className="group flex items-center gap-3 text-[15px] text-[#66738d] hover:text-[#005b6b]">
																			<span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${isComplete ? "border-[#005b6b] bg-[#005b6b] text-white" : "border-[#dce5f2] bg-white text-transparent group-hover:border-[#8bb8bf]"}`}>
																				{isComplete ? <Check size={13} strokeWidth={3} /> : <ArrowRight size={12} />}
																			</span>
																			<span className="min-w-0 flex-1 transition-colors group-hover:text-[#005b6b]">
																				<span className="mr-2 text-xs font-semibold text-[#8a96aa]">{tutorial.number}</span>
																				{tutorial.title}
																			</span>
																		</Link>
																	);
																})}
															</div>
														</div>
													</div>
												</div>
											</div>
									);
								})}
							</div>
						) : (
							<div className="space-y-3">{tracks.map((track, index) => {
								const isActive = activeTrackIndex === index;
								return <article key={track.code} className={`overflow-hidden rounded-[18px] border bg-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,91,107,0.1)] ${isActive ? "border-[#c6283d]/50 shadow-[0_8px_20px_rgba(198,40,61,0.08)]" : "border-[#d6e5e7]"}`}>
									<button type="button" onClick={() => setActiveTrackIndex(index)} aria-expanded={isActive} className="flex min-h-[92px] w-full items-center gap-4 px-5 py-4 text-left sm:px-6">
										<span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border text-sm font-bold ${isActive ? "border-[#005b6b] bg-[#005b6b] text-white" : "border-[#c9dfe2] bg-[#edf5f6] text-[#005b6b]"}`}>{index + 1}</span>
										<span className="min-w-0 flex-1"><strong className="block text-base text-[#111a2d] sm:text-[17px]">{track.name}</strong><span className="mt-1 block text-sm text-[#8a96aa]">{track.code} · {track.type}</span></span>
										{isActive ? <Check className="shrink-0 text-[#c6283d]" size={19} /> : <ChevronRight className="shrink-0 text-[#91a0b9]" size={19} />}
									</button>
									{isActive && <div className="border-t border-[#e2ecec] px-6 pb-5 pt-4 sm:pl-[91px]"><p className="text-sm leading-6 text-[#66738d]">{selectedSpecialization ? <><strong className="text-[#111a2d]">What it is: </strong>{selectedSpecialization.whatItIs}</> : track.summary}</p><Link to={selectedCourseDetailsPath} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#005b6b] hover:text-[#b42335]"><BookOpen size={16} /> Explore course content <ArrowRight size={15} /></Link></div>}
								</article>;
							})}</div>
						)}
					</div>
					<aside className="space-y-5">
						<ProgramModuleQuizPanel
							programKey={isEncorDashboard ? "ccnp-encor" : "ccnp-enarsi"}
							basePath={`/modules/programs/ccnp/enterprise/${specialization}`}
							modules={isEncorDashboard ? ccnpEncorQuizModules : []}
							examFormats={isEncorDashboard ? examFormats : {}}
							quizBankAvailable={isEncorDashboard && isEncorQuizBankLoaded}
							quizUnavailableMessage={encorQuizLoadError
								? "ENCOR quiz questions are currently unavailable."
								: isEncorDashboard && isOnline
									? "Loading CCNP ENCOR quizzes from Supabase…"
									: isEncorDashboard
										? "Connect to the internet to load CCNP ENCOR quizzes."
										: "CCNP ENARSI practice quizzes are coming soon."}
							examUnavailableMessage={encorBankLoadError
								? "ENCOR exams are currently unavailable."
								: isEncorDashboard && isOnline
									? "Loading CCNP ENCOR exam formats from Supabase…"
									: isEncorDashboard
										? "Connect to the internet to load CCNP ENCOR exams."
										: "CCNP ENARSI exam formats are coming soon."}
						/>
						<div className="rounded-[18px] border border-[#d6e5e7] bg-white p-6">
							<div className="mb-4 flex items-center gap-3"><BookOpen className="text-[#005b6b]" size={21} /><h2 className="text-xl font-bold">Learning focus</h2></div>
							<ul className="space-y-3">{focusAreas.map((area) => <li key={area} className="flex items-center gap-3 text-sm font-medium text-[#334454]"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f3f4] text-[#005b6b]"><Check size={17} /></span>{area}</li>)}</ul>
							<p className="mt-5 border-t border-[#e2ecec] pt-4 text-xs text-[#7c89a1]">{trackCountLabel} · Self-paced course details</p>
							<Link to={selectedCourseDetailsPath} className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-[#005b6b] px-5 text-sm font-bold text-white shadow-[0_10px_20px_rgba(0,91,107,0.16)] transition hover:-translate-y-0.5 hover:bg-[#004653]">View Course Details <ArrowRight size={17} /></Link>
						</div>
						<div className="overflow-hidden rounded-[18px] border border-[#d6e5e7] bg-white p-3"><img src={CCNPEnterpriseBadge} alt="" aria-hidden="true" className="mx-auto h-44 w-full object-contain" /><p className="pb-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#7c89a1]">Cisco certification path</p></div>
					</aside>
				</div>
			</section>
			{isEncorDashboard && isExamPickerOpen && createPortal(
				<div
					className="fixed inset-0 z-[100] flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#071126]/55 p-2 backdrop-blur-sm sm:p-4"
					onMouseDown={(event) => {
						if (event.target === event.currentTarget) setIsExamPickerOpen(false);
					}}
				>
					<section
						role="dialog"
						aria-modal="true"
						aria-labelledby="ccnp-encor-exam-picker-title"
						className="my-auto max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-3xl overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:w-full sm:p-8"
					>
						<header className="flex items-start justify-between gap-4">
							<div>
								<p className="text-sm font-semibold text-[#005b6b]">CCNP ENCOR practice</p>
								<h2 id="ccnp-encor-exam-picker-title" className="mt-1 text-xl font-bold text-[#071126] sm:text-2xl">Choose an exam format</h2>
							</div>
							<button
								type="button"
								onClick={() => setIsExamPickerOpen(false)}
								aria-label="Close exam selection"
								className="rounded-full p-2 text-[#71819b] transition hover:bg-[#f0f7f7] hover:text-[#005b6b]"
							>
								<X size={20} />
							</button>
						</header>
						<p className="mt-3 text-sm leading-6 text-[#71819b]">
							{liveEncorExamFormats
								? "The first three formats randomly select gradable questions. All Questions Exam includes every gradable question available for the selected version in random order, with no time limit."
								: !isOnline
									? "Connect to the internet to load the CCNP ENCOR questions from Supabase."
									: encorBankLoadError ?? "Loading questions from the Supabase CCNP ENCOR bank…"}
						</p>
						<div className="mt-5 flex gap-2" role="group" aria-label="Choose CCNP ENCOR exam version">
							{["v1.1", "v1.2"].map((version) => (
								<button
									key={version}
									type="button"
									aria-pressed={selectedEncorVersion === version}
									onClick={() => {
										setSelectedEncorVersion(version);
										setSelectedExamFormat(null);
										setLiveEncorExamFormats(null);
										setEncorBankLoadError(null);
									}}
									className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
										selectedEncorVersion === version
											? "border-[#005b6b] bg-[#005b6b] text-white"
											: "border-[#d6e5e7] bg-white text-[#263654] hover:border-[#a9cdd2]"
									}`}
								>
									{version}
								</button>
							))}
						</div>
						<div className="mt-6 grid gap-3 sm:grid-cols-2">
							{visibleExamFormatOptions.map((option) => {
								const format = examFormats[option.key];
								const isAvailable = Boolean(format);
								const isSelected = selectedExamFormat === option.key;
								const questionCount = format?.questionCount ?? option.questionCount;
								const durationSeconds = format?.durationSeconds ?? option.durationSeconds;
								const duration = durationSeconds === null
									? "No time limit"
									: `${Math.round(durationSeconds / 60)} minutes`;
								return (
									<button
										key={option.key}
										type="button"
										disabled={!isAvailable}
										aria-pressed={isSelected}
										onClick={() => setSelectedExamFormat(option.key)}
										className={`min-w-0 rounded-2xl border p-4 text-left transition-colors sm:p-5 ${
											isSelected
												? "border-[#005b6b] bg-[#eaf3f4] text-[#005b6b]"
												: isAvailable
													? "border-[#d6e5e7] text-[#263654] hover:border-[#a9cdd2]"
													: "cursor-not-allowed border-[#e2e8f0] bg-[#f7f9fc] text-[#98a2b3]"
										}`}
									>
										<span className="block text-lg font-bold">{option.name}</span>
										<span className="mt-3 block text-3xl font-extrabold">{option.key === "all_questions" ? "All" : questionCount}</span>
										<span className="block text-sm font-medium text-[#71819b]">
											{isAvailable ? "unique questions" : "unique questions required"}
										</span>
										<span className="mt-4 block text-sm font-semibold">{duration}</span>
										{!isAvailable && (
											<span className="mt-2 block text-xs font-semibold text-[#98a2b3]">
												{liveEncorExamFormats
													? `Not enough valid questions in the Supabase bank`
													: "Unavailable until the Supabase bank loads"}
											</span>
										)}
										{format?.isReviewPreview && (
											<span className="mt-2 block text-xs font-bold text-[#8a5a00]">
												Private owner preview · score not saved
											</span>
										)}
									</button>
								);
							})}
						</div>
						<div className="mt-5 flex justify-end rounded-xl bg-[#f5f9f9] p-4">
							<button
								type="button"
								disabled={!selectedExamFormat || !examFormats[selectedExamFormat]}
								onClick={() => {
									const exam = examFormats[selectedExamFormat];
									setIsExamPickerOpen(false);
									navigate(`${exam.path}?version=${selectedEncorVersion}`);
								}}
								className="rounded-full bg-[#005b6b] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#004653] disabled:cursor-not-allowed disabled:opacity-50"
							>
								{selectedExamFormat && examFormats[selectedExamFormat]
									? `Start ${examFormats[selectedExamFormat].name}`
									: "Choose a format"}
							</button>
						</div>
					</section>
				</div>,
				document.body,
			)}
			{isSwitchConfirmationOpen && createPortal(
				<div
					className="fixed inset-0 z-[110] flex items-center justify-center bg-[#071126]/55 p-4 backdrop-blur-sm"
					onMouseDown={(event) => {
						if (event.target === event.currentTarget) setIsSwitchConfirmationOpen(false);
					}}
				>
					<section
						role="dialog"
						aria-modal="true"
						aria-labelledby="ccnp-switch-confirmation-title"
						className="w-full max-w-md rounded-3xl border border-[#d6e5e7] bg-white p-6 shadow-2xl sm:p-8"
					>
						<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f3f4] text-[#005b6b]">
							<ArrowLeftRight size={23} />
						</div>
						<h2 id="ccnp-switch-confirmation-title" className="mt-5 text-2xl font-bold text-[#071126]">Switch course?</h2>
						<p className="mt-3 text-sm leading-6 text-[#66738d]">
							Are you sure you want to switch to <strong className="text-[#005b6b]">{nextSpecializationTitle}</strong>?
							You can switch back any time.
						</p>
						<div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
							<button
								type="button"
								onClick={() => setIsSwitchConfirmationOpen(false)}
								className="rounded-full border border-[#c9dfe2] px-5 py-3 text-sm font-bold text-[#526584] transition hover:border-[#9fc8ce] hover:bg-[#f5f9f9]"
							>
								Stay on this course
							</button>
							<button
								type="button"
								onClick={() => {
									setIsSwitchConfirmationOpen(false);
									navigate(nextSpecializationPath);
									window.scrollTo({ top: 0, behavior: "smooth" });
								}}
								className="rounded-full bg-[#005b6b] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#004653] hover:shadow-md"
							>
								Switch to {nextSpecialization === "enarsi" ? "ENARSI" : "ENCOR"}
							</button>
						</div>
					</section>
				</div>,
				document.body,
			)}
		</main>
	);
}
