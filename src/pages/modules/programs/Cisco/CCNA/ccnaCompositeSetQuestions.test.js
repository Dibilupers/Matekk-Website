import assert from "node:assert/strict";
import test from "node:test";
import {
	applyNativeExhibit,
	CCNA_RECREATED_TEXT_EXHIBITS,
} from "./ccnaCompositeSetQuestions.js";
import {
	CCNA_RECREATED_CANDIDATE_EXHIBITS,
	CCNA_TOPOLOGY_EXHIBIT_RECREATIONS,
} from "./ccnaRecreatedCandidateExhibits.js";
import { CCNA_LEGACY_QUESTIONS } from "./ccnaLegacyQuestions.js";
import { matchMode } from "../../../../../utils/ccnaExamGrading.js";

test("applies the Question 299 IP-address drag-and-drop override", () => {
	const question = applyNativeExhibit({
		bankId: 299,
		prompt: "Refer to the exhibit. Match the interface to its IP address.",
	});

	assert.equal(question.type, "drag_drop");
	assert.deepEqual(question.items, ["DC-1 Gi1/0", "DC-1 Gi1/1", "DC-1 Gi1/2", "HQ-1 Gi1/3"]);
	assert.deepEqual(question.answer, [2, 5, 4, 6]);
	assert.equal(question.choices.length, 7);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.prompt, "Match the interface to its IP address.");
});

test("uses the JSON exhibit replacement for the online bank ID", () => {
	const question = applyNativeExhibit({
		bankId: 682,
		prompt: "Refer to the exhibit.\n\nHow many objects are present in the given JSON-encoded data?",
		imageUrl: "https://stale.example.com/missing-json-exhibit.png",
	});

	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.nativeExhibitText, true);
	assert.match(question.exhibit, /"aaaUser"/);
	assert.match(question.exhibit, /"aaaUserRole"/);
});

test("keeps repeated-answer matches in numbered mode instead of drag-and-drop", () => {
	const candidates = CCNA_LEGACY_QUESTIONS.filter((question) =>
		question.type === "match" &&
		Array.isArray(question.answer) &&
		(question.choices.length < question.items.length ||
			new Set(question.answer).size < question.answer.length) &&
		![268, 282].includes(question.legacyIndex),
	);

	assert.equal(candidates.length, 75);
	for (const sourceQuestion of candidates) {
		assert.equal(sourceQuestion.type, "match", `legacy question ${sourceQuestion.legacyIndex}`);
		assert.equal(matchMode(sourceQuestion), "group", `legacy question ${sourceQuestion.legacyIndex}`);
	}
});

test("preserves the original matching type for questions with unused options or values", () => {
	const unusedOptionsPrompt = /\bnot all (?:the )?(?:options|values|commands|answers) are used\b/i;
	const candidates = CCNA_LEGACY_QUESTIONS.filter((question) =>
		question.type === "match" && unusedOptionsPrompt.test(question.prompt),
	);

	assert.equal(candidates.length, 13);
	for (const sourceQuestion of candidates) {
		const question = applyNativeExhibit(sourceQuestion);
		assert.equal(question.type, "match", `legacy question ${sourceQuestion.legacyIndex}`);
		assert.equal(question.answer.length, question.items.length, `legacy question ${sourceQuestion.legacyIndex} must map every item`);
		assert.equal(new Set(question.answer).size, question.choices.length, `legacy question ${sourceQuestion.legacyIndex} must use every category`);
		assert.match(question.prompt, unusedOptionsPrompt, `legacy question ${sourceQuestion.legacyIndex} must preserve its source wording`);
		assert.deepEqual(question.items, sourceQuestion.items);
		assert.deepEqual(question.choices, sourceQuestion.choices);
		assert.deepEqual(question.answer, sourceQuestion.answer);
		assert.equal(question.dragDropMode, undefined, `legacy question ${sourceQuestion.legacyIndex}`);
		assert.equal(matchMode(question), matchMode(sourceQuestion), `legacy question ${sourceQuestion.legacyIndex}`);
	}

	const withoutLegacyIdentity = { ...candidates[0] };
	delete withoutLegacyIdentity.legacyIndex;
	assert.equal(applyNativeExhibit(withoutLegacyIdentity).type, "match");
});

test("uses source-matching WLC security values for Question 1012", () => {
	const question = applyNativeExhibit({ bankId: 1012 });

	assert.equal(question.exhibitDiagram, "wlc-security-tab-legacy");
});

test("uses the source-faithful three-router exhibit for Question 177", () => {
	const question = applyNativeExhibit({ bankId: 177 });

	assert.equal(question.exhibitDiagram, "routers-abc-floating-route-source");
	assert.equal(question.hideExhibitImage, true);
});

test("uses the source-faithful four-router OSPF exhibit for Question 1167", () => {
	const question = applyNativeExhibit({ bankId: 1167 });

	assert.equal(question.exhibitDiagram, "ospf-four-router-broadcast");
	assert.equal(question.hideExhibitImage, true);
});

