export const BGP_ROUTE_MAP_MED_TASKS = [
	{
		title: "Task 1. R1 peering and static routes",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er bgp 123"] },
			{ prompt: "R1(config-router)#", answers: ["neig|hbor 2.2.2.2 rem|ote-as 123"] },
			{ prompt: "R1(config-router)#", answers: ["neig|hbor 2.2.2.2 upd|ate-source loopback0", "neig|hbor 2.2.2.2 upd|ate-source lo0"] },
			{ prompt: "R1(config-router)#", answers: ["neig|hbor 3.3.3.3 rem|ote-as 123"] },
			{ prompt: "R1(config-router)#", answers: ["neig|hbor 3.3.3.3 upd|ate-source loopback0", "neig|hbor 3.3.3.3 upd|ate-source lo0"] },
			{ prompt: "R1(config)#", answers: ["ip rou|te 2.2.2.2 255.255.255.255 12.12.12.2"] },
			{ prompt: "R1(config)#", answers: ["ip rou|te 3.3.3.3 255.255.255.255 13.13.13.3"] },
		],
	},
	{
		title: "R2 peering and static routes",
		rows: [
			{ prompt: "R2(config)#", answers: ["rout|er bgp 123"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 1.1.1.1 rem|ote-as 123"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 1.1.1.1 upd|ate-source loopback0", "neig|hbor 1.1.1.1 upd|ate-source lo0"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 3.3.3.3 rem|ote-as 123"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 3.3.3.3 upd|ate-source loopback0", "neig|hbor 3.3.3.3 upd|ate-source lo0"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 24.24.24.4 rem|ote-as 456"] },
			{ prompt: "R2(config)#", answers: ["ip rou|te 1.1.1.1 255.255.255.255 12.12.12.1"] },
			{ prompt: "R2(config)#", answers: ["ip rou|te 3.3.3.3 255.255.255.255 12.12.12.1"] },
		],
	},
	{
		title: "R3 peering and static routes",
		rows: [
			{ prompt: "R3(config)#", answers: ["rout|er bgp 123"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 1.1.1.1 rem|ote-as 123"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 1.1.1.1 upd|ate-source loopback0", "neig|hbor 1.1.1.1 upd|ate-source lo0"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 2.2.2.2 rem|ote-as 123"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 2.2.2.2 upd|ate-source loopback0", "neig|hbor 2.2.2.2 upd|ate-source lo0"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 35.35.35.5 rem|ote-as 456"] },
			{ prompt: "R3(config)#", answers: ["ip rou|te 1.1.1.1 255.255.255.255 13.13.13.1"] },
			{ prompt: "R3(config)#", answers: ["ip rou|te 2.2.2.2 255.255.255.255 13.13.13.1"] },
		],
	},
	{
		title: "Task 2. R4",
		rows: [
			{ prompt: "R4(config)#", answers: ["rout|er bgp 456"] },
			{ prompt: "R4(config-router)#", answers: ["neig|hbor 24.24.24.2 rem|ote-as 123"] },
			{ prompt: "R4(config-router)#", answers: ["neig|hbor 46.46.46.6 rem|ote-as 456"] },
			{ prompt: "R4(config-router)#", answers: ["neig|hbor 46.46.46.6 next-hop-s|elf"] },
		],
	},
	{
		title: "R5",
		rows: [
			{ prompt: "R5(config)#", answers: ["rout|er bgp 456"] },
			{ prompt: "R5(config-router)#", answers: ["neig|hbor 35.35.35.3 rem|ote-as 123"] },
			{ prompt: "R5(config-router)#", answers: ["neig|hbor 56.56.56.6 rem|ote-as 456"] },
			{ prompt: "R5(config-router)#", answers: ["neig|hbor 56.56.56.6 next-hop-s|elf"] },
		],
	},
	{
		title: "R6",
		rows: [
			{ prompt: "R6(config)#", answers: ["rout|er bgp 456"] },
			{ prompt: "R6(config-router)#", answers: ["neig|hbor 46.46.46.4 rem|ote-as 456"] },
			{ prompt: "R6(config-router)#", answers: ["neig|hbor 56.56.56.5 rem|ote-as 456"] },
		],
	},
	{
		title: "Task 3. Advertise from R1",
		rows: [
			{ prompt: "R1(config)#", answers: ["rout|er bgp 123"] },
			{ prompt: "R1(config-router)#", answers: ["netw|ork 192.168.1.0 mas|k 255.255.255.0", "netw|ork 192.168.1.0"] },
			{ prompt: "R1(config-router)#", answers: ["netw|ork 192.168.10.0 mas|k 255.255.255.0", "netw|ork 192.168.10.0"] },
		],
	},
	{
		title: "Task 4. MED on R2",
		rows: [
			{ prompt: "R2(config)#", answers: ["access-l|ist 1 perm|it 192.168.1.0 0.0.0.255"] },
			{ prompt: "R2(config)#", answers: ["route-m|ap MED_to_456 perm|it 10"] },
			{ prompt: "R2(config-route-map)#", answers: ["mat|ch ip add|ress 1"] },
			{ prompt: "R2(config-route-map)#", answers: ["set met|ric 170"] },
			{ prompt: "R2(config)#", answers: ["rout|er bgp 123"] },
			{ prompt: "R2(config-router)#", answers: ["neig|hbor 24.24.24.4 route-m|ap MED_to_456 out"] },
			{ prompt: "R2#", answers: ["cle|ar ip bgp 24.24.24.4 sof|t out", "cle|ar ip bgp 24.24.24.4 out"] },
		],
	},
	{
		title: "MED on R3",
		rows: [
			{ prompt: "R3(config)#", answers: ["access-l|ist 1 perm|it 192.168.1.0 0.0.0.255"] },
			{ prompt: "R3(config)#", answers: ["route-m|ap MED_to_456 perm|it 10"] },
			{ prompt: "R3(config-route-map)#", answers: ["mat|ch ip add|ress 1"] },
			{ prompt: "R3(config-route-map)#", answers: ["set met|ric 150"] },
			{ prompt: "R3(config)#", answers: ["rout|er bgp 123"] },
			{ prompt: "R3(config-router)#", answers: ["neig|hbor 35.35.35.5 route-m|ap MED_to_456 out"] },
			{ prompt: "R3#", answers: ["cle|ar ip bgp 35.35.35.5 sof|t out", "cle|ar ip bgp 35.35.35.5 out"] },
		],
	},
	{
		title: "Verify",
		rows: [
			{ prompt: "R6#", answers: ["sh|ow ip bgp"] },
		],
	},
];

export const BGP_ROUTE_MAP_MED_GUIDE = {
	devices: ["6 Cisco routers (R1 through R6) with Ethernet interfaces."],
	cabling: [
		"Connect R1-R2, R1-R3, R2-R4, R3-R5, R4-R6, and R5-R6.",
		"Use a copper Ethernet cable for each router link.",
	],
	addressing: [
		"R1-R2: 12.12.12.0/24 (R1: 12.12.12.1, R2: 12.12.12.2)",
		"R1-R3: 13.13.13.0/24 (R1: 13.13.13.1, R3: 13.13.13.3)",
		"R2-R4: 24.24.24.0/24 (R2: 24.24.24.2, R4: 24.24.24.4)",
		"R3-R5: 35.35.35.0/24 (R3: 35.35.35.3, R5: 35.35.35.5)",
		"R4-R6: 46.46.46.0/24 (R4: 46.46.46.4, R6: 46.46.46.6)",
		"R5-R6: 56.56.56.0/24 (R5: 56.56.56.5, R6: 56.56.56.6)",
		"Loopback0 addresses: R1 1.1.1.1, R2 2.2.2.2, and R3 3.3.3.3.",
	],
	startingConfiguration: ["Interface and loopback IP addresses are already configured on the routers before you start the BGP worksheet."],
	notes: [
		"Use AS 123 on R1, R2, and R3; use AS 456 on R4, R5, and R6.",
		"R1, R2, and R3 form an iBGP group using Loopback0 peering; R2-R4 and R3-R5 are eBGP sessions.",
		"R4 and R5 peer with R6 in AS 456. Configure next-hop-self toward R6.",
		"R1 advertises 192.168.1.0/24 and 192.168.10.0/24. Apply MED 170 on R2 and MED 150 on R3 to 192.168.1.0/24 only.",
	],
};
