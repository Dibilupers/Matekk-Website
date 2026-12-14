export const LISP_BASICS_TASKS = [
	{
		title: "Task 1. Static routes",
		rows: [
			{ prompt: "R1(config)#", answers: ["ip rou|te 10.0.0.0 255.0.0.0 10.10.14.4"] },
			{ prompt: "R2(config)#", answers: ["ip rou|te 10.0.0.0 255.0.0.0 10.10.24.4"] },
			{ prompt: "R3(config)#", answers: ["ip rou|te 10.0.0.0 255.0.0.0 10.10.34.4"] },
		],
	},
	{
		title: "Task 2. R1 xTR",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er lisp"] },
			{ prompt: "R1(config-router-lisp)#", answers: ["database-m|apping 1.1.1.0/24 10.10.14.1 prio|rity 1 wei|ght 100"] },
			{ prompt: "R1(config-router-lisp)#", answers: ["ipv4 itr"] },
			{ prompt: "R1(config-router-lisp)#", answers: ["ipv4 itr map-r|esolver 10.10.34.3"] },
			{ prompt: "R1(config-router-lisp)#", answers: ["ipv4 etr"] },
			{ prompt: "R1(config-router-lisp)#", answers: ["ipv4 etr map-s|erver 10.10.34.3 key tut_siteA"] },
		],
	},
	{
		title: "R2 xTR",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er lisp"] },
			{ prompt: "R2(config-router-lisp)#", answers: ["database-m|apping 2.2.2.0/24 10.10.24.2 prio|rity 1 wei|ght 100"] },
			{ prompt: "R2(config-router-lisp)#", answers: ["ipv4 itr"] },
			{ prompt: "R2(config-router-lisp)#", answers: ["ipv4 itr map-r|esolver 10.10.34.3"] },
			{ prompt: "R2(config-router-lisp)#", answers: ["ipv4 etr"] },
			{ prompt: "R2(config-router-lisp)#", answers: ["ipv4 etr map-s|erver 10.10.34.3 key tut_siteB"] },
		],
	},
	{
		title: "Task 3. R3 map server and resolver",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er lisp"] },
			{ prompt: "R3(config-router-lisp)#", answers: ["site siteA"] },
			{ prompt: "R3(config-router-lisp-site)#", answers: ["eid-p|refix 1.1.1.0/24"] },
			{ prompt: "R3(config-router-lisp-site)#", answers: ["auth|entication-key tut_siteA"] },
			{ prompt: "R3(config-router-lisp-site)#", answers: ["ex|it", "exit-site"] },
			{ prompt: "R3(config-router-lisp)#", answers: ["site siteB"] },
			{ prompt: "R3(config-router-lisp-site)#", answers: ["eid-p|refix 2.2.2.0/24"] },
			{ prompt: "R3(config-router-lisp-site)#", answers: ["auth|entication-key tut_siteB"] },
			{ prompt: "R3(config-router-lisp-site)#", answers: ["ex|it", "exit-site"] },
			{ prompt: "R3(config-router-lisp)#", answers: ["ipv4 map-s|erver"] },
			{ prompt: "R3(config-router-lisp)#", answers: ["ipv4 map-r|esolver"] },
		],
	},
	{
		title: "Task 4. Verify",
		rows: [
			{ prompt: "R3#", answers: ["sh|ow lisp site"] },
			{ prompt: "R1#", answers: ["pin|g 2.2.2.2 sou|rce lo0", "pin|g 2.2.2.2 sou|rce loopback0", "pin|g 2.2.2.2 sou|rce 1.1.1.1"] },
			{ prompt: "R1#", answers: ["sh|ow ip lisp map-c|ache"] },
		],
	},
];

export const LISP_BASICS_GUIDE = {
	devices: [
		"4 Cisco routers (R1 through R4) with Ethernet interfaces.",
		"R1 and R2 are xTRs; R3 is the map server and map resolver; R4 is the underlay router.",
	],
	cabling: [
		"Connect R1-R4, R2-R4, and R3-R4 using Ethernet links.",
	],
	addressing: [
		"R1-R4: R1 E0/0 10.10.14.1/24; R4 10.10.14.4/24",
		"R2-R4: R2 E0/0 10.10.24.2/24; R4 10.10.24.4/24",
		"R3-R4: R3 E0/0 10.10.34.3/24; R4 10.10.34.4/24",
		"R1 Loopback0: 1.1.1.1/24 (site A EID prefix 1.1.1.0/24)",
		"R2 Loopback0: 2.2.2.2/24 (site B EID prefix 2.2.2.0/24)",
	],
	startingConfiguration: [
		"Interface IP addresses and the R1/R2 Loopback0 addresses are already configured before the worksheet begins.",
	],
	notes: [
		"Use R4 as the underlay next hop for static routes to 10.0.0.0/8 on R1, R2, and R3.",
		"R1 and R2 register their EID prefixes with R3 at 10.10.34.3. The site keys tut_siteA and tut_siteB are case-sensitive.",
	],
};
