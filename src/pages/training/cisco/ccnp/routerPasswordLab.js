export const ROUTER_PASSWORD_LAB_TASKS = [
	{
		title: "Task 1. Enable password and enable secret",
		rows: [
			{ prompt: "R1>", answers: ["en|able"] },
			{ prompt: "R1#", answers: ["conf|igure t|erminal"] },
			{ prompt: "R1(config)#", answers: ["ena|ble pass|word matekk"] },
			{ prompt: "R1(config)#", answers: ["ena|ble sec|ret matekkSecret"] },
		],
	},
	{
		title: "Task 2. Console line 0",
		rows: [
			{ prompt: "R1(config)#", answers: ["line con|sole 0"] },
			{ prompt: "R1(config-line)#", answers: ["pass|word cisco"] },
			{ prompt: "R1(config-line)#", answers: ["log|in"] },
			{ prompt: "R1(config-line)#", answers: ["ex|it"] },
		],
	},
	{
		title: "Task 3. VTY lines 0 to 4",
		rows: [
			{ prompt: "R1(config)#", answers: ["line vty 0 4"] },
			{ prompt: "R1(config-line)#", answers: ["pass|word cisco"] },
			{ prompt: "R1(config-line)#", answers: ["log|in"] },
			{ prompt: "R1(config-line)#", answers: ["ex|it"] },
		],
	},
	{
		title: "Task 4. Encrypt passwords",
		rows: [
			{ prompt: "R1(config)#", answers: ["serv|ice pass|word-encryption"] },
		],
	},
	{
		title: "Task 5. Check and save",
		rows: [
			{ prompt: "R1(config)#", answers: ["end"] },
			{ prompt: "R1#", answers: ["sh|ow run|ning-config"] },
			{ prompt: "R1#", answers: ["cop|y run|ning-config sta|rtup-config", "wr|ite", "wr|ite mem|ory"] },
		],
	},
];

export const ROUTER_PASSWORD_LAB_GUIDE = {
	devices: ["1 Cisco router (R1)", "1 admin PC"],
	cabling: [
		"Console cable from the admin PC RS-232 port to the R1 Console port.",
		"Ethernet cable from the admin PC to R1 GigabitEthernet0/0 if you want to test Telnet connectivity.",
	],
	addressing: ["No IP addresses are required to complete the password configuration worksheet."],
	startingConfiguration: ["Start at the R1 user EXEC prompt with the enable, console, and VTY passwords unconfigured."],
	notes: ["A reachable interface address is required to test Telnet; the worksheet focuses on password configuration."],
};
