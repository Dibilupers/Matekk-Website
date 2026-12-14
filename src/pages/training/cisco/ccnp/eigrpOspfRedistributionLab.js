export const EIGRP_OSPF_REDISTRIBUTION_TASKS = [
	{
		title: "Task 1. EIGRP on R1",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er eig|rp 1"] },
			{ prompt: "R1(config-router)#", answers: ["net|work 12.0.0.0"] },
			{ prompt: "R1(config-router)#", answers: ["no au|to-summary"] },
		],
	},
	{
		title: "EIGRP on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er eig|rp 1"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 12.0.0.0"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 23.0.0.0"] },
			{ prompt: "R2(config-router)#", answers: ["no au|to-summary"] },
		],
	},
	{
		title: "EIGRP on R3",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er eig|rp 1"] },
			{ prompt: "R3(config-router)#", answers: ["net|work 23.0.0.0"] },
			{ prompt: "R3(config-router)#", answers: ["net|work 34.0.0.0"] },
			{ prompt: "R3(config-router)#", answers: ["no au|to-summary"] },
		],
	},
	{
		title: "EIGRP on R4",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er eig|rp 1"] },
			{ prompt: "R4(config-router)#", answers: ["net|work 34.0.0.0"] },
			{ prompt: "R4(config-router)#", answers: ["no au|to-summary"] },
		],
	},
	{
		title: "Task 2. OSPF on R4",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R4(config-router)#", answers: ["net|work 45.45.45.0 0.0.0.255 are|a 0"] },
		],
	},
	{
		title: "OSPF on R5",
		rows: [
			{ prompt: "R5(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R5(config-router)#", answers: ["net|work 45.45.45.0 0.0.0.255 are|a 0"] },
			{ prompt: "R5(config-router)#", answers: ["net|work 56.56.56.0 0.0.0.255 are|a 0"] },
		],
	},
	{
		title: "OSPF on R6",
		rows: [
			{ prompt: "R6(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R6(config-router)#", answers: ["net|work 56.56.56.0 0.0.0.255 are|a 0"] },
		],
	},
	{
		title: "Task 3. Redistribute on R4",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R4(config-router)#", answers: ["redis|tribute eig|rp 1 subn|ets"] },
			{ prompt: "R4(config)#", answers: ["rout|er eig|rp 1"] },
			{ prompt: "R4(config-router)#", answers: ["redis|tribute os|pf 1 met|ric 10000 100 255 1 1500"] },
		],
	},
	{
		title: "Task 4. Verify (from privileged mode)",
		rows: [
			{ prompt: "R5#", answers: ["sh|ow ip ro|ute"] },
			{ prompt: "R1#", answers: ["sh|ow ip ro|ute"] },
			{ prompt: "R5#", answers: ["pin|g 12.12.12.1"] },
		],
	},
];

export const EIGRP_OSPF_REDISTRIBUTION_GUIDE = {
	devices: ["6 Cisco routers (R1 through R6) with Ethernet interfaces."],
	cabling: [
		"Connect R1 to R2, R2 to R3, R3 to R4, R4 to R5, and R5 to R6.",
		"Use a copper Ethernet cable for each adjacent router link.",
	],
	addressing: [
		"R1-R2: 12.12.12.0/24",
		"R2-R3: 23.23.23.0/24",
		"R3-R4: 34.34.34.0/24",
		"R4-R5: 45.45.45.0/24",
		"R5-R6: 56.56.56.0/24",
	],
	startingConfiguration: ["Interface IP addresses are already configured on the routers before you start the routing worksheet."],
	notes: [
		"Run EIGRP AS 1 on R1-R4 and OSPF process 1 in area 0 on R4-R6.",
		"R4 is the redistribution point between EIGRP and OSPF.",
	],
};