test("adds the three VLAN subnet labels to Question 1194's topology", () => {
	const question = applyNativeExhibit({ bankId: 1194 });

	assert.equal(question.exhibitDiagram, "vlan-switch-web-server");
	assert.equal(question.hideExhibitImage, true);
});

test("recreates Question 1197's R1-to-PC-1 exhibit with its source configuration", () => {
	const question = applyNativeExhibit({ bankId: 1197 });

	assert.equal(question.exhibitDiagram, "r1-ssh-acl-pc1");
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitQuality, "source-backed");
});

test("recreates Question 1199's database and client topology", () => {
	const question = applyNativeExhibit({ bankId: 1199 });

	assert.equal(question.exhibitDiagram, "r1-r2-database-security");
	assert.equal(question.hideExhibitImage, true);
});

test("redraws legacy question 405 without reusing the database question 405 exhibit", () => {
	const legacyQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 405);
	const question = applyNativeExhibit(legacyQuestion);

	assert.equal(question.exhibitDiagram, "router-internet-two-lans-four-pcs");
	assert.equal(question.hideExhibitImage, true);
	assert.equal(applyNativeExhibit({ bankId: 405 }).exhibitDiagram, "nat-router-lans-internet");
});

test("reconstructs the missing mixed-protocol exhibit without retaining its mismatched after image", () => {
	for (const question of [
		applyNativeExhibit({ legacyIndex: 415, afterExhibit: { imageUrl: "stale-image.png" } }),
		applyNativeExhibit({ bankId: 99, afterExhibit: { imageUrl: "stale-image.png" } }),
	]) {
		assert.equal(question.exhibitDiagram, "r4-mixed-routing");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.exhibitQuality, "illustrative");
	}
});

test("redraws legacy index 421 from its source exhibit instead of the mismatched after image", () => {
	for (const question of [
		applyNativeExhibit({ legacyIndex: 421, afterExhibit: { imageUrl: "stale-image.png" } }),
		applyNativeExhibit({ bankId: 105, afterExhibit: { imageUrl: "stale-image.png" } }),
	]) {
		assert.equal(question.exhibitDiagram, "ipv6-three-router-policy");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.exhibitQuality, "source-backed");
	}
});

test("uses the corrected LACP terminal for legacy index 460 instead of its conflicting PAgP image", () => {
	for (const question of [
		applyNativeExhibit({ legacyIndex: 460, afterExhibit: { imageUrl: "stale-image.png" } }),
		applyNativeExhibit({ bankId: 143, afterExhibit: { imageUrl: "stale-image.png" } }),
	]) {
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.exhibitQuality, "partial");
		assert.match(question.exhibit, /Protocol\s+Ports\n1\s+Po1\(SD\)\s+LACP/);
		assert.match(question.exhibit, /channel-group 1 mode passive/);
	}
});

test("reconstructs legacy index 474 from the question-matched site topology", () => {
	for (const question of [
		applyNativeExhibit({ legacyIndex: 474, afterExhibit: { imageUrl: "stale-image.png" } }),
		applyNativeExhibit({ bankId: 157, afterExhibit: { imageUrl: "stale-image.png" } }),
	]) {
		assert.equal(question.exhibitDiagram, "two-site-r1-r2-wan");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.exhibitQuality, "illustrative");
	}
});

test("redraws legacy index 478 as overlapping wireless zones with the original channel legend", () => {
	for (const question of [
		applyNativeExhibit({ legacyIndex: 478 }),
		applyNativeExhibit({ bankId: 161 }),
	]) {
		assert.equal(question.exhibitDiagram, "wireless-zone-overlap");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.exhibitQuality, "partial");
	}
});

test("hides legacy index 486's image because its options already contain the complete configurations", () => {
	const question = applyNativeExhibit({ legacyIndex: 486 });

	assert.equal(question.hideExhibitImage, true);
});

test("reuses the source-backed access-list topology and terminal for legacy index 489", () => {
	for (const question of [
		applyNativeExhibit({ legacyIndex: 489, afterExhibit: { imageUrl: "stale-image.png" } }),
		applyNativeExhibit({ bankId: 172, afterExhibit: { imageUrl: "stale-image.png" } }),
	]) {
		assert.equal(question.exhibitDiagram, "rtr1-access-list-lan");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.exhibitQuality, "source-backed");
		assert.match(question.exhibit, /access-list 10 deny host 10\.150\.1\.1/);
	}
});

test("keeps Question 130's DR/BDR answer aligned with its exhibit priorities", () => {
	const question = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 130);

	assert.equal(question.options[question.answer], "Router R2 will become the DR and router R4 will become the BDR.");
	assert.match(question.explanation, /Priority 0.*ineligible/i);
});

