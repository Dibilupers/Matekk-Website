import { CCNP_ENCOR_CURRICULUM } from "./ccnpEncorCurriculum.js";

export const CCNP_ENCOR_MODULE_QUIZ_SIZE = 20;

const MODULE_PATTERNS = [
	{
		number: "1.0",
		pattern: /sd[ -]?wan|architecture|enterprise design|campus|control plane|data plane|design model|cisco dna|fabric|network design|catalyst center|vmanage|vbond|vsmart/gi,
	},
	{
		number: "2.0",
		pattern: /virtual|vrf|gre tunnel|vxlan|lisp|hypervisor|overlay|tunnel|nfv|virtual machine|vtep|vpn/gi,
	},
	{
		number: "3.0",
		pattern: /ospf|bgp|eigrp|routing|switching|vlan|stp|etherchannel|hsrp|nat|dhcp|ipv6|dns|fhrp|route|gateway|arp|ethernet|ppp/gi,
	},
	{
		number: "4.0",
		pattern: /netflow|snmp|telemetry|syslog|monitor|assurance|qos|span|rspan|packet capture|logging|troubleshoot|wireshark|ip sla|performance|latency|jitter|loss|utilization|ntp/gi,
	},
	{
		number: "5.0",
		pattern: /\bacl\b|access list|copp|aaa|tacacs|radius|macsec|ipsec|sgt|security|trustsec|firewall|authentication|authorization|encryption|ise|port security|dot1x/gi,
	},
	{
		number: "6.0",
		pattern: /python|json|\bapi\b|yang|eem|ansible|puppet|chef|docker|script|automation|programmability|rest api|sdk|configuration management|xml|yaml|git|netconf|restconf/gi,
	},
];

function classifyQuestion(question) {
	const topic = String(question.topic ?? "");
	const explicitModule = /(?:^|[^\d])([1-6]\.0)(?:\b|$)/.exec(topic)?.[1];
	if (explicitModule) return explicitModule;

	const topicScores = scoreModules(topic);
	if (topicScores[0][1] > 0 && topicScores[0][1] > topicScores[1][1]) {
		return topicScores[0][0];
	}

	const text = [
		question.prompt,
		question.explanation,
		...(Array.isArray(question.options) ? question.options : []),
	].join(" ");
	const scores = scoreModules(text);
	return scores[0][1] > 0 ? scores[0][0] : null;
}

function scoreModules(text) {
	return MODULE_PATTERNS.map(({ number, pattern }) => [
		number,
		[...String(text).matchAll(pattern)].length,
	]).sort((first, second) => second[1] - first[1]);
}

function getQuizQuestionKey(question) {
	return JSON.stringify([
		String(question.prompt ?? "").trim().replace(/\s+/g, " ").toLowerCase(),
		question.options.map((option) => String(option).trim().replace(/\s+/g, " ").toLowerCase()),
		question.answer,
	]);
}

function questionRank(question, moduleNumber) {
	const input = `${moduleNumber}:${question.bankId ?? question.prompt}`;
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash = Math.imul(hash ^ input.charCodeAt(index), 16777619);
	}
	return hash >>> 0;
}

export function buildCcnpEncorModuleQuizzes(bankQuestions, fallbackQuestions = []) {
	if (!Array.isArray(bankQuestions)) {
		throw new TypeError("The Supabase CCNP ENCOR question bank must be a list.");
	}
	if (!Array.isArray(fallbackQuestions)) {
		throw new TypeError("The bundled CCNP ENCOR fallback bank must be a list.");
	}

	const isGradableQuestion = (question) =>
		(!question.type || question.type === "single") &&
		!question.allQuestionsOnly &&
		!question.missingExhibit &&
		!question.incompleteReason &&
		Array.isArray(question.options) &&
		question.options.length >= 2 &&
		Number.isInteger(question.answer);
	const eligibleQuestions = bankQuestions.filter(isGradableQuestion);
	const eligibleFallbackQuestions = fallbackQuestions.filter(isGradableQuestion);

	return CCNP_ENCOR_CURRICULUM.map((module) => {
		const sortForModule = (questions) => questions
			.filter((question) => classifyQuestion(question) === module.number)
			.sort((first, second) =>
				questionRank(first, module.number) - questionRank(second, module.number) ||
				String(first.bankId ?? first.prompt).localeCompare(String(second.bankId ?? second.prompt)),
			);
		const liveQuestions = sortForModule(eligibleQuestions).slice(0, CCNP_ENCOR_MODULE_QUIZ_SIZE);
		const questions = [...liveQuestions];
		const usedQuestions = new Set(liveQuestions.map(getQuizQuestionKey));

		for (const question of sortForModule(eligibleFallbackQuestions)) {
			if (questions.length === CCNP_ENCOR_MODULE_QUIZ_SIZE) break;
			const key = getQuizQuestionKey(question);
			if (usedQuestions.has(key)) continue;
			usedQuestions.add(key);
			questions.push(question);
		}

		if (questions.length !== CCNP_ENCOR_MODULE_QUIZ_SIZE) {
			throw new Error(
				`The CCNP ENCOR banks have only ${questions.length} gradable questions for module ${module.number} ${module.title}; ${CCNP_ENCOR_MODULE_QUIZ_SIZE} are required.`,
			);
		}

		return { number: module.number, title: module.title, questions };
	});
}
