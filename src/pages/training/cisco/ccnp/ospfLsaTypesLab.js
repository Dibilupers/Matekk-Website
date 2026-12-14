export const OSPF_LSA_TYPES_PAGES = [
	{
		instructions: [
			"Configure OSPF process 1 and router ID 1.1.1.1 on R1; advertise its area 0 networks in ascending order.",
			"Configure OSPF process 1 and router ID 2.2.2.2 on R2; advertise its area 0 and area 1 networks in ascending order.",
			"Configure OSPF process 1 and router ID 3.3.3.3 on R3; advertise its area 1 network.",
			"Configure OSPF process 1 and router ID 4.4.4.4 on R4; advertise its area 1 network.",
			"Configure OSPF process 1 and router ID 5.5.5.5 on R5; advertise its area 0 and area 2 networks in ascending order.",
			"Configure OSPF process 1 and router ID 6.6.6.6 on R6; advertise its area 2 network.",
			"Configure OSPF process 1 and router ID 7.7.7.7 on R7; advertise its area 2 network.",
			"Run EIGRP AS 100 on R3 and R8, advertise the connected network and R8 loopback, and disable auto-summary.",
			"From R7, inspect the OSPF database for LSA types 1, 2, and 3.",
			"Redistribute EIGRP into OSPF on R3; check the database on R7 and external and ASBR-summary LSAs on R4.",
		],
		tasks: [
			{
				title: "Task 1. OSPF on R1",
				rows: [
					{ prompt: "R1(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R1(config-router)#", answers: ["router-i|d 1.1.1.1"] },
					{ prompt: "R1(config-router)#", answers: ["net|work 12.12.12.0 0.0.0.255 are|a 0"] },
					{ prompt: "R1(config-router)#", answers: ["net|work 15.15.15.0 0.0.0.255 are|a 0"] },
				],
			},
			{
				title: "OSPF on R2",
				rows: [
					{ prompt: "R2(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R2(config-router)#", answers: ["router-i|d 2.2.2.2"] },
					{ prompt: "R2(config-router)#", answers: ["net|work 12.12.12.0 0.0.0.255 are|a 0"] },
					{ prompt: "R2(config-router)#", answers: ["net|work 23.23.23.0 0.0.0.255 are|a 1"] },
					{ prompt: "R2(config-router)#", answers: ["net|work 24.24.24.0 0.0.0.255 are|a 1"] },
				],
			},
			{
				title: "OSPF on R3",
				rows: [
					{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R3(config-router)#", answers: ["router-i|d 3.3.3.3"] },
					{ prompt: "R3(config-router)#", answers: ["net|work 23.23.23.0 0.0.0.255 are|a 1"] },
				],
			},
			{
				title: "OSPF on R4",
				rows: [
					{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R4(config-router)#", answers: ["router-i|d 4.4.4.4"] },
					{ prompt: "R4(config-router)#", answers: ["net|work 24.24.24.0 0.0.0.255 are|a 1"] },
				],
			},
			{
				title: "OSPF on R5",
				rows: [
					{ prompt: "R5(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R5(config-router)#", answers: ["router-i|d 5.5.5.5"] },
					{ prompt: "R5(config-router)#", answers: ["net|work 15.15.15.0 0.0.0.255 are|a 0"] },
					{ prompt: "R5(config-router)#", answers: ["net|work 56.56.56.0 0.0.0.255 are|a 2"] },
					{ prompt: "R5(config-router)#", answers: ["net|work 57.57.57.0 0.0.0.255 are|a 2"] },
				],
			},
			{
				title: "OSPF on R6",
				rows: [
					{ prompt: "R6(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R6(config-router)#", answers: ["router-i|d 6.6.6.6"] },
					{ prompt: "R6(config-router)#", answers: ["net|work 56.56.56.0 0.0.0.255 are|a 2"] },
				],
			},
			{
				title: "OSPF on R7",
				rows: [
					{ prompt: "R7(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R7(config-router)#", answers: ["router-i|d 7.7.7.7"] },
					{ prompt: "R7(config-router)#", answers: ["net|work 57.57.57.0 0.0.0.255 are|a 2"] },
				],
			},
			{
				title: "EIGRP on R3 and R8",
				rows: [
					{ prompt: "R3(config)#", answers: ["rout|er eig|rp 100"] },
					{ prompt: "R3(config-router)#", answers: ["net|work 38.38.38.0"] },
					{ prompt: "R3(config-router)#", answers: ["no au|to-summary"] },
					{ prompt: "R8(config)#", answers: ["rout|er eig|rp 100"] },
					{ prompt: "R8(config-router)#", answers: ["net|work 8.0.0.0"] },
					{ prompt: "R8(config-router)#", answers: ["net|work 38.38.38.0"] },
					{ prompt: "R8(config-router)#", answers: ["no au|to-summary"] },
				],
			},
			{
				title: "Task 2. LSA types 1, 2 and 3",
				rows: [
					{ prompt: "R7#", answers: ["sh|ow ip os|pf data|base"] },
				],
			},
			{
				title: "Task 3. LSA types 4 and 5",
				rows: [
					{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R3(config-router)#", answers: ["redis|tribute eig|rp 100 subn|ets"] },
					{ prompt: "R7#", answers: ["sh|ow ip os|pf data|base"] },
					{ prompt: "R4#", answers: ["sh|ow ip os|pf data|base ext|ernal"] },
					{ prompt: "R4#", answers: ["sh|ow ip os|pf data|base asbr-s|ummary"] },
				],
			},
		],
	},
	{
		instructions: [
			"Starting from the completed Page 1 setup, make area 1 a stub area on R2, R3, and R4; inspect the database on R4.",
			"Change area 1 to an NSSA on R2, R3, and R4; inspect the database on R2 and the routing table on R4.",
		],
		tasks: [
			{
				title: "Task 1. Stub area",
				rows: [
					{ prompt: "R2(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R2(config-router)#", answers: ["are|a 1 stu|b"] },
					{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R3(config-router)#", answers: ["are|a 1 stu|b"] },
					{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R4(config-router)#", answers: ["are|a 1 stu|b"] },
					{ prompt: "R4#", answers: ["sh|ow ip os|pf data|base"] },
				],
			},
			{
				title: "Task 2. NSSA",
				rows: [
					{ prompt: "R2(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R2(config-router)#", answers: ["no are|a 1 stu|b"] },
					{ prompt: "R2(config-router)#", answers: ["are|a 1 nss|a"] },
					{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R3(config-router)#", answers: ["no are|a 1 stu|b"] },
					{ prompt: "R3(config-router)#", answers: ["are|a 1 nss|a"] },
					{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
					{ prompt: "R4(config-router)#", answers: ["no are|a 1 stu|b"] },
					{ prompt: "R4(config-router)#", answers: ["are|a 1 nss|a"] },
					{ prompt: "R2#", answers: ["sh|ow ip os|pf data|base"] },
					{ prompt: "R4#", answers: ["sh|ow ip ro|ute"] },
				],
			},
		],
	},
];

export const OSPF_LSA_TYPES_GUIDE = {
	devices: ["8 Cisco routers (R1 through R8) with Ethernet interfaces; the R3-R8 link is serial."],
	cabling: [
		"Connect R1-R2, R1-R5, R2-R3, R2-R4, R3-R8, R5-R6, and R5-R7.",
		"Use Ethernet links for the OSPF area links and a serial DCE/DTE cable pair for R3-R8.",
	],
	addressing: [
		"R1-R2: 12.12.12.0/24 (OSPF area 0)",
		"R1-R5: 15.15.15.0/24 (OSPF area 0)",
		"R2-R3: 23.23.23.0/24 (OSPF area 1)",
		"R2-R4: 24.24.24.0/24 (OSPF area 1)",
		"R3-R8: 38.38.38.0/24 (EIGRP AS 100)",
		"R5-R6: 56.56.56.0/24 (OSPF area 2)",
		"R5-R7: 57.57.57.0/24 (OSPF area 2)",
		"R8 Loopback0: 8.8.8.8",
	],
	startingConfiguration: ["Interface IP addresses and R8 Loopback0 are already configured before the worksheets begin."],
	notes: [
		"Page 1 builds OSPF process 1 across areas 0, 1, and 2, runs EIGRP AS 100 on R3 and R8, then redistributes EIGRP into OSPF on R3.",
		"Page 2 continues from Page 1: configure area 1 first as a stub, then convert it to an NSSA.",
	],
};