test("recreates Question 1157's interface summary and hides its mismatched image", () => {
	const question = applyNativeExhibit({ bankId: 1157 });

	assert.equal(question.exhibit, CCNA_RECREATED_TEXT_EXHIBITS.routerInterfaceBrief);
	assert.equal(question.hideExhibitImage, true);
	assert.match(question.exhibit, /192\.168\.0\.1/);
	assert.match(question.exhibit, /10\.10\.10\.20/);
	assert.match(question.exhibit, /172\.16\.15\.10/);
	assert.doesNotMatch(question.exhibit, /10\.0\.8\.29|10\.7\.3\.28/);
});

test("uses the voice-and-data VLAN topology for Question 268", () => {
	assert.equal(applyNativeExhibit({ bankId: 268 }).exhibitDiagram, "voice-vlan-two-switch");
});

test("applies source-backed redraws for legacy indexes 50 and 59 in the shared bank path", () => {
	for (const [legacyIndex, expectedDiagram] of [
		[50, "router-on-a-stick-vlan20"],
		[59, "vtp-transparent-frame-flow"],
	]) {
		const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === legacyIndex);
		const question = applyNativeExhibit(sourceQuestion);

		assert.equal(question.exhibitDiagram, expectedDiagram);
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.exhibitQuality, "source-backed");
		assert.doesNotMatch(question.prompt, /^\s*Refer to (?:the )?exhibit\./i);
		assert.ok(question.exhibit);
		assert.equal(question.type, sourceQuestion.type);
		assert.deepEqual(question.options, sourceQuestion.options);
		assert.equal(question.answer, sourceQuestion.answer);
	}
});

test("redraws Question 382's voice and data VLAN exhibit", () => {
	const question = applyNativeExhibit({ bankId: 382 });

	assert.equal(question.exhibitDiagram, "voice-data-vlan300-400");
	assert.equal(question.hideExhibitImage, true);
});

test("redraws Question 39's switch configurations as a two-column exhibit", () => {
	const question = applyNativeExhibit({ bankId: 39 });

	assert.equal(question.exhibitDiagram, "switch-config-two-column-39");
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibit, undefined);
});

test("crops the whitespace below the legacy SSH exhibit", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === 545);
	const question = applyNativeExhibit(sourceQuestion);

	assert.equal(question.exhibitImageCropTop, true);
});

test("rebuilds Question 246 as a complete route topology and hides the source image", () => {
	const question = applyNativeExhibit({ bankId: 246 });

	assert.equal(question.exhibitDiagram, "r14-r86-static-route-172");
	assert.equal(question.hideExhibitImage, true);
});

test("uses the mapped native exhibit instead of its old live-exam image", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === 72);
	const question = applyNativeExhibit({
		...sourceQuestion,
		bankId: 1109,
		imageUrl: "questions/ccna-after-exhibit-72.png",
	});

	assert.equal(question.hideExhibitImage, true);
	assert.match(question.exhibit, /Po10\(SU\)/);
	assert.equal(question.exhibitImage, undefined);
});

test("uses the native candidate exhibit when an image-only legacy mapping is suppressed", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === 1114);
	assert.ok(sourceQuestion);

	const question = applyNativeExhibit({
		...sourceQuestion,
		bankId: 798,
	});

	assert.equal(question.prompt, sourceQuestion.prompt);
	assert.match(question.exhibit, /Preferred DNS server:\s+192\.168\.1\.254/);
	assert.match(question.exhibit, /Alternate DNS server:\s+196\.1\.38\.254/);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.exhibitQuality, "partial");
});

test("reconstructs the source-backed subnet exhibit for bank question 557", () => {
	const question = applyNativeExhibit({
		bankId: 557,
		prompt: "Refer to the exhibit. Each router must be configured with the last usable IP address in the subnet. Which configuration fulfills this requirement?",
	});

	assert.equal(question.legacyIndex, 875);
	assert.match(question.exhibit, /R7 FastEthernet1\/0[\s\S]*10\.88\.31\.64\/26[\s\S]*10\.88\.31\.127/);
	assert.match(question.exhibit, /R8 FastEthernet0\/0[\s\S]*10\.19\.63\.80\/28[\s\S]*10\.19\.63\.95/);
	assert.match(question.exhibit, /R9 FastEthernet1\/1[\s\S]*10\.23\.98\.128\/27[\s\S]*10\.23\.98\.159/);
	assert.doesNotMatch(question.exhibit, /last usable address/i);
	assert.equal(question.prompt.startsWith("Refer to the exhibit."), true);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.exhibitQuality, "source-backed");
});

test("rebuilds the R14-to-PC10 host-route exhibit for the database and legacy question", () => {
	const prompt = "Refer to the exhibit. Router R14 is in the process of being configured. Which configuration must be used to establish a host route to PC 10?";
	for (const question of [
		applyNativeExhibit({ prompt, bankId: 834, afterExhibit: { imageUrl: "unrelated.png" } }),
		applyNativeExhibit({ prompt, legacyIndex: 834, afterExhibit: { imageUrl: "unrelated.png" } }),
	]) {
		assert.equal(question.exhibitDiagram, "r14-r86-pc10-host-route");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.exhibitQuality, "source-backed");
	}
});

