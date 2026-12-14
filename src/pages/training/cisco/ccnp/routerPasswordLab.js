export const ROUTER_PASSWORD_LAB_TASKS = [
	{
		title: "Task 1. Privileged mode passwords",
		rows: [
			{ prompt: "R1>", answers: ["en|able"] },
			{ prompt: "R1#", answers: ["co|nfigure t|erminal"] },
			{ prompt: "R1(config)#", answers: ["en|able pas|sword digitaltut"] },
			{ prompt: "R1(config)#", answers: ["en|able sec|ret digitaltutSecret"] },
		],
	},
	{
		title: "Task 2. Console password",
		rows: [
			{ prompt: "R1(config)#", answers: ["li|ne c|onsole 0"] },
			{ prompt: "R1(config-line)#", answers: ["pas|sword cisco"] },
			{ prompt: "R1(config-line)#", answers: ["logi|n"] },
			{ prompt: "R1(config-line)#", answers: ["ex|it"] },
		],
	},
	{
		title: "Task 3. VTY (Telnet) password",
		rows: [
			{ prompt: "R1(config)#", answers: ["li|ne v|ty 0 4"] },
			{ prompt: "R1(config-line)#", answers: ["pas|sword cisco"] },
			{ prompt: "R1(config-line)#", answers: ["logi|n"] },
			{ prompt: "R1(config-line)#", answers: ["ex|it"] },
		],
	},
	{
		title: "Task 4. Encrypt passwords",
		rows: [
			{ prompt: "R1(config)#", answers: ["ser|vice password-e|ncryption"] },
		],
	},
	{
		title: "Task 5. Verify and save",
		rows: [
			{ prompt: "R1(config)#", answers: ["en|d", "ex|it", "^z", "ctrl-z"] },
			{ prompt: "R1#", answers: ["sh|ow run|ning-config"] },
			{ prompt: "R1#", answers: ["cop|y run|ning-config star|tup-config", "wr|ite", "wr|ite mem|ory"] },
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
