export const POLICY_BASED_ROUTING_TASKS = [
	{
		title: "Task 1. Default route on R1",
		rows: [
			{ prompt: "R1(config)#", answers: ["ip rou|te 0.0.0.0 0.0.0.0 12.12.12.2"] },
		],
	},
	{
		title: "Task 2. OSPF on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R2(config-router)#", answers: ["net|work 0.0.0.0 255.255.255.255 are|a 0"] },
		],
	},
	{
		title: "OSPF on R3",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R3(config-router)#", answers: ["net|work 0.0.0.0 255.255.255.255 are|a 0"] },
		],
	},
	{
		title: "OSPF on R4",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R4(config-router)#", answers: ["net|work 0.0.0.0 255.255.255.255 are|a 0"] },
		],
	},
	{
		title: "OSPF on R5",
		rows: [
			{ prompt: "R5(config)#", answers: ["rout|er os|pf 1"] },
			{ prompt: "R5(config-router)#", answers: ["net|work 0.0.0.0 255.255.255.255 are|a 0"] },
		],
	},
	{
		title: "Task 3. Policy on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["access-l|ist 100 perm|it ip any host 5.5.5.5"] },
			{ prompt: "R2(config)#", answers: ["route-m|ap OUT_R5 perm|it 10"] },
			{ prompt: "R2(config-route-map)#", answers: ["mat|ch ip add|ress 100"] },
			{ prompt: "R2(config-route-map)#", answers: ["set ip nex|t-hop 23.23.23.3"] },
			{
				prompt: "R2(config)#",
				answers: [
					"int|erface f0/0",
					"int|erface fa0/0",
					"int|erface fastethernet0/0",
				],
			},
			{ prompt: "R2(config-if)#", answers: ["ip pol|icy route-m|ap OUT_R5"] },
		],
	},
	{
		title: "Task 4. Local policy (global configuration)",
		rows: [
			{ prompt: "R2(config)#", answers: ["ip loc|al pol|icy route-m|ap OUT_R5"] },
		],
	},
	{
		title: "Task 5. Verify (from privileged mode)",
		rows: [
			{ prompt: "R1#", answers: ["tracer|oute 5.5.5.5"] },
			{ prompt: "R2#", answers: ["sh|ow route-m|ap", "sh|ow route-m|ap OUT_R5"] },
		],
	},
];

export const POLICY_BASED_ROUTING_GUIDE = {
	devices: ["5 Cisco routers (R1 through R5) with Ethernet interfaces; the R2-R3 link is serial."],
	cabling: [
		"Connect R1-R2, R2-R4, R3-R5, and R4-R5 with Ethernet links.",
		"Connect R2-R3 with a serial DCE/DTE cable pair.",
	],
	addressing: [
		"R1-R2: 12.12.12.0/24 (R2 next hop: 12.12.12.2)",
		"R2-R3 serial: 23.23.23.0/24 (policy next hop: R3 23.23.23.3)",
		"R2-R4: 24.24.24.0/24",
		"R3-R5: 35.35.35.0/24",
		"R4-R5: 45.45.45.0/24",
		"R5 Loopback0: 5.5.5.5",
	],
	startingConfiguration: ["Interface IP addresses and R5 Loopback0 are already configured on the routers before you start the routing worksheet."],
	notes: [
		"Run OSPF process 1 in area 0 on R2-R5. The wildcard 255.255.255.255 advertises all interfaces on each router.",
		"On R2, ACL 100 matches traffic to 5.5.5.5. Route-map OUT_R5 sets the next hop to R3 and is applied inbound on R2 FastEthernet0/0.",
		"Apply the same route-map as an IP local policy so traffic originated by R2 follows the policy too.",
	],
};
