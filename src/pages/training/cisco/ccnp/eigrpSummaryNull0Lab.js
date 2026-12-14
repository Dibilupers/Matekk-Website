export const EIGRP_SUMMARY_NULL0_TASKS = [
	{
		title: "Task 1. Loopback on R2",
		rows: [
			{
				prompt: "R2(config)#",
				answers: [
					"int|erface lo2",
					"int|erface loopback2",
					"int|erface loopback 2",
					"int|erface lo 2",
				],
			},
			{ prompt: "R2(config-if)#", answers: ["ip add|ress 10.3.0.1 255.255.0.0"] },
		],
	},
	{
		title: "Task 2. EIGRP",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R1(config-router)#", answers: ["net|work 192.168.1.0"] },
			{ prompt: "R2(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 10.0.0.0"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 192.168.1.0"] },
		],
	},
	{
		title: "Task 3. Auto summary on R2",
		rows: [
			{ prompt: "R2(config-router)#", answers: ["auto-s|ummary"] },
			{ prompt: "R2#", answers: ["sh|ow ip ro|ute"] },
			{ prompt: "R2(config)#", answers: ["rout|er eig|rp 100"] },
			{ prompt: "R2(config-router)#", answers: ["no au|to-summary"] },
		],
	},
	{
		title: "Task 4. Manual summary on R2",
		rows: [
			{
				prompt: "R2(config)#",
				answers: [
					"int|erface f0/0",
					"int|erface fa0/0",
					"int|erface fastethernet0/0",
				],
			},
			{ prompt: "R2(config-if)#", answers: ["ip summ|ary-address eig|rp 100 10.0.0.0 255.0.0.0"] },
		],
	},
	{
		title: "Task 5. Verify (from privileged mode)",
		rows: [
			{ prompt: "R2#", answers: ["sh|ow ip ro|ute"] },
			{ prompt: "R1#", answers: ["sh|ow ip ro|ute"] },
		],
	},
];

export const EIGRP_SUMMARY_NULL0_GUIDE = {
	devices: ["2 Cisco routers (R1 and R2) with FastEthernet0/0 interfaces."],
	cabling: ["Connect R1 FastEthernet0/0 to R2 FastEthernet0/0 with an Ethernet crossover cable."],
	addressing: [
		"R1 FastEthernet0/0: 192.168.1.1/24",
		"R2 FastEthernet0/0: 192.168.1.2/24",
		"R2 Loopback0: 10.1.0.1/16",
		"R2 Loopback1: 10.2.0.1/16",
		"R2 Loopback2: 10.3.0.1/16 (configure this interface in the worksheet)",
	],
	startingConfiguration: [
		"Most interface addresses are already configured. R2 Loopback0 and Loopback1 are configured; configure Loopback2 in the first worksheet task.",
	],
	notes: [
		"Run EIGRP AS 100 on R1 and R2. R1 advertises 192.168.1.0; R2 advertises 10.0.0.0 and 192.168.1.0.",
		"Enable auto-summary on R2 and inspect the routing table, then disable auto-summary before configuring the manual summary.",
		"Configure an EIGRP summary of 10.0.0.0/8 on R2 FastEthernet0/0. EIGRP installs the summary discard route via Null0 automatically.",
	],
};
