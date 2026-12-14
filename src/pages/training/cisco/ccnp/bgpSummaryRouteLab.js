export const BGP_SUMMARY_ROUTE_TASKS = [
	{
		title: "Task 1 and 2. R1 peering and network",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er bgp 1"] },
			{ prompt: "R1(config-router)#", answers: ["neig|hbor 13.13.13.3 rem|ote-as 3"] },
			{ prompt: "R1(config-router)#", answers: ["netw|ork 10.10.10.0 mas|k 255.255.255.0"] },
		],
	},
	{
		title: "R2 peering and network",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er bgp 2"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 23.23.23.3 rem|ote-as 3"] },
			{ prompt: "R2(config-router)#", answers: ["netw|ork 10.10.20.0 mas|k 255.255.255.0"] },
		],
	},
	{
		title: "R4 peering and network",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er bgp 4"] },
			{ prompt: "R4(config-router)#", answers: ["neig|hbor 34.34.34.3 rem|ote-as 3"] },
			{ prompt: "R4(config-router)#", answers: ["netw|ork 34.34.34.0 mas|k 255.255.255.0"] },
		],
	},
	{
		title: "R3 peering",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er bgp 3"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 13.13.13.1 rem|ote-as 1"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 23.23.23.2 rem|ote-as 2"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 34.34.34.4 rem|ote-as 4"] },
		],
	},
	{
		title: "Task 3. Summarize on R3",
		rows: [
			{
				prompt: "R3(config-router)#",
				answers: [
					"aggr|egate-address 10.10.0.0 255.255.0.0 summ|ary-only as-s|et",
					"aggr|egate-address 10.10.0.0 255.255.0.0 as-s|et summ|ary-only",
				],
			},
		],
	},
	{
		title: "Task 4. Verify",
		rows: [
			{ prompt: "R4#", answers: ["sh|ow ip bgp"] },
			{ prompt: "R4#", answers: ["pin|g 10.10.10.1"] },
		],
	},
];

export const BGP_SUMMARY_ROUTE_GUIDE = {
	devices: ["4 Cisco routers (R1 through R4) with Ethernet interfaces."],
	cabling: [
		"Connect R1 to R3, R2 to R3, and R3 to R4.",
		"Use a copper Ethernet cable for each router link.",
	],
	addressing: [
		"R1-R3: 13.13.13.0/24 (R1: 13.13.13.1, R3: 13.13.13.3)",
		"R2-R3: 23.23.23.0/24 (R2: 23.23.23.2, R3: 23.23.23.3)",
		"R3-R4: 34.34.34.0/24 (R3: 34.34.34.3, R4: 34.34.34.4)",
		"R1 Loopback0: 10.10.10.1/24",
		"R2 Loopback0: 10.10.20.1/24",
	],
	startingConfiguration: ["Interface and loopback IP addresses are already configured on the routers before you start the BGP worksheet."],
	notes: [
		"Use AS 1 on R1, AS 2 on R2, AS 3 on R3, and AS 4 on R4.",
		"Enter R3's BGP neighbor statements in ascending IP address order.",
		"On R3, aggregate the two loopback networks into 10.10.0.0/16, suppress the more-specific routes, and include AS information.",
	],
};