test("rebuilds the R86 route to R14's 172.16.34.0/29 network", () => {
	const question = applyNativeExhibit({
		prompt: "Refer to the exhibit. A static route must be configured on R86 to forward traffic for the 172.16.34.0/29 network, which resides on R14.",
	});

	assert.equal(question.exhibitDiagram, "r86-static-route-to-r14-17216-34");
	assert.equal(question.hideExhibitImage, true);
});

test("uses the IPv6 WAN exhibit for both its live-bank ID and legacy prompt", () => {
	const byBankId = applyNativeExhibit({ bankId: 159 });
	const byPrompt = applyNativeExhibit({
		prompt: "Refer to the exhibit. Which IPv6 configuration is required for R17 to successfully ping the WAN interface on R18?",
	});

	assert.equal(byBankId.exhibitDiagram, "candidate-ipv6-wan-159");
	assert.equal(byBankId.hideExhibitImage, true);
	assert.equal(byPrompt.exhibitDiagram, "candidate-ipv6-wan-159");
	assert.equal(byPrompt.hideExhibitImage, true);
});

test("reconstructs live question 570's OSPF destination groups from its saved answer key", () => {
	const items = ["10.10.10.16", "10.10.13.129", "10.10.100.128", "10.10.13.1", "10.10.13.150"];
	const choices = ["Internet", "Router1"];
	const answer = [0, 0, 0, 1, 1];
	const question = applyNativeExhibit({
		bankId: 570,
		legacyIndex: 888,
		afterExhibit: { imageUrl: "questions/ccna-after-exhibit-570.png" },
		items,
		choices,
		answer,
	});

	assert.equal(question.exhibitDiagram, "ospf-destination-segments-888");
	assert.equal(question.exhibitQuality, "illustrative");
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.hideAfterExhibit, true);
	assert.equal(question.afterExhibit, undefined);
	assert.deepEqual(question.items, items);
	assert.deepEqual(question.choices, choices);
	assert.deepEqual(question.answer, answer);
});

test("selects answer-enriched candidate topologies for matching live question IDs", () => {
	const expectedDiagrams = new Map([
		[24, "candidate-vlan-roles-24"],
		[66, "candidate-voice-data-66"],
		[82, "candidate-cdp-target-82"],
		[198, "candidate-etherchannel-198"],
		[703, "candidate-pc2-file-server-policy-703"],
	]);

	for (const [bankId, exhibitDiagram] of expectedDiagrams) {
		const question = applyNativeExhibit({ bankId });
		assert.equal(question.exhibitDiagram, exhibitDiagram);
		assert.equal(question.hideExhibitImage, true);
	}

	assert.equal(applyNativeExhibit({ bankId: 24 }).exhibitQuality, "source-backed");
	const legacyQuestion = applyNativeExhibit({
		prompt: "Refer to the exhibit. An administrator must configure interfaces Gi1/1 and Gi1/3 on switch SW11.",
	});
	assert.equal(legacyQuestion.exhibitDiagram, "candidate-vlan-roles-24");
	assert.equal(legacyQuestion.hideExhibitImage, true);
});

test("replaces topology after-images with native diagrams in legacy and live questions", () => {
	const preservedAfterExhibitIndexes = new Set([44, 51, 62, 84, 339, 508, 509, 566, 586, 588, 645]);
	for (const { legacyIndex, diagram } of CCNA_TOPOLOGY_EXHIBIT_RECREATIONS) {
		const preserveAfterExhibit = preservedAfterExhibitIndexes.has(legacyIndex);
		const afterExhibit = { imageUrl: "raster-topology.png" };
		const question = applyNativeExhibit({
			legacyIndex,
			afterExhibit,
		});

		assert.equal(question.exhibitDiagram, diagram);
		assert.equal(question.hideExhibitImage, true);
		assert.equal(Boolean(question.hideAfterExhibit), !preserveAfterExhibit);
		assert.equal(question.afterExhibit, preserveAfterExhibit ? afterExhibit : undefined);
	}

	const liveQuestion = applyNativeExhibit({
		bankId: 99,
		afterExhibit: { title: "R4 mixed-protocol routing topology", imageUrl: "raster-topology.png" },
	});
	assert.equal(liveQuestion.exhibitDiagram, "r4-mixed-routing");
	assert.equal(liveQuestion.hideExhibitImage, true);
	assert.equal(liveQuestion.hideAfterExhibit, true);
	assert.equal(liveQuestion.afterExhibit, undefined);

	const routerOnAStickQuestion = applyNativeExhibit({
		bankId: 909,
		prompt: "Refer to the exhibit. Configurations for the switch and PCs are complete. Which configuration must be applied so that VLANs 2 and 3 communicate back and forth?",
		afterExhibit: { title: "Router-on-a-stick VLAN 2 and VLAN 3", imageUrl: "raster-topology.png" },
	});
	assert.equal(routerOnAStickQuestion.exhibitDiagram, "router-on-a-stick-vlan2-vlan3");
	assert.equal(routerOnAStickQuestion.hideExhibitImage, true);
	assert.equal(routerOnAStickQuestion.hideAfterExhibit, true);
	assert.equal(routerOnAStickQuestion.afterExhibit, undefined);
});

