export const STATIC_ROUTE_LAB_TASKS = [
	{
		title: "Task 1. R0 interfaces",
		rows: [
			{ prompt: "R0(config)#", answers: ["int|erface s0/0", "int|erface serial0/0", "int|erface se0/0", "int|erface serial 0/0"] },
			{ prompt: "R0(config-if)#", answers: ["ip add|ress 12.12.12.1 255.255.255.0"] },
			{ prompt: "R0(config-if)#", answers: ["no shu|tdown"] },
			{ prompt: "R0(config-if)#", answers: ["int|erface lo0", "int|erface loopback0", "int|erface loopback 0", "int|erface lo 0"] },
			{ prompt: "R0(config-if)#", answers: ["ip add|ress 10.0.0.1 255.0.0.0"] },
		],
	},
	{
		title: "Task 2. R1 interfaces",
		rows: [
			{ prompt: "R1(config)#", answers: ["int|erface s0/0", "int|erface serial0/0", "int|erface se0/0", "int|erface serial 0/0"] },
			{ prompt: "R1(config-if)#", answers: ["ip add|ress 12.12.12.2 255.255.255.0"] },
			{ prompt: "R1(config-if)#", answers: ["no shu|tdown"] },
			{ prompt: "R1(config-if)#", answers: ["int|erface lo0", "int|erface loopback0", "int|erface loopback 0", "int|erface lo 0"] },
			{ prompt: "R1(config-if)#", answers: ["ip add|ress 172.16.0.1 255.255.0.0"] },
		],
	},
	{
		title: "Task 3. Static routes (from global configuration mode)",
		rows: [
			{ prompt: "R0(config)#", answers: ["ip rou|te 172.16.0.0 255.255.0.0 12.12.12.2"] },
			{ prompt: "R1(config)#", answers: ["ip rou|te 10.0.0.0 255.0.0.0 12.12.12.1"] },
		],
	},
	{
		title: "Task 4. Verify (from privileged mode)",
		rows: [
			{ prompt: "R0#", answers: ["sh|ow ip ro|ute"] },
			{ prompt: "R0#", answers: ["pin|g 172.16.0.1"] },
			{ prompt: "R1#", answers: ["pin|g 10.0.0.1"] },
		],
	},
];

export const STATIC_ROUTE_LAB_GUIDE = {
	devices: ["2 Cisco routers with serial interfaces (R0 and R1)."],
	cabling: [
		"Connect R0 Serial0/0 to R1 Serial0/0 with a serial DCE/DTE cable.",
		"If the serial link stays down, configure a clock rate on the DCE end.",
	],
	addressing: [
		"R0 Serial0/0: 12.12.12.1/24",
		"R1 Serial0/0: 12.12.12.2/24",
		"R0 Loopback0: 10.0.0.1/8",
		"R1 Loopback0: 172.16.0.1/16",
	],
	startingConfiguration: ["Leave the interfaces unaddressed and without static routes before starting the worksheet."],
	notes: ["Configure a clock rate on the serial DCE end if required by the Packet Tracer router model."],
};
