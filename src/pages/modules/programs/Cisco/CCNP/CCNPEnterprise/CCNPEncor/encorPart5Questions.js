function createPart5Question(sourceQuestionNumber, type, prompt, answer, details) {
	return {
		sourceQuestionNumber,
		id: `ccnp-encor-part5-q${sourceQuestionNumber}`,
		type,
		prompt,
		...details,
		answer,
	};
}

export const CCNP_ENCOR_PART5_QUESTIONS = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part5-q1",
		"type": "single",
		"prompt": "How do the topology databases maintained by EIGRP and OSPF differ?",
		"options": [
			"OSPF records successor routes, while EIGRP records every available route.",
			"Both protocols organize their networks into areas.",
			"Both protocols use the same administrative distance.",
			"EIGRP tracks successor and feasible-successor routes, while OSPF's link-state database represents the network topology."
		],
		"answer": 3,
		"explanation": "EIGRP's topology table contains successor and feasible-successor routes. OSPF's link-state database records the topology learned from link-state advertisements."
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part5-q2",
		"type": "single",
		"prompt": "Which virtual MAC address is used by HSRP version 1 for group 41?",
		"options": [
			"00:00:0c:9f:f0:29",
			"00:05:0c:07:ac:41",
			"00:04:41:73:18:84",
			"00:00:0c:07:ac:29"
		],
		"answer": 3,
		"explanation": "HSRP version 1 uses the 0000.0C07.ACxx address range. Decimal group 41 is hexadecimal 29, producing 0000.0C07.AC29."
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part5-q3",
		"type": "single",
		"prompt": "Which component distinguishes a hosted Type 2 hypervisor from a Type 1 hypervisor?",
		"options": [
			"Guest memory",
			"Guest operating system",
			"Host operating system",
			"Host hardware"
		],
		"answer": 2,
		"explanation": "A Type 2 hypervisor runs on top of a host operating system. A Type 1 hypervisor runs directly on the hardware."
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part5-q4",
		"type": "single",
		"prompt": "What schedule is configured by this IP SLA operation?",
		"exhibit": "Switch(config-ip-sla)# udp-jitter 172.29.139.134 5000\nSwitch(config-ip-sla-jitter)# frequency 300\nSwitch(config-ip-sla-jitter)# exit\nSwitch(config)# ip sla schedule 5 start-time now life forever\nSwitch(config)# end",
		"exhibitLabel": "Configuration",
		"options": [
			"The operation runs 300 times per day.",
			"The operation runs 5,000 times per day.",
			"The operation repeats every five minutes.",
			"The operation starts daily at 3 a.m."
		],
		"answer": 2,
		"explanation": "The frequency is specified in seconds. A value of 300 schedules the operation to repeat every five minutes."
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part5-q5",
		"type": "single",
		"prompt": "Which command should be inserted as action 2.0 to run the backup Tcl script between the enable and end actions?",
		"exhibit": "event manager applet CONFIG_BACKUP\naction 1.0 cli command \"enable\"\naction 2.0 cli command <INSERT COMMAND>\naction 3.0 cli command \"end\"\naction 4.0 cli command \"exit\"\n\nThe Tcl script writes the running configuration to flash, copies the backup to a TFTP server, and removes its temporary file.",
		"exhibitLabel": "EEM applet",
		"options": [
			"\"write_backup.tcl tcl\"",
			"\"flash:write_backup.tcl\"",
			"\"write_backup.tcl\"",
			"\"tclsh flash:write_backup.tcl\""
		],
		"answer": 3,
		"explanation": "The EEM CLI action must invoke the Tcl interpreter with tclsh and the script path."
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part5-q6",
		"type": "multi",
		"prompt": "A router already has AAA and HTTPS configured. Which two additions enable RESTCONF access while providing the required local AAA login and exec authorization? (Choose two)",
		"exhibit": "aaa new-model\nusername admin privilege 15 secret <redacted>\nip http secure-server\nip http authentication aaa",
		"exhibitLabel": "Existing configuration",
		"options": [
			"aaa authentication login default local\n aaa authorization exec default local",
			"restconf",
			"username restconf privilege 0",
			"netconf-yang"
		],
		"answer": [
			0,
			1
		],
		"explanation": "Enable RESTCONF with the restconf command and configure the local AAA authentication and exec authorization methods used by the HTTPS service."
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part5-q7",
		"type": "single",
		"prompt": "Which mechanism supports stateless authentication and authorization for REST API requests?",
		"options": [
			"TLS certificate encryption",
			"API keys",
			"OAuth 2.0 access tokens",
			"Server-side sessions identified by cookies"
		],
		"answer": 2,
		"explanation": "A token can carry the information needed to authenticate each request without relying on server-side session state."
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part5-q8",
		"type": "single",
		"prompt": "A Python client requests BGP configuration through RESTCONF and receives the output shown. What is the most likely cause?",
		"exhibit": "HTTP Response: 404 Not Found",
		"exhibitLabel": "RESTCONF response",
		"exhibitImage": "/images/encor-part5/redrawn/q8.svg",
		"options": [
			"The BGP resource path in the request URL is invalid.",
			"RESTCONF is disabled on the device.",
			"The device has no BGP process.",
			"The HTTPS connection could not be established."
		],
		"answer": 0,
		"explanation": "A 404 response indicates that the requested resource was not found. In this case, the BGP resource identifier in the URL is incorrect."
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part5-q9",
		"type": "single",
		"prompt": "SW1 must configure HSRP for VLAN 1200. Its peer uses 172.12.0.254, the subnet's last usable address, as the virtual IP. Which command set is valid?",
		"options": [
			"interface vlan 1200\n ip address 172.12.0.2 255.255.255.0\n standby 1200 ip 172.12.0.254\n standby 1200 timers 5 15\n standby 1200 preempt",
			"interface vlan 1200\n ip address 172.12.0.2 255.255.255.0\n standby version 2\n standby 1200 ip 172.12.0.254\n standby 1200 preempt",
			"interface vlan 1200\n ip address 172.12.0.1 255.255.255.0\n standby 1200 ip 172.12.0.254\n standby 1200 timers 5 15\n standby 1200 preempt",
			"interface vlan 1200\n ip address 172.12.0.254 255.255.255.0\n standby version 2\n standby 1200 ip 172.12.0.2\n standby 1200 preempt"
		],
		"answer": 1,
		"explanation": "HSRP version 2 supports group numbers through 4095, including group 1200. The virtual IP must match the peer's 172.12.0.254 address."
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part5-q10",
		"type": "single",
		"prompt": "Which task is performed by Cisco Catalyst Center Assurance?",
		"options": [
			"Correlating and analyzing network data",
			"Onboarding devices and configuring them",
			"Managing software upgrades",
			"Configuring application policies"
		],
		"answer": 0,
		"explanation": "Assurance correlates and analyzes ingested network data to provide operational insights."
	},
	createPart5Question(11, "single", "In policy-based routing, what happens to traffic that matches a deny sequence in the route map?", 3, {
		options: [
			"A later route-map sequence must policy-route the traffic.",
			"The router sends the traffic to Null0.",
			"A later sequence must explicitly return the traffic to normal forwarding.",
			"The traffic is handled by the regular routing table.",
		],
		explanation: "A deny match in a PBR route map does not discard the packet; it falls back to normal routing.",
	}),
	createPart5Question(12, "single", "Which console-login configuration authenticates users through a RADIUS server and permits console authorization?", 0, {
		options: [
			"Enable AAA, use `group radius` for the default login method, and authorize console access.",
			"Use local login with a local username and authorize console access.",
			"Use local login only and omit console authorization.",
			"Use line authentication as the default method.",
		],
		explanation: "The default login method must reference the RADIUS group; the other configurations use local or line authentication.",
	}),
	createPart5Question(13, "single", "Which example is syntactically valid JSON?", 3, {
		options: [
			"[ \"class\": { \"name\": \"Reading 101\", \"location\": \"B-15\" } ]",
			"[ \"class\": { \"title\": \"Science\", \"grade\": \"11\", } ]",
			"\"Auto\": [ { \"type\": \"truck\", \"model\": \"1500\" } ]",
			"{ \"music\": [ { \"title\": \"A New Song\", \"genre\": \"Pop\", \"year\": \"2019\" } ] }",
		],
		explanation: "The final example is a JSON object whose property contains an array of objects. The other choices have malformed structure or omit the outer object.",
	}),
	createPart5Question(14, "single", "How is a TCAM entry structured compared with a MAC address-table entry?", 3, {
		options: [
			"Both store only an address and an aging timer.",
			"TCAM uses the ARP table, while the MAC table learns from outgoing frames.",
			"TCAM stores a source MAC and port; the MAC table stores a VLAN and source address.",
			"TCAM stores value, mask, and result; a MAC table maps a key such as a MAC address to a result such as a port.",
		],
		explanation: "TCAM entries contain value, mask, and result fields. MAC address-table lookups associate a learned MAC key with a port or VLAN.",
	}),
	createPart5Question(15, "single", "Which statement correctly compares the administrative distances of OSPF and external EIGRP routes?", 3, {
		options: [
			"OSPF is distance-vector and EIGRP is link-state.",
			"Both protocols use an administrative distance of 110.",
			"OSPF uses 170 and external EIGRP uses 110.",
			"OSPF uses 110 and external EIGRP uses 170.",
		],
		explanation: "The default administrative distance is 110 for OSPF and 170 for external EIGRP routes.",
	}),
	createPart5Question(16, "single", "When an existing active switch is re-elected after a new switch joins a StackWise stack, what does it do?", 3, {
		options: [
			"It pauses all traffic until the new member is manually configured.",
			"It clears the stack's MAC table and relearns every attached device.",
			"It removes all Layer 3 settings from the new member.",
			"It checks the new member's software and configuration and updates them to match the stack when needed.",
		],
		explanation: "The active switch checks the added member and synchronizes its software and configuration with the stack.",
	}),
	createPart5Question(17, "single", "Which AAA command authorizes locally validated users to run EXEC-level commands?", 0, {
		options: [
			"aaa authorization exec default local",
			"aaa authorization network default local",
			"aaa authentication exec default local",
			"aaa authentication network default local",
		],
		explanation: "The `authorization exec` method controls the user's EXEC shell; the other options target authentication or network authorization.",
	}),
	createPart5Question(18, "single", "What characteristic do Ansible and Chef share?", 0, {
		options: [
			"Both are commonly used to manage mutable infrastructure.",
			"Both use declarative configuration exclusively.",
			"Both require an agent on every managed host.",
			"Both rely on NETCONF as their transport.",
		],
		explanation: "Both tools can manage mutable systems. Ansible is typically agentless, while Chef uses agents.",
	}),
	createPart5Question(19, "single", "Which LISP function decapsulates tunneled traffic and delivers it to endpoints inside a site?", 1, {
		options: ["Map Resolver (MR)", "Egress Tunnel Router (ETR)", "Overlay Management Service (OMS)", "Ingress Tunnel Router (ITR)"],
		explanation: "An ETR decapsulates LISP traffic arriving for endpoints at its site.",
	}),
	createPart5Question(20, "single", "Which interface does SD-WAN Manager use to communicate with devices in the fabric?", 3, {
		options: ["IPsec", "Northbound API", "RESTCONF", "Southbound API"],
		explanation: "The southbound API is used for communication with network devices.",
	}),
	createPart5Question(21, "single", "What does this Python process do with XML access-list data?", 0, {
		exhibit: "from xmltodict import parse\n\naccess_lists = parse(xml_response)\nprint(access_lists)",
		exhibitImage: "/images/encor-part5/redrawn/q21.svg",
		exhibitLabel: "Python script",
		options: [
			"It converts access-list statements into a dictionary-like structure.",
			"It displays access-list statements as formatted CLI output.",
			"It pushes new access-list configuration to the router.",
			"It converts access-list statements into a human-readable report.",
		],
		explanation: "The XML-to-dictionary conversion produces structured data that can be accessed as a mapping.",
	}),
	createPart5Question(22, "multi", "Which two outcomes are associated with Cisco TrustSec? (Choose two)", [2, 3], {
		options: [
			"Malware protection for endpoint files",
			"End-to-end encryption of all application traffic",
			"Consistent network segmentation using logical groups",
			"Simpler management of network access policies",
			"Unknown-file analysis through sandboxing",
		],
		explanation: "TrustSec uses logical groupings to apply access policies consistently and simplifies secure-access provisioning.",
	}),
	createPart5Question(23, "multi", "Which two constructs can appear in a YANG data model? (Choose two)", [1, 3], {
		options: ["HTTP return codes", "RPC statements", "JSON schema", "Container statements", "XML schema"],
		explanation: "YANG models can define data containers and RPC operations.",
	}),
	createPart5Question(24, "single", "Which JSON object correctly represents an activity record?", 3, {
		options: [
			"[ \"plants\": { \"type\": annual, \"color\": yellow } ]",
			"[ \"subject\": { [ \"title\": \"Language\" ] } ]",
			"\"Stores\": [ { \"type\": \"retail\", \"location\": \"B27\" } ]",
			"{ \"activity\": [ { \"type\": \"golf\", \"level\": \"beginning\", \"session\": \"2024\" } ] }",
		],
		explanation: "The valid example has an outer object, quoted property names and values, and a correctly formed array.",
	}),
	createPart5Question(25, "single", "Which command makes Switch B the primary root for MST instance 1?", 2, {
		exhibit: "VLANs 10, 15, and 20 are mapped to MST instance 1.",
		exhibitImage: "/images/encor-part5/redrawn/q25.svg",
		exhibitLabel: "Topology details",
		options: [
			"SwitchB(config-mst)# instance 1 vlan 10,15,20",
			"SwitchB(config)# spanning-tree vlan 10,15,20 root primary",
			"SwitchB(config)# spanning-tree mst 1 root primary",
			"Set a lower spanning-tree port priority on every Switch B interface.",
		],
		explanation: "The MST root command is applied to the instance, rather than to a VLAN list.",
	}),
	createPart5Question(26, "single", "A RESTCONF script must configure GigabitEthernet2 but currently sends a GET request. Which change is required?", 3, {
		exhibit: "response = requests.get(\n    url=interface_url,\n    headers=headers,\n    data=json.dumps(interface_config),\n)",
		exhibitLabel: "Python RESTCONF request",
		options: [
			"Change the payload key to `Cisco-IOS-XE-native:GiagabitEthernet2`.",
			"Add an `interface` object inside the IP address payload.",
			"Replace the URL with a native interface collection URL without the interface name.",
			"Use the PATCH method to send the configuration update.",
		],
		explanation: "GET retrieves data. A RESTCONF configuration update uses PATCH with the resource payload.",
	}),
	createPart5Question(27, "single", "What programming style do Chef and Ansible have in common?", 1, {
		options: ["Declarative", "Procedural", "YAML-only", "Agentless"],
		explanation: "Both can use procedural instructions that describe the steps to reach the desired configuration.",
	}),
	createPart5Question(28, "single", "In the loop condition `while loop != 999:`, which value makes the condition false and exits the loop?", 3, {
		options: [
			"Any value less than or equal to 999",
			"Any value greater than or equal to 999",
			"Any value other than 999",
			"999",
		],
		explanation: "The not-equal expression becomes false only when `loop` is exactly 999.",
	}),
	createPart5Question(29, "single", "Only host 10.0.1.25 should reach a switch's HTTPS management service. Which approach restricts access to that host?", 1, {
		options: [
			"Use a standard ACL that denies 10.0.1.25 and apply a CoPP policy.",
			"Permit 10.0.1.25 in a standard ACL and apply it with `ip http access-class`.",
			"Use an extended ACL with CoPP and disable the HTTP server.",
			"Permit all hosts in an ACL and apply it to the VTY lines.",
		],
		explanation: "The HTTP access-class command uses a standard ACL to allow only the specified management source.",
	}),
	createPart5Question(30, "drag_drop", "Complete the EEM applet by placing the event timer, interface pattern, and match value in the blanks.", [0, 1, 2], {
		items: ["Timer event type", "GigabitEthernet interface pattern", "Regular-expression match result"],
		choices: ["watchdog", "(Gi...)", "1", "periodic", "(Fa...)"],
		exhibit: "event manager applet BLOCK_MAC\n event timer <BLANK 1> time 60\n action 02 cli command \"show mac address-table 0050.7966.6800\"\n action 04 regexp <BLANK 2> match Ports\n action 05 if $_regexp_result eq <BLANK 3>",
		exhibitImage: "/images/encor-part5/redrawn/q30.svg",
		exhibitLabel: "EEM applet",
		explanation: "The watchdog timer triggers repeatedly; the regular expression matches a GigabitEthernet interface, and a result of 1 indicates a match.",
	}),
	createPart5Question(31, "single", "Two switches have an EtherChannel, but Switch B is operating as a static access port instead of a trunk. Which change resolves the issue?", 0, {
		exhibit: "Switch A and Switch B use matching channel-group settings and allow VLAN 30. Both switchports are currently set to dynamic auto.",
		exhibitImage: "/images/encor-part5/redrawn/q31.svg",
		exhibitLabel: "Switchport status",
		options: [
			"Set the switchports on Switch B to dynamic desirable.",
			"Change Switch A's EtherChannel protocol to LACP.",
			"Change the allowed VLAN list on both switches.",
			"Set the EtherChannel protocol on Switch B to PAgP.",
		],
		explanation: "Two dynamic-auto ports do not negotiate a trunk. Dynamic desirable actively negotiates trunking.",
	}),
	createPart5Question(32, "single", "Which measure protects the confidentiality of data sent through a REST API?", 3, {
		options: [
			"Use POST instead of GET for every request.",
			"Encode the payload with Base64.",
			"Use digest authentication.",
			"Protect the HTTP connection with TLS.",
		],
		explanation: "TLS encrypts data in transit between the API client and server.",
	}),
	createPart5Question(33, "multi", "Which two capabilities distinguish next-generation firewalls from traditional firewalls? (Choose two)", [1, 4], {
		options: [
			"Network telemetry",
			"Intrusion prevention",
			"Stateful traffic inspection",
			"Remote-access VPN",
			"Application control",
		],
		explanation: "Next-generation firewalls add deep-packet inspection features such as intrusion prevention and application-level control.",
	}),
	createPart5Question(34, "single", "Which resource must a hypervisor allocate to its virtual machines?", 3, {
		options: ["Secure access", "IP address", "Bandwidth", "Processor"],
		explanation: "The hypervisor allocates compute resources, including processor capacity, to virtual machines.",
	}),
	createPart5Question(35, "single", "Which multicast-address statement correctly compares OSPF with EIGRP?", 1, {
		options: [
			"OSPF uses 224.0.0.10; EIGRP uses 224.0.0.5 and 224.0.0.6.",
			"OSPF uses 224.0.0.5 and 224.0.0.6; EIGRP uses 224.0.0.10.",
			"OSPF uses 224.0.0.9; EIGRP uses 224.0.0.5.",
			"OSPF and EIGRP both use 224.0.0.10.",
		],
		explanation: "OSPF uses 224.0.0.5 and 224.0.0.6; EIGRP uses 224.0.0.10.",
	}),
	createPart5Question(36, "single", "OSPF neighbors are not forming even though the network statement matches both links. Which command restores adjacency?", 1, {
		exhibit: "router ospf 1\n passive-interface default\n network 172.16.252.0 0.0.3.255 area 0",
		exhibitLabel: "OSPF configuration",
		options: [
			"router ospf 1\n no passive-interface GigabitEthernet5",
			"router ospf 1\n no passive-interface default",
			"router ospf 1\n network 172.16.252.0 0.0.0.255 area 0",
			"interface GigabitEthernet5\n no passive-interface",
		],
		explanation: "The passive-interface default setting prevents OSPF neighbor formation on all interfaces. Remove that default or selectively un-passive the links.",
	}),
	createPart5Question(37, "single", "Which multicast mode floods traffic and then prunes branches with no interested receivers?", 1, {
		options: ["IGMPv3", "PIM dense mode", "PIM sparse mode", "IGMPv2"],
		explanation: "PIM dense mode initially floods multicast traffic; downstream routers send prune messages when they have no interested receivers.",
	}),
	createPart5Question(38, "drag_drop", "Match each Cisco SD-Access fabric role to its function.", [0, 1, 2], {
		exhibitImage: "/images/encor-part5/redrawn/q38.svg",
		items: [
			"Control-plane node",
			"Border node",
			"Edge node",
		],
		choices: [
			"Maintains endpoint-ID to location mappings",
			"Connects the fabric to external Layer 3 networks",
			"Connects wired endpoints to the fabric",
			"Provides wireless-controller services for APs and wireless endpoints",
		],
		dragDropMode: "items-to-choices",
		dragDropAllowChoiceReuse: false,
		explanation: "The control-plane node maintains endpoint mappings, border nodes connect external Layer 3 networks, and edge nodes provide wired endpoint attachment.",
	}),
	createPart5Question(39, "drag_drop", "Complete the route-map command sequence used to set a policy-based routing next hop.", [0, 1, 2, 3], {
		items: ["Route-map action", "Action keyword", "Next-hop keyword", "Next-hop address"],
		choices: ["permit", "set", "ip next-hop", "192.0.2.1", "deny", "match"],
		exhibit: "route-map PBR <BLANK 1> 10\n match ip address 101\n <BLANK 2> <BLANK 3> <BLANK 4>",
		exhibitImage: "/images/encor-part5/redrawn/q39.svg",
		exhibitLabel: "Route-map configuration",
		explanation: "A PBR route-map sequence permits the traffic, then uses `set ip next-hop` to select the next-hop address.",
	}),
	createPart5Question(40, "single", "Which statement correctly contrasts Chef and Ansible?", 0, {
		options: [
			"Chef uses agents and cookbooks; Ansible is agentless and uses playbooks.",
			"Chef is agentless and uses playbooks; Ansible requires agents and cookbooks.",
			"Both require agents and use cookbooks.",
			"Chef uses NETCONF, while Ansible uses REST only.",
		],
		explanation: "Chef commonly uses agents and Ruby cookbooks. Ansible is typically agentless and organizes automation in playbooks.",
	}),
	createPart5Question(41, "single", "OSPF neighbors reach the exchange state but fail because one router reports a smaller interface MTU. What is the cause?", 2, {
		exhibit: "OSPF-1 ADJ Gi0/0: Rcv DBD from 10.2.2.2 mtu 1400 state EXCHANGE\nOSPF-1 ADJ Gi0/0: Nbr 10.2.2.2 has smaller interface MTU",
		exhibitLabel: "OSPF log",
		options: ["Hello packets are failing.", "The routers disagree on DR/BDR selection.", "The interface MTUs do not match.", "The OSPF network types are incompatible."],
		explanation: "The neighbor log explicitly reports that the peer has a smaller interface MTU.",
	}),
	createPart5Question(42, "single", "Only administrators from 192.168.1.0/24 should access VTY lines, and clear-text remote access must be disabled. Which configuration meets both requirements?", 0, {
		exhibit: "line vty 0 4\n login local\nline vty 5 15\n login local",
		exhibitLabel: "Existing VTY configuration",
		options: [
			"access-list 1 permit 192.168.1.0 0.0.0.255\nline vty 0 15\n access-class 1 in\n transport input ssh",
			"access-list 1 permit 192.168.1.0 0.0.0.255\nline vty 0 15\n access-class 1 in\n transport input none",
			"access-list 1 permit 192.168.1.0 255.255.255.0\nline vty 0 15\n access-class 1 in\n transport input telnet",
			"access-list 1 permit 192.168.1.0 0.0.0.255\nline vty 0 15\n access-class 1 in\n transport input telnet ssh",
		],
		explanation: "The standard ACL permits only the /24 source range, and `transport input ssh` disables clear-text Telnet access.",
	}),
	createPart5Question(43, "single", "What advantage does TCAM provide over CAM for IP forwarding lookups?", 3, {
		options: [
			"TCAM uses exact matches while CAM performs longest-prefix matching.",
			"TCAM performs lookups in a software CPU.",
			"TCAM uses less expensive memory than CAM.",
			"TCAM supports masked matching, while CAM compares exact values.",
		],
		explanation: "TCAM uses value, mask, and result fields and can match don't-care bits; CAM performs exact-match lookups.",
	}),
	createPart5Question(44, "single", "What does modularity mean in network design?", 0, {
		options: [
			"Building self-contained network sections that can be repeated.",
			"Automatically repairing every outage.",
			"Combining all network services into one layer.",
			"Preventing a network from being expanded.",
		],
		explanation: "Modular designs use repeatable, self-contained blocks to make deployments consistent and scalable.",
	}),
	createPart5Question(45, "single", "How is traffic handled for fabric-enabled wireless in Cisco SD-Access?", 0, {
		options: [
			"Control traffic uses CAPWAP to the WLC; client data travels from the AP to the fabric edge over VXLAN.",
			"Both control and client data use CAPWAP tunnels to the WLC.",
			"Both control and client data use VXLAN tunnels to the WLC.",
			"Control traffic uses VXLAN to the WLC; client data uses CAPWAP to the WLC.",
		],
		explanation: "The wireless control plane uses CAPWAP to the WLC, while the data plane is tunneled from the AP to the fabric edge using VXLAN.",
	}),
	createPart5Question(46, "drag_drop", "Classify each routing-table characteristic as RIB or FIB.", [1, 1, 0, 0], {
		exhibitImage: "/images/encor-part5/redrawn/q46.svg",
		items: [
			"Operates in the data plane",
			"Installed on a line card for forwarding",
			"Derived from routing-protocol information",
			"Operates in the control plane",
		],
		choices: ["FIB", "RIB"],
		dragDropMode: "items-to-choices",
		dragDropAllowChoiceReuse: true,
		explanation: "The RIB is built from routing sources in the control plane. The FIB is derived from the RIB and supports data-plane forwarding.",
	}),
	createPart5Question(47, "drag_drop", "Match each VXLAN term to its definition.", [0, 2, 1, 3], {
		items: [
			"VNID",
			"NVE",
			"VTEP",
			"VXLAN",
		],
		choices: [
			"A 24-bit identifier for a broadcast domain",
			"Performs encapsulation and decapsulation",
			"Logical interface where encapsulation and decapsulation occur",
			"Provides extensible Layer 2 services across an overlay",
		],
		dragDropMode: "items-to-choices",
		explanation: "VNID identifies a VXLAN segment, VTEPs encapsulate and decapsulate, and the NVE is the logical interface that performs those operations.",
	}),
	createPart5Question(48, "drag_drop", "Put the NTP client authentication tasks in the required configuration order.", [1, 3, 0, 2], {
		exhibitImage: "/images/encor-part5/redrawn/q48.svg",
		items: [
			"Set the NTP server address and key number",
			"Enable NTP authentication",
			"Configure and trust an authentication key",
			"Enable NTP client mode",
		],
		choices: ["Step 1", "Step 2", "Step 3", "Step 4"],
		dragDropMode: "items-to-choices",
		matchStyle: "assign",
		explanation: "Configure and trust the key first, define the server and key, enable client mode, then enable authentication.",
	}),
	createPart5Question(49, "multi", "Which two device families are listed as supported Cisco Catalyst SD-WAN edge platforms? (Choose two)", [1, 4], {
		options: ["ISR 2900", "ASR 1000", "ASR 9000", "FTD 1120", "IR8300"],
		explanation: "The supported platform list includes ASR 1000 routers and IR8300 rugged routers.",
	}),
	createPart5Question(50, "single", "Which JSON collection represents river details with valid syntax?", 2, {
		options: [
			"[ \"Sessions\": { \"title\": \"Writing 201\", \"grade\": \"11\", } ]",
			"\"paint\": [ { \"type\": \"indoor\", \"color\": \"white\" } ]",
			"{ \"river\": [ { \"name\": \"Mississippi\", \"state\": \"Louisiana\", \"ranking\": \"13\" } ] }",
			"{ \"file\": [ \"name\": \"File_4782\", \"location\": \"User_files\", ] }",
		],
		explanation: "The river example is a valid object containing an array of objects. The other choices have invalid outer structures or trailing/mismatched syntax.",
	}),
	createPart5Question(51, "single", "What does a client receive after authenticating to Catalyst Center for use in subsequent API requests?", 0, {
		options: ["An authentication token", "A client X.509 certificate", "A session cookie", "A username and password"],
		explanation: "Catalyst Center returns an authentication token that the client includes in later API calls.",
	}),
	createPart5Question(52, "single", "How does the SD-Access control plane reduce the routing burden?", 1, {
		options: [
			"It removes the need for any routing adjacencies.",
			"It separates endpoint identifiers from routing locators, reducing the routes carried in the fabric.",
			"It requires every router to query every route on the map server.",
			"It distributes complete endpoint routes to every underlay router.",
		],
		explanation: "Separating EIDs from RLOCs lets the underlay route to locators instead of carrying a route for each endpoint.",
	}),
	createPart5Question(53, "single", "Which command enables PAT using the configured pool named cisco?", 1, {
		exhibit: "ip nat pool cisco 193.64.64.1 193.64.64.15 netmask 255.255.255.240\ninterface g0/0/0\n ip nat inside\ninterface serial0/0/0\n ip nat outside",
		exhibitImage: "/images/encor-part5/redrawn/q53.svg",
		exhibitLabel: "NAT configuration",
		options: [
			"ip nat inside source static 172.16.1.1 172.16.1.2",
			"ip nat inside source list 1 pool cisco overload",
			"ip nat inside source static 172.16.1.1 193.64.64.1",
			"ip nat inside source list 1 pool cisco",
		],
		explanation: "The `overload` keyword allows multiple inside local addresses to share the pool's translated address space using ports.",
	}),
	createPart5Question(54, "single", "Which responsibility belongs to Cisco SD-WAN Manager?", 3, {
		options: [
			"Establishing IPsec tunnels with edge routers",
			"Running BFD sessions to test link availability",
			"Making the forwarding decision for each data packet",
			"Orchestrating remote software upgrades for SD-WAN devices",
		],
		explanation: "SD-WAN Manager provides centralized management, including remote software upgrades for fabric devices.",
	}),
	createPart5Question(55, "single", "Why are stateless REST API calls useful in cloud environments?", 2, {
		options: [
			"They automatically decode every URL.",
			"They rely on server-stored session state.",
			"They simplify redeployment and scaling.",
			"They make HTTPS unnecessary.",
		],
		explanation: "Because each request carries its own context, stateless services are easier to redeploy and scale horizontally.",
	}),
	createPart5Question(56, "single", "What can MACsec protect on a multilayer LAN?", 1, {
		options: [
			"Application traffic from a host across the Internet",
			"Layer 2 links between switches",
			"Layer 3 routed links between switches",
			"Switch ports without requiring 802.1X",
		],
		explanation: "MACsec is a Layer 2 encryption technology that can secure Ethernet links, including switch trunks.",
	}),
	createPart5Question(57, "drag_drop", "Match each automation characteristic to Chef or SaltStack.", [0, 0, 1, 1], {
		exhibitImage: "/images/encor-part5/redrawn/q57.svg",
		items: [
			"Uses Ruby",
			"Uses an agent-to-primary pull relationship",
			"Can use primary-to-agent push",
			"Uses YAML extensively",
		],
		choices: ["Chef", "SaltStack"],
		dragDropMode: "items-to-choices",
		dragDropAllowChoiceReuse: true,
		explanation: "Chef recipes use Ruby and normally pull updates through agents. SaltStack commonly uses YAML and supports master-to-minion commands.",
	}),
	createPart5Question(58, "single", "Which interface is the Catalyst Center integration API?", 1, {
		options: [
			"A southbound consumer-facing API for discovering and configuring network devices",
			"A westbound interface for exchanging data with systems such as ITSM and IPAM",
			"An interface between the controller and network devices",
			"A northbound consumer-facing API for network discovery",
		],
		explanation: "The integration API is the westbound interface used to exchange information with external enterprise systems.",
	}),
	createPart5Question(59, "single", "Which set lists the main Cisco TrustSec components?", 1, {
		options: [
			"Cisco ISE and enterprise directory services",
			"Cisco ISE, network switches, firewalls, and routers",
			"Cisco ISE and TACACS+ only",
			"Cisco ASA and Firepower Threat Defense",
		],
		explanation: "TrustSec uses ISE to provision identity-based policy to network infrastructure such as switches, routers, and firewalls.",
	}),
	createPart5Question(60, "drag_drop", "Complete the Python script that reads device entries until interrupted, then updates a JSON file.", [0, 1, 2, 3, 4], {
		items: ["JSON module import", "Input loop", "Keyboard interrupt handler", "Open the data file", "Close the file"],
		choices: ["import json", "while True:", "except KeyboardInterrupt:", "File = open", "File.close()", "pass"],
		exhibit: "import <BLANK 1>\n\ntry:\n    <BLANK 2>\n        # collect a device entry\n        pass\n<BLANK 3>:\n    File = <BLANK 4>(\"devicesData.json\", \"w\")\n    # write the updated JSON data\n    <BLANK 5>",
		exhibitImage: "/images/encor-part5/redrawn/q60.svg",
		exhibitLabel: "Python script",
		explanation: "The script imports JSON support, loops for input, handles KeyboardInterrupt, opens the file, and closes it after writing.",
	}),
	createPart5Question(61, "single", "A Catalyst Center REST API request returns HTTP status 504. What does this indicate?", 0, {
		options: [
			"The gateway did not receive a timely response from an upstream service.",
			"The authenticated user lacks permission for the endpoint.",
			"The username or password is invalid.",
			"The web server is unavailable.",
		],
		explanation: "HTTP 504 Gateway Timeout means a server acting as a gateway did not receive a timely upstream response.",
	}),
	createPart5Question(62, "multi", "Which two protocols can modify device configuration using YANG data models? (Choose two)", [3, 4], {
		options: ["CMIP", "CLI", "SNMP", "RESTCONF", "NETCONF"],
		explanation: "RESTCONF and NETCONF are designed to operate on structured configuration modeled with YANG.",
	}),
	createPart5Question(63, "single", "Which first-hop redundancy protocol provides gateway load balancing with minimal per-host configuration?", 0, {
		options: ["GLBP", "HSRP version 2", "VRRP", "HSRP version 1"],
		explanation: "GLBP can distribute hosts across multiple active gateways while providing a virtual default gateway.",
	}),
	createPart5Question(64, "drag_drop", "Match each automation characteristic to Puppet or Chef.", [0, 0, 1], {
		exhibitImage: "/images/encor-part5/redrawn/q64.svg",
		items: [
			"Uses a proprietary configuration language inspired by Ruby",
			"Supports multi-primary high availability in Puppet Enterprise",
			"Uses Ruby syntax for recipes and cookbooks",
		],
		choices: ["Puppet", "Chef"],
		dragDropMode: "items-to-choices",
		dragDropAllowChoiceReuse: true,
		explanation: "Puppet uses its own DSL and supports multi-primary architecture. Chef recipes and cookbooks are written in Ruby.",
	}),
	createPart5Question(65, "single", "What does the HSRP SSO feature allow IOS to detect?", 2, {
		options: [
			"A reduction in routing-table update time",
			"MD5 authentication for the HSRP group",
			"An installed standby route processor in an SSO system",
			"A priority decrease when the active router fails",
		],
		explanation: "HSRP SSO allows the HSRP subsystem to detect a standby route processor and preserve forwarding during a switchover.",
	}),
	createPart5Question(66, "single", "Which EEM applet action writes text directly to the active console for a synchronous event?", 2, {
		options: [
			"action 1.0 gets \"message\"",
			"action 1.0 syslog priority direct msg \"message\"",
			"action 1.0 puts \"message\"",
			"action 1.0 string \"message\"",
		],
		explanation: "The EEM `action puts` command writes output directly to the local terminal for synchronous events.",
	}),
	createPart5Question(67, "drag_drop", "Match each Cisco security solution to its primary function.", [0, 1, 2, 3, 4], {
		items: [
			"Secure Network Analytics",
			"Secure Email Gateway",
			"Secure Endpoint",
			"Umbrella",
			"Firepower Threat Defense",
		],
		choices: [
			"Analyzes network flows for security events",
			"Protects against email-delivered threats",
			"Provides malware protection on endpoints",
			"Blocks malicious destinations using DNS",
			"Provides firewall, IDS, and IPS capabilities",
		],
		answer: [0, 1, 2, 3, 4],
		dragDropMode: "items-to-choices",
		matchStyle: "assign",
		explanation: "The five products provide flow analytics, email security, endpoint malware protection, DNS security, and network firewall/IPS functions respectively.",
	}),
	createPart5Question(68, "single", "Which JSON object correctly nests a switch's name and interface list?", 2, {
		options: [
			"{ \"switch\": \"name\": \"dist1\", \"interfaces\": [\"gig1\", \"gig2\"] }",
			"{ 'switch': { 'name': 'dist1', 'interfaces': ['gig1', 'gig2'] } }",
			"{ \"switch\": { \"name\": \"dist1\", \"interfaces\": [\"gig1\", \"gig2\", \"gig3\"] } }",
			"{ /\"switch/\": { /\"name/\": \"dist1\" } }",
		],
		explanation: "JSON requires double-quoted property names and values, with nested properties grouped inside an object.",
	}),
	createPart5Question(69, "single", "Which Cisco SD-Access nodes need VXLAN encapsulation support to connect the fabric to external networks?", 0, {
		options: ["Border nodes", "Core nodes", "Distribution nodes", "Aggregation nodes"],
		explanation: "Border nodes connect the fabric to external networks and carry VXLAN-encapsulated traffic across the fabric boundary.",
	}),
	createPart5Question(70, "single", "On which plane does the Cisco SD-WAN Validator operate?", 3, {
		options: ["Management plane", "Control plane", "Data plane", "Orchestration plane"],
		explanation: "The Validator (formerly vBond) authenticates and authorizes components as they join the overlay, which is an orchestration-plane function.",
	}),
	createPart5Question(71, "single", "R1's HSRP priority drops when its serial interface fails. What must be configured on R2 so it can take over?", 3, {
		exhibit: "R1: standby 100 priority 105\nR1: standby 100 preempt\nR1: standby 100 track 26\nR2: standby 100 ip 209.165.201.30\nR2: standby 100 track 26",
		exhibitImage: "/images/encor-part5/redrawn/q71.svg",
		exhibitLabel: "HSRP configuration",
		options: [
			"R1# no standby 100 track 26",
			"R2# no standby 100 track 26",
			"R2# standby 100 priority 100",
			"R2# standby 100 preempt",
		],
		explanation: "R2 needs preemption enabled so it can become active when R1's tracked priority falls below R2's priority.",
	}),
	createPart5Question(72, "single", "A Python variable is created with curly braces containing key-value pairs. What does `type(variable)` return?", 2, {
		exhibit: "customer1 = {\n    \"inventory\": {\n        \"device\": [{\"hostname\": \"asr9k-01\", \"vendor\": \"Cisco\"}]\n    }\n}",
		exhibitLabel: "Python variable",
		options: ["list", "str", "dict", "tuple"],
		explanation: "A brace-delimited set of key-value pairs creates a Python dictionary, whose type name is `dict`.",
	}),
	createPart5Question(73, "single", "In Catalyst Center inventory, what does an OUTDATED software-image status indicate?", 2, {
		options: [
			"A newer version is available from Cisco's public download site.",
			"The image type is incompatible with the device hardware.",
			"The device is not running the selected Golden Image for its device type.",
			"A newer version is available from Catalyst Center.",
		],
		explanation: "OUTDATED means a Golden Image is defined for the device type and the device is not running that standardized image.",
	}),
	createPart5Question(74, "single", "Which Python snippet serializes the Devices object directly into a JSON file?", 1, {
		exhibit: "import json\nDevices = {\"Switches\": [{\"name\": \"AccSw1\"}], \"Routers\": {\"CE1\": {\"ip\": \"2001:db8::1\"}}}",
		exhibitLabel: "Python data",
		options: [
			"with open(\"devices.json\", \"w\") as OutFile:\n    Devices = json.load(OutFile)",
			"OutFile = open(\"devices.json\", \"w\")\njson.dump(Devices, OutFile)\nOutFile.close()",
			"with open(\"devices.json\", \"w\") as OutFile:\n    json.dumps(Devices)",
			"OutFile = open(\"devices.json\", \"w\")\nOutFile.write(str(Devices))\nOutFile.close()",
		],
		explanation: "`json.dump` serializes a Python object and writes the JSON result to the open file.",
	}),
	createPart5Question(75, "single", "Which statement describes VXLAN encapsulation?", 2, {
		options: [
			"It uses TCP as its transport protocol.",
			"It has a 12-byte VXLAN header.",
			"It encapsulates Ethernet frames in UDP.",
			"It requires a Layer 2 underlay for the overlay.",
		],
		explanation: "VXLAN uses MAC-in-UDP encapsulation over an IP underlay.",
	}),
	createPart5Question(76, "single", "Which statement describes VRRP?", 2, {
		options: [
			"It inherently load-balances all gateways.",
			"It guarantees symmetric traffic paths.",
			"It provides redundancy using a virtual IP and virtual MAC address.",
			"It is a Cisco-proprietary protocol.",
		],
		explanation: "VRRP provides first-hop redundancy through a virtual router IP address and virtual MAC address.",
	}),
	createPart5Question(77, "drag_drop", "Classify each characteristic as configuration management or orchestration.", [0, 0, 1, 1], {
		exhibitImage: "/images/encor-part5/redrawn/q77.svg",
		items: [
			"Works with mutable infrastructure",
			"Deploys and configures applications or software",
			"Works with immutable infrastructure",
			"Deploys server instances",
		],
		choices: ["Configuration management tools", "Orchestration tools"],
		dragDropMode: "items-to-choices",
		dragDropAllowChoiceReuse: true,
		explanation: "Configuration-management tools maintain mutable systems; orchestration tools manage the lifecycle of infrastructure instances, often as immutable resources.",
	}),
	createPart5Question(78, "single", "What happens to traditional campus clients connected through a Layer 2 border node in Cisco SD-Access?", 1, {
		options: [
			"They must be renumbered to use an address pool inside the fabric.",
			"They are treated as fabric clients for the associated VLAN segment.",
			"They can connect only through Layer 3 routing.",
			"They require a fabric intermediate node between the networks.",
		],
		explanation: "A Layer 2 border node extends the VLAN segment so traditional campus clients are seen as fabric clients.",
	}),
];
