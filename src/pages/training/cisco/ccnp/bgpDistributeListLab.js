export const BGP_DISTRIBUTE_LIST_TASKS = [
	{
		title: "Task 1. Peering on R1 and R2",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er bgp 1"] },
			{ prompt: "R1(config-router)#", answers: ["neig|hbor 12.12.12.2 rem|ote-as 23"] },
			{ prompt: "R2(config)#", answers: ["rout|er bgp 23"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 12.12.12.1 rem|ote-as 1"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 23.23.23.3 rem|ote-as 23"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 23.23.23.3 next-hop-s|elf"] },
		],
	},
	{
		title: "Peering on R3 and R4",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er bgp 23"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 23.23.23.2 rem|ote-as 23"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 34.34.34.4 rem|ote-as 4"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 23.23.23.2 next-hop-s|elf"] },
			{ prompt: "R4(config)#", answers: ["rout|er bgp 4"] },
			{ prompt: "R4(config-router)#", answers: ["neig|hbor 34.34.34.3 rem|ote-as 23"] },
		],
	},
	{
		title: "Task 2. Advertise the loopback on R1",
		rows: [
			{
				prompt: "R1(config)#",
				answers: [
					"int|erface lo0",
					"int|erface loopback0",
					"int|erface loopback 0",
					"int|erface lo 0",
				],
			},
			{ prompt: "R1(config-if)#", answers: ["ip add|ress 1.1.1.1 255.255.255.0"] },
			{ prompt: "R1(config)#", answers: ["rout|er bgp 1"] },
			{ prompt: "R1(config-router)#", answers: ["netw|ork 1.1.1.0 mas|k 255.255.255.0"] },
		],
	},
	{
		title: "Task 3. Filter on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["access-l|ist 1 den|y 1.1.1.0 0.0.0.255"] },
			{ prompt: "R2(config)#", answers: ["access-l|ist 1 perm|it any"] },
			{ prompt: "R2(config)#", answers: ["rout|er bgp 23"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 12.12.12.1 distrib|ute-list 1 in"] },
			{ prompt: "R2#", answers: ["cle|ar ip bgp 12.12.12.1 sof|t in", "cle|ar ip bgp 12.12.12.1 in"] },
		],
	},
	{
		title: "Task 4. Verify",
		rows: [
			{ prompt: "R2#", answers: ["sh|ow access-l|ist 1", "sh|ow ip access-l|ist 1"] },
			{ prompt: "R4#", answers: ["sh|ow ip bgp"] },
		],
	},
];

export const BGP_DISTRIBUTE_LIST_GUIDE = {
	devices: ["4 Cisco routers (R1 through R4) with Ethernet interfaces."],
	cabling: [
		"Connect R1 to R2, R2 to R3, and R3 to R4.",
		"Use a copper Ethernet cable for each adjacent router link.",
	],
	addressing: [
		"R1-R2: 12.12.12.0/24 (R1: 12.12.12.1, R2: 12.12.12.2)",
		"R2-R3: 23.23.23.0/24 (R2: 23.23.23.2, R3: 23.23.23.3)",
		"R3-R4: 34.34.34.0/24 (R3: 34.34.34.3, R4: 34.34.34.4)",
	],
	startingConfiguration: ["Interface IP addresses are already configured on the routers before you start the BGP worksheet."],
	notes: [
		"Use AS 1 on R1, AS 23 on R2 and R3, and AS 4 on R4.",
		"Configure R2 and R3 as iBGP peers; the other BGP sessions are eBGP.",
		"Configure R1 Loopback0 as 1.1.1.1/24 in the worksheet.",
	],
};