test("resolves legacy question 852's EIGRP exhibit when its live ID differs", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === 852);
	const liveQuestion = applyNativeExhibit({
		bankId: 999997,
		prompt: sourceQuestion.prompt,
		options: sourceQuestion.options,
		answer: sourceQuestion.answer,
	});

	assert.equal(liveQuestion.legacyIndex, 852);
	assert.equal(liveQuestion.exhibitDiagram, "eigrp-three-router-pc-server");
	assert.equal(liveQuestion.hideExhibitImage, true);
	assert.equal(liveQuestion.prompt, "What is the next-hop IP address for R2 so that PC2 reaches the application server via EIGRP?");
	assert.deepEqual(liveQuestion.options, sourceQuestion.options);
	assert.equal(liveQuestion.answer, sourceQuestion.answer);
});

test("removes text exhibits duplicated in mapped question prompts", () => {
	const cases = [
		[402, 720, "In which structure does the word “warning” directly reside?"],
		[633, 949, "Which format matches the Modified EUI-64 IPv6 interface address for the network 2001:db8::/64?"],
		[810, 1126, "What is missing from this output for it to be executed?"],
		[1254, 215, "Which port security violation mode is configured on interface Fa0/1?"],
		[1330, 291, "If the network environment is operating normally, which type of device must be connected to interface FastEthernet 0/1?"],
	];

	for (const [bankId, legacyIndex, expectedPrompt] of cases) {
		const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === legacyIndex);
		const mappedExhibit = CCNA_RECREATED_CANDIDATE_EXHIBITS.get(bankId);
		const question = applyNativeExhibit({
			...sourceQuestion,
			bankId,
			exhibit: mappedExhibit.exhibit,
		});

		assert.equal(question.prompt, expectedPrompt, `bank question ${bankId} should show only its question prompt`);
		assert.equal(question.exhibit, mappedExhibit.exhibit);
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.type, sourceQuestion.type);
		assert.deepEqual(question.options, sourceQuestion.options);
		assert.deepEqual(question.answer, sourceQuestion.answer);
	}
});

test("uses the VLAN 100/200 PAT exhibit for the matching question prompt", () => {
	const question = applyNativeExhibit({
		prompt: "Refer to exhibit. Which configuration must be applied to the router that configures PAT to translate all addresses in VLAN 200 while allowing devices on VLAN 100 to use their own IP addresses?",
	});

	assert.equal(question.exhibitDiagram, "pat-vlan-subnetting-100-200");
	assert.equal(question.hideExhibitImage, true);
});

test("uses the Subnet A/B outbound ACL exhibit for the matching question prompt", () => {
	const question = applyNativeExhibit({
		prompt: "Refer to the exhibit. Option A: permit 10.100.100.0 0.0.0.255; deny 192.168.0.0 0.0.255.255. An access list is required to permit traffic from any host on interface G0/0 and deny traffic from interface Gi0/1. Which access list must be applied?",
	});

	assert.equal(question.exhibitDiagram, "standard-acl-subnet-a-b-gi02");
	assert.equal(question.hideExhibitImage, true);
});

test("uses the Router1/Router2 NTP exhibit for the matching question prompt", () => {
	const question = applyNativeExhibit({
		prompt: "Refer to the exhibit. The ntp server 192.168.0.3 command has been configured on Router1 to make it an NTP client of router 2. Which command must be configured on Router2 so that it operates in server-only mode?",
	});

	assert.equal(question.exhibitDiagram, "r1-r2-ntp-link");
	assert.equal(question.hideExhibitImage, true);
});

test("does not apply a bank-ID exhibit when its source question index does not match", () => {
	const wirelessQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 396);
	const linkQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 714);
	const mappedWirelessQuestion = applyNativeExhibit({ ...wirelessQuestion, bankId: 396 });
	const mappedLinkQuestion = applyNativeExhibit({ ...linkQuestion, bankId: 396 });

	assert.equal(mappedWirelessQuestion.exhibitDiagram, undefined);
	assert.equal(mappedWirelessQuestion.exhibitImage, undefined);
	assert.deepEqual(mappedWirelessQuestion.answer, [0, 1, 2, 3, 4]);
	assert.equal(mappedLinkQuestion.exhibitDiagram, "r1-r2-point-to-point");
	assert.equal(mappedLinkQuestion.hideExhibitImage, true);
});

test("recreates the 802.11r WLC exhibit and hides its source screenshot", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 679);
	const question = applyNativeExhibit({ ...sourceQuestion, bankId: 361 });

	assert.equal(question.exhibitDiagram, "wlc-80211r-fast-transition-679");
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.answer, 2);
});

