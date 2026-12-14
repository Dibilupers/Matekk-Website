export const OSPF_EIGRP_BEST_PATH_TASKS = [
	{
		title: "Task 1. R1 and R2",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R1(config-router)#", answers: ["net|work 192.168.1.0"] },
			{ prompt: "R2(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 192.168.1.0"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 192.168.2.0"] },
			{ prompt: "R2(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 192.168.3.0 0.0.0.255 are|a 24"] },
		],
	},
	{
		title: "R3",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R3(config-router)#", answers: ["net|work 192.168.2.0"] },
			{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R3(config-router)#", answers: ["net|work 192.168.4.0 0.0.0.255 are|a 34"] },
		],
	},
	{
		title: "R4",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R4(config-router)#", answers: ["net|work 192.168.3.0 0.0.0.255 are|a 24"] },
			{ prompt: "R4(config-router)#", answers: ["net|work 192.168.4.0 0.0.0.255 are|a 34"] },
			{ prompt: "R4(config-router)#", answers: ["net|work 172.16.100.0 0.0.0.255 are|a 0"] },
		],
	},
	{
		title: "Task 2. Redistribute on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R2(config-router)#", answers: ["redis|tribute eig|rp 100 metric-t|ype 1 subn|ets", "redis|tribute eig|rp 100 subn|ets metric-t|ype 1"] },
			{ prompt: "R2(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R2(config-router)#", answers: ["redis|tribute os|pf 1 met|ric 1544 2000 255 1 1500"] },
		],
	},
	{
		title: "Redistribute on R3",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R3(config-router)#", answers: ["redis|tribute eig|rp 100 metric-t|ype 1 subn|ets", "redis|tribute eig|rp 100 subn|ets metric-t|ype 1"] },
			{ prompt: "R3(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R3(config-router)#", answers: ["redis|tribute os|pf 1 met|ric 10000 100 255 1 1500"] },
		],
	},
	{
		title: "Task 3. Fix the path on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R2(config-router)#", answers: ["dist|ance eig|rp 90 105"] },
		],
	},
	{
		title: "Task 4. Verify",
		rows: [
			{ prompt: "R2#", answers: ["sh|ow ip ro|ute"] },
			{ prompt: "R1#", answers: ["tracer|oute 172.16.100.1"] },
		],
	},
];

export const OSPF_EIGRP_BEST_PATH_GUIDE = {
	devices: ["4 Cisco routers (R1 through R4) with serial and Ethernet interfaces."],
	cabling: [
		"Connect R1-R2 and R2-R4 with serial links.",
		"Connect R2-R3 and R3-R4 with Ethernet links.",
		"Use a serial DCE/DTE cable pair for each dashed serial link in the topology.",
	],
	addressing: [
		"R1-R2 serial link: 192.168.1.0/24",
		"R2-R3 Ethernet link: 192.168.2.0/24",
		"R2-R4 serial link: 192.168.3.0/24",
		"R3-R4 Ethernet link: 192.168.4.0/24",
		"R4 Loopback0: 172.16.100.1/24",
	],
	startingConfiguration: ["Interface and loopback IP addresses are already configured on the routers before you start the routing worksheet."],
	notes: [
		"Run EIGRP AS 100 on R1, R2, and R3.",
		"Run OSPF process 1 on R2, R3, and R4: area 24 on the R2-R4 link, area 34 on the R3-R4 link, and area 0 on R4 Loopback0.",
		"Redistribute between EIGRP and OSPF on both R2 and R3. R2 uses EIGRP metric 1544 2000 255 1 1500; R3 uses 10000 100 255 1 1500.",
		"Adjust only the EIGRP external administrative distance on R2 to prefer the route through R3.",
	],
};