test("recreates the PSK-SHA2 WLC exhibit and hides its source screenshot", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 1304);
	const question = applyNativeExhibit({ ...sourceQuestion, bankId: 1015 });

	assert.equal(question.exhibitDiagram, "wlc-psk-sha2-source-1304");
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.answer, 0);
});

test("recreates the 20-user subnet exhibit and hides its oversized after-exhibit image", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 82);
	for (const bankId of [934, 1119]) {
		const question = applyNativeExhibit({
			...sourceQuestion,
			bankId,
			afterExhibit: { title: "FOUR-ROUTER SUBNET-ALLOCATION CHAIN", imageUrl: "stale-subnet-exhibit.png" },
		});

		assert.equal(question.exhibitDiagram, "four-router-subnet-growth");
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.hideAfterExhibit, true);
		assert.equal(question.afterExhibit, undefined);
		assert.equal(question.answer, 3);
	}
});

test("rebuilds Question 273 as separate WAN networks and hides the source image", () => {
	const question = applyNativeExhibit({ bankId: 273 });

	assert.equal(question.exhibitDiagram, "dual-wan-site-routing");
	assert.equal(question.hideExhibitImage, true);
});

test("redraws Question 403 as a route-focused topology and hides the source image", () => {
	const question = applyNativeExhibit({ bankId: 403 });

	assert.equal(question.exhibitDiagram, "r1-floating-default-routes");
	assert.equal(question.hideExhibitImage, true);
	assert.match(question.exhibit, /172\.16\.20\.2/);
	assert.match(question.exhibit, /10\.0\.0\.2 20/);
});

test("keeps Questions 516 and 517 as distinct matching activities without the shared route diagram", () => {
	const question516 = applyNativeExhibit({
		bankId: 516,
		afterExhibit: { imageUrl: "unrelated-topology.png" },
		type: "match",
		prompt: "Drag and drop the descriptions or AAA services from the left onto the corresponding services on the right.",
		items: ["records user commands", "logs session statistics"],
		choices: ["Accounting", "Authentication", "Authorization"],
		answer: [0, 0],
	});
	const question517 = applyNativeExhibit({
		bankId: 517,
		afterExhibit: { imageUrl: "unrelated-topology.png" },
		type: "match",
		prompt: "Drag and drop the TCP or UDP details from the left onto their corresponding protocols on the right.",
		items: ["used to reliably share files between devices"],
		choices: ["TCP", "UDP"],
		answer: [0],
	});

	assert.equal(question516.exhibitDiagram, undefined);
	assert.equal(question516.hideAfterExhibit, true);
	assert.equal(question516.afterExhibit, undefined);
	assert.equal(question517.exhibitDiagram, undefined);
	assert.equal(question517.hideAfterExhibit, true);
	assert.equal(question517.afterExhibit, undefined);
	assert.equal(question516.type, "match");
	assert.equal(question517.type, "match");
	assert.notEqual(question516.prompt, question517.prompt);
	assert.deepEqual(question516.items, ["records user commands", "logs session statistics"]);
	assert.deepEqual(question517.items, ["used to reliably share files between devices"]);
	assert.deepEqual(question516.choices, ["Accounting", "Authentication", "Authorization"]);
	assert.deepEqual(question517.choices, ["TCP", "UDP"]);
	assert.deepEqual(question516.answer, [0, 0]);
	assert.deepEqual(question517.answer, [0]);
});

test("corrects Question 275's trunk label to match the allowed VLANs", () => {
	const question = applyNativeExhibit({ bankId: 275 });

	assert.equal(question.exhibitDiagram, "vlan5-vlan10-four-hosts");
	assert.equal(question.hideExhibitImage, true);
	assert.match(question.exhibit, /switchport trunk allowed vlan 5,10/);
});

test("extends the Question 1305 matching choices without changing its answer", () => {
	const originalAnswer = [4, 1, 2, 3, 0];
	const question = applyNativeExhibit({
		bankId: 1305,
		type: "match",
		items: ["A", "B", "C", "D", "E"],
		choices: ["route source", "administrative distance", "metric", "timestamp", "outbound interface"],
		answer: originalAnswer,
	});

	assert.deepEqual(question.answer, originalAnswer);
	assert.deepEqual(question.choices.slice(-2), ["next-hop interface", "subnet mask"]);
	assert.equal(question.matchStyle, "assign");
	assert.equal(question.exhibit, CCNA_RECREATED_TEXT_EXHIBITS.routingTableComponents);
	assert.match(question.exhibit, /GigabitEthernet0\/0\/1/);
	assert.equal(question.hideExhibitImage, true);
});

test("shows Question 1305's recreated exhibit without its duplicate after-exhibit image", () => {
	const question = applyNativeExhibit({
		bankId: 1305,
		afterExhibit: { imageUrl: "duplicate-exhibit.png" },
	});

	assert.equal(question.exhibit, CCNA_RECREATED_TEXT_EXHIBITS.routingTableComponents);
	assert.equal(question.afterExhibit, undefined);
	assert.equal(question.hideAfterExhibit, true);
});

test("replaces Question 1305's linked legacy screenshot with the text exhibit", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === 266);
	const question = applyNativeExhibit({
		...sourceQuestion,
		bankId: 1305,
		imageUrl: "questions/ccna-after-exhibit-266.png",
	});

	assert.equal(question.exhibit, CCNA_RECREATED_TEXT_EXHIBITS.routingTableComponents);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
});

test("aligns the Question 1305 exhibit markers with their routing-table values", () => {
	const question = applyNativeExhibit({ bankId: 1305 });
	const lines = question.exhibit.split("\n");
	const markerLine = lines.find((line) => line.startsWith("A"));
	const pointerLine = lines.find((line) => line.startsWith("↓"));
	const defaultRoute = lines.find((line) => line.startsWith("B*"));
	const outboundMarker = lines.find((line) => line.trim() === "E");
	const outboundPointer = lines.find((line) => line.trim() === "↓");
	const outboundRoute = lines.find((line) => line.includes("GigabitEthernet0/0/1"));
	const markerPositions = [...markerLine].flatMap((character, index) => (
		"ABCD".includes(character) ? [index] : []
	));
	const pointerPositions = [...pointerLine].flatMap((character, index) => (
		character === "↓" ? [index] : []
	));

	assert.equal(markerLine.indexOf("A"), defaultRoute.indexOf("B*"));
	assert.equal(markerLine.indexOf("B"), defaultRoute.indexOf("[20/0]") + 1);
	assert.equal(markerLine.indexOf("C"), defaultRoute.indexOf("[20/0]") + 4);
	assert.equal(markerLine.indexOf("D"), defaultRoute.indexOf("6w3d"));
	assert.deepEqual(pointerPositions, markerPositions);
	assert.equal(outboundMarker.indexOf("E"), outboundRoute.indexOf("GigabitEthernet0/0/1"));
	assert.equal(outboundPointer.indexOf("↓"), outboundMarker.indexOf("E"));
});

test("reconstructs candidate exhibits from the local source records", () => {
	assert.equal(CCNA_RECREATED_CANDIDATE_EXHIBITS.size, 55);

	const jsonQuestion = applyNativeExhibit({ bankId: 303 });
	assert.match(jsonQuestion.exhibit, /"Routers": \["R1", "R2", "R3"\]/);
	assert.equal(jsonQuestion.nativeExhibitText, true);

	const terminalQuestion = applyNativeExhibit({ bankId: 1096 });
	assert.match(terminalQuestion.exhibit, /vtp mode transparent/);
	assert.equal(terminalQuestion.exhibitDiagram, "vtp-transparent-frame-flow");
	assert.equal(terminalQuestion.exhibitQuality, "source-backed");

	const wirelessQuestion = applyNativeExhibit({ bankId: 260 });
	assert.equal(wirelessQuestion.exhibitDiagram, "candidate-wlc-260");

	const illustrativeQuestion = applyNativeExhibit({ bankId: 451 });
	assert.equal(illustrativeQuestion.exhibitQuality, "illustrative");
	assert.match(illustrativeQuestion.exhibit, /original content is unavailable/i);
});

test("adds partial exhibits for live rows missing both image and inline exhibit data", () => {
	for (const bankId of [29, 66, 82, 159, 169, 198, 557, 703, 832, 924]) {
		const question = applyNativeExhibit({ bankId, prompt: "Refer to the exhibit." });
		assert.equal(question.hideExhibitImage, true);
		assert.ok(question.exhibitDiagram || question.exhibit);
		assert.ok(["partial", "illustrative"].includes(question.exhibitQuality));
	}
});

test("hides Question 491's unrelated image and removes its stale exhibit lead-in", () => {
	const question = applyNativeExhibit({
		bankId: 491,
		prompt: "Refer to the exhibit. Local access for R4 must be established.",
	});

	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.prompt, "Local access for R4 must be established.");
});

test("moves a raw all-questions OSPF configuration into a terminal exhibit", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 909);
	const question = applyNativeExhibit({
		...sourceQuestion,
		exhibitImage: "/src/assets/ccna-offline-exams-images/ccna-exhibit-909.png",
	});

	assert.equal(
		question.prompt,
		"A network engineer started to configure two directly-connected routers as shown. Which command sequence must the engineer configure on R2 so that the two routers become OSPF neighbors?",
	);
	assert.match(question.exhibit, /^R1\r?\n/);
	assert.match(question.exhibit, /router ospf 1/);
	assert.match(question.exhibit, /network 192\.168\.12\.1 0\.0\.0\.0 area 1/);
	assert.equal(question.exhibitDiagram, undefined);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.type, sourceQuestion.type);
	assert.deepEqual(question.options, sourceQuestion.options);
	assert.equal(question.answer, sourceQuestion.answer);
});

test("moves a routing-table prompt into its terminal exhibit and hides the duplicate image", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 816);
	const question = applyNativeExhibit({
		...sourceQuestion,
		exhibitImage: "/src/assets/ccna-offline-exams-images/ccna-exhibit-816.png",
	});

	assert.equal(
		question.prompt,
		"According to the output, which parameter set is validated using the routing table of R7?",
	);
	assert.match(question.exhibit, /^R7#\r?\n/);
	assert.match(question.exhibit, /172\.22\.0\.0\/24 is subnetted/);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
	assert.equal(question.type, sourceQuestion.type);
	assert.deepEqual(question.options, sourceQuestion.options);
	assert.equal(question.answer, sourceQuestion.answer);
});

test("extracts embedded terminal output before formatted answer tables without changing answers", () => {
	const expectedOutputs = new Map([
		[747, "R1#show ip ospf interface g0/0/0"],
		[844, "R1#\n\n!\n\ninterface Loopback0"],
		[883, "R1#show ip ospf interface"],
		[920, "R1#show ip ospf interface"],
		[1112, "SW_1#show vlan"],
	]);

	for (const [legacyIndex, outputMarker] of expectedOutputs) {
		const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === legacyIndex);
		const question = applyNativeExhibit({
			...sourceQuestion,
			legacyIndex: undefined,
			bankId: 900000 + legacyIndex,
		});

		assert.ok(question.exhibit?.includes(outputMarker), `legacy index ${legacyIndex} should have terminal output`);
		assert.ok(!question.prompt.includes(outputMarker), `legacy index ${legacyIndex} should not repeat terminal output in its prompt`);
		assert.doesNotMatch(question.prompt, /^\s*Refer to (?:the )?exhibit\./i);
		assert.equal(question.type, sourceQuestion.type);
		assert.deepEqual(question.options, sourceQuestion.options);
		assert.equal(question.answer, sourceQuestion.answer);
	}
});

test("clarifies the backup-route administrative distances for legacy question 1161", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 1161);
	const expectedPrompt = `Refer to the exhibit.

The active route to 10.220.100.96/27 is learned via BGP from Router D (AD 20). If it becomes unavailable, Router Y has three alternate routes: a floating static route via Router B (AD 105), an OSPF route (AD 110), and an external EIGRP route (AD 170). The routing protocol defaults have not been changed. Which router will Router Y use next?`;

	for (const question of [
		applyNativeExhibit(sourceQuestion),
		applyNativeExhibit({
			bankId: 999999,
			prompt: sourceQuestion.prompt,
			options: sourceQuestion.options,
			answer: sourceQuestion.answer,
		}),
	]) {
		assert.equal(question.prompt, expectedPrompt);
		assert.match(question.exhibit, /B 10\.220\.100\.96\/27 \[20\/0\] via 10\.224\.1\.3/);
		assert.deepEqual(question.options, sourceQuestion.options);
		assert.equal(question.answer, sourceQuestion.answer);
	}
});

test("rebuilds legacy question 621's JSON exhibit when the live database ID differs", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find(({ legacyIndex }) => legacyIndex === 621);
	const mojibakePrompt = "Refer to the exhibit.\n\nWhat is represented by â€œR1â€� and â€œSW1â€� within the JSON output?";

	for (const question of [
		applyNativeExhibit(sourceQuestion),
		applyNativeExhibit({
			bankId: 999999,
			prompt: sourceQuestion.prompt,
			options: sourceQuestion.options,
			answer: sourceQuestion.answer,
		}),
		applyNativeExhibit({ bankId: 999998, prompt: mojibakePrompt }),
	]) {
		assert.equal(question.hideExhibitImage, true);
		assert.equal(question.exhibitQuality, "source-backed");
		assert.equal(question.nativeExhibitText, true);
		assert.match(question.exhibit, /"Routers": \["R1", "R2", "R3"\]/);
		assert.match(question.exhibit, /"Switches": \["SW1", "SW2", "SW3"\]/);
	}
});

test("resolves source-backed wireless exhibits when the live database ID differs", () => {
	for (const legacyIndex of [478, 578, 599, 603, 612]) {
		const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === legacyIndex);
		const sourceExhibit = applyNativeExhibit(sourceQuestion);
		const liveQuestion = applyNativeExhibit({
			bankId: 999999,
			prompt: sourceQuestion.prompt,
		});

		assert.equal(liveQuestion.exhibitDiagram, sourceExhibit.exhibitDiagram);
		assert.equal(liveQuestion.hideExhibitImage, true);
		assert.equal(liveQuestion.exhibitQuality, sourceExhibit.exhibitQuality);
	}
});

test("removes the unnecessary exhibit lead-in from legacy question 695", () => {
	const sourceQuestion = CCNA_LEGACY_QUESTIONS.find((item) => item.legacyIndex === 695);
	assert.ok(sourceQuestion);

	const question = applyNativeExhibit(sourceQuestion);

	assert.doesNotMatch(question.prompt, /^\s*Refer to the exhibit\./i);
	assert.match(question.prompt, /^An architect is managing a wireless network/);
	assert.equal(question.hideExhibitImage, true);
	assert.equal(question.exhibitImage, undefined);
});
