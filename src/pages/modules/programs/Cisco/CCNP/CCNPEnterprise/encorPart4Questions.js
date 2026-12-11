export const CCNP_ENCOR_PART4_QUESTIONS = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part4-q1",
		"prompt": "What is the function of an RP in a PIM-SM network?",
		"type": "single",
		"options": [
			"to provide routing to the PIM leaf routers",
			"to track sources and receivers on the shared distribution tree",
			"to connect multicast sources with receivers",
			"to automate the distribution of group-to rendezvous point mappings"
		],
		"answer": 2,
		"explanation": "The concept of joining the rendezvous point (RP) is called the RPT (Root Path Tree) or shared distribution tree. The RP is the root of our tree which decides where to forward multicast traffic to. Each multicast group might have different sources and receivers so we might have different RPTs in our network. An RP acts as the meeting place for sources and receivers of multicast data. In a PIM-SM network, sources must send their traffic to the RP. This traffic is then forwarded to receivers down a shared distribution tree"
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part4-q2",
		"prompt": "Drag and drop the characteristics of Cisco SD-WAN from the left onto the right. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"manual secure tunnel configuration",
			"uses unique per-device feature templates",
			"centralized distribution of policies throughout the network",
			"operates over DTLS/TLS authenticated and secured tunnels",
			"control-plane connections between routers",
			"provides flexibility and scalability through a hub-and-spoke architecture"
		],
		"choices": [
			"Cisco SD-WAN characteristic",
			"Not used"
		],
		"answer": [
			1,
			0,
			0,
			0,
			1,
			1
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true,
		"explanation": "Cisco SD-WAN uses unique per-device feature templates, centralized policy distribution, and DTLS/TLS-secured tunnels. Manual secure tunnel configuration, router-to-router control-plane connections, and hub-and-spoke flexibility are not selected characteristics."
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part4-q3",
		"prompt": "An engineer must verify the operational status of ISP 1 by testing the IP reachability of the ISP1 DNS server every 10 seconds. If the DNS server is not reachable from the CPE through the Gi0/0 interface, then the test should fail. Which two configuration sets must be used to accomplish this task? (Choose two)",
		"type": "multi",
		"options": [
			"ip sla 1 icmp-echo 198.51.100.252 frequency 10\nip sla schedule 1 life forever start-time now",
			"ip route 198.51.100.252 255.255.255.255 198.51.100.1",
			"ip route 0.0.0.0 255.255.255.255 198.51.100.1\nip route 0.0.0.0 255.255.255.255 203.0.113.1",
			"ip sla 1 dns www.cisco.com name-server 198.51.100.252 frequency 10\nip sla schedule 1 life forever start-time now",
			"ip route 0.0.0.0 0.0.0.0 198.51.100.1\nip route 0.0.0.0 0.0.0.0 203.0.113.1"
		],
		"answer": [
			0,
			1
		],
		"exhibitImage": "/images/encor-part4/redrawn/q3.svg"
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part4-q4",
		"prompt": "What is output by this code?",
		"type": "single",
		"options": [
			"4 5 6 7",
			"8 7 6 5",
			"-4 -5 -6 -7",
			"-1 -2 -3 -4"
		],
		"answer": 1,
		"explanation": "This Python code uses a while loop to print the value of the variable count while it is greater than 4. The line count -= 1 is equivalent to count = count - 1 which decrements the value of count by 1 in each iteration of the loop.",
		"exhibit": "count = 8\nwhile count > 4\nprint(count)\ncount -= 1",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part4-q5",
		"prompt": "Which action automatically enables privilege exec mode when logging in via SSH?",
		"type": "single",
		"options": [
			"Configure user “cisco” with privilege level 15.",
			"Configure privilege level 15 under the line configuration.",
			"Configure a password under the line configuration.",
			"Configure the enable secret to be the same as the secret for user “Cisco”."
		],
		"answer": 0,
		"explanation": "Answer D is the best choice as setting the current “cisco” username in the local database to privilege level 15 will set this user to highest privilege level. Although answer C is also correct but it also sets the default level for all users on that line, which is not as secure or flexible as per-user configuration.",
		"exhibit": "Router#show running-config | section line vty\nline vty 0 4\nlogin local\nline vty 5 15\nlogin local\n!\nRouter#show running-config | include username\nusername cisco secret 5 $1ScM67$v7NQK0g2BGit77x88U1/00",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part4-q6",
		"prompt": "What is the recommended MTU size for a Cisco SD-Access Fabric?",
		"type": "single",
		"options": [
			"17914",
			"1500",
			"4464",
			"9100"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part4-q7",
		"prompt": "R1 and R2 are on the same VLAN. VRRP is configured between the two routers. What is the cause of the VRRP error?",
		"type": "single",
		"options": [
			"R1 is configured with VIP 10.18.0.2 on VRRP group 1 and R2 is configured with VIP 10.18.0.1 on VRRP group 1.",
			"R1 is configured with VIP 10.18.0.2 on VRRP group 1 and R2 is configured with VIP 10.18.0.2 on VRRP group 1.",
			"R1 is configured with VIP 10.18.0.1 on VRRP group 1 and R2 is configured with VIP 10.18.0.2 on VRRP group 1.",
			"R1 is configured with VIP 10.18.0.1 on VRRP group 1 and R2 is configured with VIP 10.18.0.2 on VRRP group 0."
		],
		"answer": 2,
		"explanation": "The debug on R1 said “… different from ours 10.18.0.1” which means R1 is configured with VIP 10.18.0.1 on group 1 -> Answer D is correct.",
		"exhibitImage": "/images/encor-part4/redrawn/q7.svg",
		"exhibit": "R1# debug vrrp error\n00:15:30: %IP-4-DUPADDR: Duplicate address 10.18.0.2 on Ethernet1/0, sourced\nby 0000.5e00.0101\nJune 12 8:41:54.447: VRRP: Grp 1 Advertisement Primary address 10.18.0.2\ndifferent from ours 10.18.0.1\nJune 12 8:41:57.443: VRRP: Grp 1 Advertisement Primary address 10.18.0.2\ndifferent from ours 10.18.0.1\nJune 12 8:42:00.443: VRRP: Grp 1 Advertisement Primary address 10.18.0.2\ndifferent from ours 10.18.0.1",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part4-q8",
		"prompt": "Which JSON script is properly formatted?",
		"type": "single",
		"options": [
			"{ \"class\": [ { \"title\":\"Cooking 101\", \"type\":\"elective\", \"session\":\"fair\" } ] }",
			"{ \"plants\": [ \"name\":\"Fern\", \"color\":\"green\", \"type\":\"indoor\", ] }",
			"[ \"class\": { [ \"title\":\"History\", \"grade\":\"5\", \"location\":\" Site 2\" } ] ]",
			"\"student\":[ { \"grade\":\"9\", \"ID\":\"7460059362\", \"type\":\"on-line\" }]"
		],
		"answer": 0,
		"explanation": "JSON script always starts with {, not [ so only Option A & Option B are correct. But in Option B the last key/value pair should not have the comma (“type”:”indoor”,) -> Option B is not correct. -> Only Option A is correct."
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part4-q9",
		"prompt": "Drag and drop the characteristics from the left onto the corresponding switching architectures on the right.",
		"type": "drag_drop",
		"items": [
			"It is built directly from the routing table",
			"It is known as an IP routing table",
			"It is built from information obtained from dynamic routing protocols and connected and static routes",
			"Each routing protocol has its own information base"
		],
		"choices": [
			"RIB",
			"FIB"
		],
		"answer": [
			1,
			0,
			0,
			0
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true,
		"explanation": "Each routing protocol like OSPF, EIGRP has its own Routing information base (RIB) and they select their best candidates to try to install to global RIB so that it can then be selected for forwarding. In order to view the RIB table, use the command “show ip ospf database” for OSPF, “show ip eigrp topology” for EIGRP or “show ip bgp” for BGP. To view the Forwarding Information Base (FIB), use the “show ip cef” command. RIB is in Control plane while FIB is in Data plane. The Forwarding Information Base (FIB) contains destination reachability information as well as next hop information. This information is then used by the router to make forwarding decisions. The FIB allows for very efficient and easy lookups. Below is an example of the FIB table: The FIB maintains next-hop address information based on the information in the IP routing table (RIB). In other words, FIB is a mirror copy of RIB. RIB is in Control plane (and it is not used for forwarding) while FIB is in Data plane (and it is used for forwarding)."
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part4-q10",
		"prompt": "Drag and drop the code snippets from the bottom onto the blanks in the PHP script to convert a PHP array into JSON format. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3",
			"Blank 4"
		],
		"choices": [
			"$encodedJSON",
			"$inputArray = array",
			"json_decode",
			"$inputArray",
			"json_encode"
		],
		"answer": [
			1,
			4,
			3,
			0
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"exhibit": "<?php\n<BLANK 1> (\n    \"Listed devices\" => array(\n        \"Site\" => \"Backbone\",\n        \"data\" => array(\"IP\" => \"192.168.1.2\", \"Hostname\" => \"SW - Core01\", \"Status\" => \"Active\")\n    )\n);\n$encodedJSON = <BLANK 2>(<BLANK 3>, JSON_PRETTY_PRINT);\nprint(<BLANK 4>);\n?>",
		"exhibitLabel": "PHP script",
		"explanation": "The json_encode() function is used to encode a value to JSON format."
	},
	{
		"sourceQuestionNumber": 11,
		"id": "ccnp-encor-part4-q11",
		"prompt": "What is the function of Cisco Catalyst Center in a Cisco SD-Access deployment?",
		"type": "single",
		"options": [
			"It is responsible for the design, management, deployment, provisioning, and assurance of the fabric network devices",
			"It provides integration and automation for all nonfabric nodes and their fabric counterparts",
			"It possesses information about all endpoints, nodes, and external networks related to the fabric",
			"It is responsible for routing decisions inside the fabric"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 12,
		"id": "ccnp-encor-part4-q12",
		"prompt": "Which Cisco Catalyst Center Assurance feature verifies host reachability?",
		"type": "single",
		"options": [
			"path trace",
			"application experience",
			"detail information",
			"network time travel"
		],
		"answer": 0,
		"explanation": "When you initiate a path trace, the Cisco DNA Center controller reviews and collects network topology and routing data from the discovered devices. It then uses this data to calculate a path between the two hosts or Layer 3 interfaces, and displays the path in a path trace topology. The topology includes the path direction and the devices along the path, including their IP addresses."
	},
	{
		"sourceQuestionNumber": 13,
		"id": "ccnp-encor-part4-q13",
		"prompt": "A company plans to implement intent-based networking in its campus infrastructure. Which design facilitates a migration from a traditional campus design to a programmable fabric design?",
		"type": "single",
		"options": [
			"Layer 2 access",
			"two-tier",
			"routed access",
			"three-tier"
		],
		"answer": 2,
		"explanation": "An example of a Layer 3 Routed Access Design is shown below: In a traditional campus design, the access layer is typically implemented using a Layer 2 switch with VLANs, and the distribution layer performs the routing between VLANs. In contrast, a programmable fabric design uses a routed access layer, where each access switch has an IP address and performs routing locally, eliminating the need for a separate distribution layer. By implementing a routed access design, the company can gradually migrate from a traditional campus design to a programmable fabric design. The Layer 2 access and two-tier designs are both traditional campus designs and do not facilitate the migration to a programmable fabric design. The three-tier design includes a distribution layer, which is not needed in a programmable fabric design with routed access."
	},
	{
		"sourceQuestionNumber": 14,
		"id": "ccnp-encor-part4-q14",
		"prompt": "An engineer must prevent VLAN 20 routes from appearing in the routing table of Switch-1. Which command set must be applied?",
		"type": "single",
		"options": [
			"On Switch-2:\nrouter ospf 1\n distribute-list 1 in\naccess-list 1 deny 192.168.2.0 0.0.0.255",
			"On Switch-2:\nrouter ospf 1\n distribute-list 1 out\naccess-list 1 permit 192.168.2.0 0.0.0.255",
			"On Switch-1:\nrouter ospf 1\n distribute-list 1 out\naccess-list 1 deny 192.168.2.0 0.0.0.255",
			"On Switch-1:\nrouter ospf 1\n distribute-list 1 in\naccess-list 1 deny 192.168.2.0 0.0.0.255"
		],
		"answer": 3,
		"explanation": "There are two ways to prevent VLAN 20 routes from appearing in the routing table of Switch-1 with distribute-list: + Deny this route on Switch-1 inbound direction so Switch-1 will not learn about this route + Deny this route on Switch-2 outbound direction so Switch-2 will not advertise this route -> We must use an access-list with a “deny” statement for 192.168.2.0/24 -> Only Option D is correct. But there is a mistake in this question as we must allow other prefixes (routes) to be learned with the “access-list 1 permit any” statement under above “deny” statement. Otherwise all other prefixes will be dropped as well.",
		"exhibit": "Switch-1\ninterface GigabitEthernet0/0\n ip address 10.1.1.1 255.255.255.0\ninterface Vlan10\n ip address 192.168.1.254 255.255.255.0\nrouter ospf 1\n router-id 10.1.1.1\n network 10.1.1.0 0.0.0.255 area 0\n network 192.168.1.0 0.0.0.255 area 0\n\nSwitch-2\ninterface GigabitEthernet0/0\n ip address 10.1.1.2 255.255.255.0\ninterface Vlan20\n ip address 192.168.2.254 255.255.255.0\nrouter ospf 1\n router-id 10.1.1.2\n network 10.1.1.0 0.0.0.255 area 0\n network 192.168.2.0 0.0.0.255 area 1",
		"exhibitLabel": "Exhibit",
		"exhibitImage": "/images/encor-part4/redrawn/q14.svg"
	},
	{
		"sourceQuestionNumber": 15,
		"id": "ccnp-encor-part4-q15",
		"prompt": "What is a characteristic of MACsec?",
		"type": "single",
		"options": [
			"802.1AE is built between the host and switch using the MKA protocol, which negotiates encryption keys based on the master session key from a successful 802.1X session",
			"802.1AE provides encryption and authentication services",
			"802.1AE is built between the host and switch using the MKA protocol using keys generated via the Diffie-Hellman algorithm (anonymous encryption mode)",
			"802.1AE is negotiated using Cisco AnyConnect NAM and the SAP protocol"
		],
		"answer": 0,
		"explanation": "MACsec, defined in 802.1AE, provides MAC-layer encryption over wired networks by using out-of-band methods for encryption keying. The MACsec Key Agreement (MKA) Protocol provides the required session keys and manages the required encryption keys. MKA and MACsec are implemented after successful authentication using the 802.1x Extensible Authentication Protocol (EAP-TLS) or Pre Shared Key (PSK) framework."
	},
	{
		"sourceQuestionNumber": 16,
		"id": "ccnp-encor-part4-q16",
		"prompt": "Which NTP concept is used to measure the distance from a device to its authoritative time source?",
		"type": "single",
		"options": [
			"NTP peer",
			"stratum",
			"atomic clock",
			"GPS"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 17,
		"id": "ccnp-encor-part4-q17",
		"prompt": "Which security actions must be implemented to prevent an API injection attack?",
		"type": "single",
		"options": [
			"Log and monitor failed attempts.",
			"Use password hash with biometric authentication.",
			"Use short-lived access tokens and authenticate the apps.",
			"Validate, filter, and sanitize all incoming data."
		],
		"answer": 3,
		"explanation": "An API injection attack is a type of API abuse where malicious data is inserted or “injected” into an API request to exploit a vulnerability and trigger unintended behavior."
	},
	{
		"sourceQuestionNumber": 18,
		"id": "ccnp-encor-part4-q18",
		"prompt": "What is a characteristic of Cisco Catalyst Center southbound APIs?",
		"type": "single",
		"options": [
			"utilizes REST API",
			"enables orchestration and automation of network devices based on intent",
			"simplifies management of network devices",
			"implements monitoring by using the SOAP protocol"
		],
		"answer": 2,
		"explanation": "Only Northbound APIs uses REST API -> Answer C is not correct. Also Northbound APIs are also called “Intent APIs” -> Answer B is not correct. SOAP is a Northbound API -> Answer A is not correct. Answer D is the best choice as Southbound API is used to communicated with network devices."
	},
	{
		"sourceQuestionNumber": 19,
		"id": "ccnp-encor-part4-q19",
		"prompt": "How can an engineer mitigate basic replay attacks against a REST API?",
		"type": "single",
		"options": [
			"Use HTTPS",
			"Use a password hash",
			"Add an authenticated timestamp to the request in the API header and validate its freshness",
			"Add OAuth to the request in the API header"
		],
		"answer": 2,
		"explanation": "Consider Adding Timestamp in Request Along with other request parameters, you may add a request timestamp as an HTTP custom header in API requests. The server will compare the current timestamp to the request timestamp and only accepts the request if it is after a reasonable timeframe (30 seconds, perhaps). This will prevent very basic replay attacks from people who are trying to brute force your system without changing this timestamp."
	},
	{
		"sourceQuestionNumber": 20,
		"id": "ccnp-encor-part4-q20",
		"prompt": "A network engineer must use a Python script to convert data received from a network device. Which type of data is printed to the console when the script runs?",
		"type": "single",
		"options": [
			"dictionary with a key-value pair",
			"tuple list",
			"list of strings",
			"list of lists"
		],
		"answer": 0,
		"explanation": "We created initial variables to test this script and print the type of the result: The type of the result is “dictionary”. Code explanation: 1.line.split(\"=>\"): This part splits the input string line into a list of substrings using the “=>” delimiter. For example, if line is “vlan1 => 10”, line.split(\"=>\") would produce ['vlan1 ', ' 10']. 2.[word.strip() for word in line.split(\"=>\")]: This is a list comprehension that iterates over each element in the list obtained from the previous step (line.split(\"=>\")). For each element word, the strip() method is applied to remove leading and trailing whitespace. This results in a new list of cleaned-up strings. 3.k, v = [word.strip() for word in line.split(\"=>\")]: This unpacks the two elements of the list into the variables k and v. In the example of “vlan1 => 10”, after this line of code, k would be assigned the value “vlan1” (with leading and trailing spaces removed), and v would be assigned the value “10” (with leading and trailing spaces removed). In summary, this line of code is used to extract key-value pairs from a string by splitting it based on the “=>” delimiter and removing any extra whitespace around the keys and values.",
		"exhibit": "def print_vlan(vlans):\nprint(vlans)\ndef vlan():\nvlan_list_dict = {}\nfor line in vlan_list.split(\"\\n\"):\nif not line.strip():\ncontinue\nk, v = [word.strip() for word in line.split(\"=>\")]\nvlan_list_dict[k] = v\nreturn vlan_list_dict\ndef main():\nvlans = vlan()\nprint_vlan(vlans)\nif __name__ ==\"__main__\":\nmain()",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 21,
		"id": "ccnp-encor-part4-q21",
		"prompt": "An engineer creates the configuration below. Drag and drop the authentication methods from the left into the order of priority on the right. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"Step 1",
			"Step 2",
			"Step 3",
			"Step 4"
		],
		"choices": [
			"AAA servers of AAA_RADIUS group",
			"tacacs servers of group ACE",
			"AAA servers of ACE group",
			"local configured username in non-case-sensitive format",
			"local configured username in case-sensitive format",
			"If no method works, then deny login"
		],
		"answer": [
			2,
			0,
			4,
			5
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"explanation": "The “aaa authentication login default group ACE group AAA_RADIUS local-case” command is broken down as follows: + The ‘aaa authentication’ part is simply saying we want to configure authentication settings. + The ‘login’ is stating that we want to prompt for a username/password when a connection is made to the device. + The ‘default’ means we want to apply for all login connections (such as tty, vty, console and aux). If we use this keyword, we don’t need to configure anything else under tty, vty and aux lines. If we don’t use this keyword then we have to specify which line(s) we want to apply the authentication feature. + The ‘group ACE group AAA_RADIUS” means all users are authenticated using group ACE (the first method). If the credentials are not found on this group, then the group AAA_RADIUS is used (the second method). + The ‘local-case‘ option uses case-sensitive local usernames.",
		"exhibit": "R1# show running-config | include aaa\naaa new-model\naaa authentication login default group ACE group AAA_RADIUS local-case\naaa session-id common",
		"exhibitLabel": "R1 configuration"
	},
	{
		"sourceQuestionNumber": 22,
		"id": "ccnp-encor-part4-q22",
		"prompt": "What is the result of the configuration?",
		"type": "single",
		"options": [
			"It allows interface g0/1 to receive NTP broadcast packets",
			"It enables NTP in client mode",
			"It allows interface g0/1 to send NTP broadcast packets",
			"It allows interface g0/1 to send and receive NTP broadcast packets"
		],
		"answer": 2,
		"explanation": "The command “ntp broadcast” enables the interface to send NTP broadcast packets to a peer.",
		"exhibit": "R1\nntp server 192.168.1.1\nntp server 172.16.10.1\ninterface GigabitEthernet 0/1\nip address 192.168.100.1 255.255.255.248\nntp broadcast",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 23,
		"id": "ccnp-encor-part4-q23",
		"prompt": "Which hypervisor requires a host OS to run and is not allowed to directly access the hosts hardware and resources?",
		"type": "single",
		"options": [
			"native",
			"type 1",
			"bare metal",
			"type 2"
		],
		"answer": 3,
		"explanation": "In contrast to type 1 hypervisor, a type 2 hypervisor (or hosted hypervisor) runs on top of an operating system and not the physical hardware directly. A big advantage of Type 2 hypervisors is that management console software is not required. Examples of type 2 hypervisor are VMware Workstation (which can run on Windows, Mac and Linux) or Microsoft Virtual PC (only runs on Windows)."
	},
	{
		"sourceQuestionNumber": 24,
		"id": "ccnp-encor-part4-q24",
		"prompt": "What is one characteristic of Cisco Catalyst Center (formerly DNA Center) and SD-WAN Manager northbound APIs?",
		"type": "single",
		"options": [
			"They exchange XML-formatted content.",
			"They implement the NETCONF protocol.",
			"They are RESTful APIs.",
			"They push configuration changes down to devices."
		],
		"answer": 2,
		"explanation": "The Intent APIs are northbound REST APIs that expose specific capabilities of Cisco DNA Center platform. The Intent APIs provide policy-based abstraction of business intent, allowing you to focus on an outcome to achieve instead of struggling with the mechanisms that implement that outcome."
	},
	{
		"sourceQuestionNumber": 25,
		"id": "ccnp-encor-part4-q25",
		"prompt": "Which CISCO SD-WAN component authenticates the routers and the SD-WAN Controllers?",
		"type": "single",
		"options": [
			"vAnalytics",
			"SD-WAN Manager NMS",
			"SD-WAN Validator",
			"vEdge"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 26,
		"id": "ccnp-encor-part4-q26",
		"prompt": "Which tool is used in Cisco Catalyst Center to build generic configurations that are able to be applied on device with similar network settings?",
		"type": "single",
		"options": [
			"Authentication Template",
			"Template Editor",
			"Application Policies",
			"Command Runner"
		],
		"answer": 1,
		"explanation": "Cisco Catalyst Center provides an interactive editor called Template Editor to author CLI templates. Template Editor is a centralized CLI management tool to help design a set of device configurations that you need to build devices in a branch. When you have a site, office, or branch that uses a similar set of devices and configurations, you can use Template Editor to build generic configurations and apply the configurations to one or more devices in the branch."
	},
	{
		"sourceQuestionNumber": 27,
		"id": "ccnp-encor-part4-q27",
		"prompt": "After unsuccessfully configuring an EtherChannel link, an engineer enables debugging. Which action will resolve the issue?",
		"type": "single",
		"options": [
			"Set the EtherChannel to mode active.",
			"Configure the EtherChannel members in passive mode.",
			"Set the EtherChannel to mode on.",
			"Configure the EtherChannel members in desirable mode."
		],
		"answer": 3,
		"explanation": "From the line “PAgP not enabled on agport Po2”, we can deduce PAgP has not been configured correctly on this Po2. So we should configure it in desirable mode.",
		"exhibit": "%PM-4-ERR_DISABLE: channel-misconfig (STP) error detected on Po2, putting Et0/1 in err-\ndisable state\nFEC: pagp_switch_hotstandby: for agport Po2\nFEC: pagp_switch_hotstandby: PAgP not enabled on agport Po2\nFEC: pagp_switch_port_down: Et0/1 Inform no\nFEC: pagp_switch_invoke_port_down: Et0/1\nFEC: fec_unbundle: Et0/1\nFEC: pagp_switch_change_vgc: gcchngreq == 0 for Et0/1\nFEC: pagp_switch_change_vgc: Et0/1 gcchngreq = 0 gc = 0\nFEC: pagp_switch_delete_port_from_agport_internal: delete_port_from_agport: for port\nEt0/1\nFEC: delete port (Et0/1) from agport (Po2)\nFEC: pagp_switch_delete_port_from_agport_list: afb->nports-- = 1 [Et0/1]\nFEC: Un-Bndl msg NOT send to PM for port Et0/1 from Po2\nFEC: pagp_switch_reset_load_index: reading load-index for port Po2\nFEC: fec_set_agport_macaddr: Po2 Et0/1 (remove)\nFEC: coerce_hwaddr_unix: get aabb.cc00.2020 for L2 Po2 from Et0/2\nFEC: coerce.hwaddr_unix: set aabb.cc00.2020 for Po2, 1/1",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 28,
		"id": "ccnp-encor-part4-q28",
		"prompt": "Which security option protects credentials from sniffer attacks in a basic API authentication?",
		"type": "single",
		"options": [
			"VPN connection between client and server",
			"AAA services to authenticate the API",
			"next-generation firewall",
			"TLS or SSL for communication"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 29,
		"id": "ccnp-encor-part4-q29",
		"prompt": "An engineer constructs an EEM applet to prevent anyone from entering configuration mode on a switch. Which snippet is required to complete the EEM applet?",
		"type": "single",
		"options": [
			"sync no skip yes",
			"sync no skip no",
			"sync yes skip yes",
			"sync yes skip no"
		],
		"answer": 0,
		"explanation": "When you use the “sync yes” option in the event cli command, the EEM applet runs before the CLI command is executed. The EEM applet should set the _exit_status variable to indicate whether the CLI command should be executed (_exit_status set to one) or not (_exit_status set to zero). But in this question we don’t use the _exit_status variable so we have to use the “syn no” option -> Only answer B and answer C are correct. With the “sync no” option, the EEM applet is executed in background in parallel with the CLI command. As the CLI command starts at the same time as the EEM applet, you cannot use the _exit_status variable anymore; you have to specify whether you want the CLI command to execute with the skip yes|no option of the event cli command. In this question, we want to ignore the “configure terminal” command so we have to set the “skip yes” option -> Only answer B is correct.",
		"exhibit": "event manager applet Config\n event cli pattern \"configure terminal\" <BLANK>\n action 1.0 cli command \"enable\"",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 30,
		"id": "ccnp-encor-part4-q30",
		"prompt": "What are two results of the NTP configuration? (Choose two)",
		"type": "multi",
		"options": [
			"It distributes the time via NTP broadcast and multicast packets.",
			"It uses other systems as an authoritative time source.",
			"It distributes the time via NTP broadcast packets.",
			"It uses the hardware clock as an authoritative time source.",
			"It forms a peer association with another system."
		],
		"answer": [
			2,
			3
		],
		"explanation": "The command “clock timezone EST -5 0” is used to set the time zone on a Cisco device. “EST” is the abbreviation for the “Eastern Standard Time” zone. “-5” value represents the time zone offset from Coordinated Universal Time (UTC). In this example, it is set to -5 hours. If your time zone is ahead of UTC, you would use a positive value; if it’s behind, you use a negative value. The last parameter (0 in this case) represents whether or not daylight saving time (DST) is in effect. A value of 0 means that DST is not observed. The command “clock summer-time EDT recurring” is used to configure daylight saving time (DST) on a Cisco device. The command “clock calendar-valid” enables the router to act as a valid time source to which network peers can synchronize. By default, the time maintained on the software clock is not considered to be reliable and will not be synchronized with NTP or VINES time service -> Answer D is correct. The command “ntp broadcast” enables the interface to send NTP broadcast packets to a peer. If we want to use multicast for NTP synchronization, we must use the “ntp multicast” command instead -> Answer C is correct while answer B is not correct. With all of the above commands, the local router becomes an authoritative NTP server and broadcast NTP messages to NTP clients.",
		"exhibit": "Router(config)#clock timezone EST -5 0\nRouter(config)#clock summer-time EDT recurring\nRouter(config)#clock calendar-valid\nRouter(config)#ntp master\nRouter(config)#interface vlan 3\nRouter(config-if)#ntp broadcast",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 31,
		"id": "ccnp-encor-part4-q31",
		"prompt": "An engineer must save the configuration of router R2 using the NETCONF protocol. Which script must be used?",
		"type": "single",
		"options": [
			"Option A\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"\">\n  <cisco-ia:save-config xmlns:cisco-ia=\"http://cisco.com/ns/yang/cisco-ia\"/>\n</rpc>",
			"Option B\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"\">\n  <get>\n    <filter type=\"subtree\">\n      <ncm:netconf-state xmlns:ncm=\"urn:ietf:params:xml:ns:yang:ietf-netconf-monitoring\">\n        <ncm:capabilities/>\n      </ncm:netconf-state>\n    </filter>\n  </get>\n</rpc>",
			"Option C\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"\">\n  <cisco-ia:sync-from xmlns:cisco-ia=\"http://cisco.com/ns/yang/cisco-ia\"/>\n</rpc>",
			"Option D\n<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<rpc xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\" message-id=\"\">\n  <cisco-ia:reset xmlns:cisco-ia=\"http://cisco.com/ns/yang/cisco-ia\">\n    <cisco-ia:reinitialize>true</cisco-ia:reinitialize>\n  </cisco-ia:reset>\n</rpc>"
		],
		"answer": 0,
		"explanation": "The running configuration can be saved to the startup configuration on the Catalyst 3850 by sending this YANG formatted NETCONF RPC message to the Catalyst 3850 via NETCONF. This is done when you cut and paste this into the Yang Explorer application as a Custom RPC.",
		"exhibitImage": "/images/encor-part4/redrawn/q31.svg"
	},
	{
		"sourceQuestionNumber": 32,
		"id": "ccnp-encor-part4-q32",
		"prompt": "Which configuration must be added to enable remote access only using SSHv1 or SSHv2 to this router?",
		"type": "single",
		"options": [
			"R1(config)# crypto key generate rsa modulus 2048 R1(config)# line vty 0 15 R1(config-line)# transport input ssh",
			"R1(config)# ip ssh version 2 R1(config)# line vty 0 15 R1(config-line)# transport input ssh R1(config-line)# transport output ssh",
			"R1(config)# crypto key generate rsa modulus 2048 R1(config)# ip ssh version 2 R1(config)# line vty 0 15 R1(config-line)# transport input all",
			"R1(config)# line vty 0 15 R1(config-line)# transport input ssh R1(config-line)# transport output ssh"
		],
		"answer": 0,
		"explanation": "To enable remote access via SSH, we only need the “transport input ssh” (not “transport output ssh”). The command “crypto key generate rsa modulus 2048” is required to generate the RSA key with key-size of 2048 bits. The “login local” command means that authentication uses locally configured credentials using the “username … password/secret …” command. Therefore in fact we need to configure an username and password on this device as well. Steps to configure SSH: 1. Configure the router hostname using command “hostname”. 2. Configure the domain name using command “ip domain-name”. 3. Generate public and private keys using command “crypto key generate rsa”. 4. Create a user in the local database using command “username…secret”. 5. Allow only SSH access on VTY lines using command “transport input ssh”.",
		"exhibit": "hostname router\nip domain-name cisco.com\nline vty 0 15\nsession-timeout 30\nexec-timeout 120 0\nlogin local"
	},
	{
		"sourceQuestionNumber": 33,
		"id": "ccnp-encor-part4-q33",
		"prompt": "Which two actions are recommended as security best practices to protect REST API? (Choose two)",
		"type": "multi",
		"options": [
			"Enable dual authentication of the session",
			"Enable out-of-band authentication",
			"Use SSL for encryption",
			"Use a password hash",
			"Use TACACS+ authentication"
		],
		"answer": [
			3,
			2
		],
		"explanation": "Passwords must always be hashed to protect the system (or minimize the damage) even if it is compromised in some hacking attempts. There are many such hashing algorithms that can prove really effective for password security e.g. PBKDF2, bcrypt, and scrypt algorithms. -> Answer B is correct. By always using SSL, the authentication credentials can be simplified to a randomly generated access token. The token is delivered in the username field of HTTP Basic Auth. It’s relatively simple to use, and you get a lot of security features for free. -> Answer D is correct. RESTful APIs should be stateless – so request authentication/authorization should not depend on sessions -> Answer E is not correct."
	},
	{
		"sourceQuestionNumber": 34,
		"id": "ccnp-encor-part4-q34",
		"prompt": "What is one being of implementing a data modeling language?",
		"type": "single",
		"options": [
			"uses XML style of data formatting",
			"conceptual representation to simplify interpretation.",
			"accuracy of the operations performed",
			"machine-oriented logic and language-facilitated processing."
		],
		"answer": 1,
		"explanation": "Data models are conceptual representations of data, defining the specific information that needs to be included and the format to represent it."
	},
	{
		"sourceQuestionNumber": 35,
		"id": "ccnp-encor-part4-q35",
		"prompt": "Drag and drop the code snippets from the bottom onto the blanks in the Python script to print the device model to the screen and write JSON data to a file. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3",
			"Blank 4"
		],
		"choices": [
			"dumps",
			"print",
			"dump",
			"open",
			"r",
			"w"
		],
		"answer": [
			1,
			3,
			5,
			2
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"exhibit": "import json\ndata = {\n    \"measurement\": \"ifHCInOctets\",\n    \"maxDataPoints\": 30,\n    \"policy\": \"default\",\n    \"params\": None,\n    \"devices\": [{\"model\": \"Cisco Nexus 3550\", \"ipv4\": \"172.16.16.249\"}]\n}\n<BLANK 1>(data[\"devices\"][0][\"model\"])\nwith <BLANK 2>(\"data.json\", <BLANK 3> as file):\n    json.<BLANK 4>(data, file, indent=4)",
		"exhibitLabel": "Python script",
		"explanation": "This Python code defines a dictionary called data and then display the value associated with the key model in the first dictionary of the devices list. This will output the string “Cisco Nexus 3550”. The code then opens a file called “data.json” in write mode using a with statement. The \"w\" in the second argument of the open() function indicates that the file should be opened in write mode. The json.dump() method is then used to write the contents of the data dictionary to the “data.json” file in JSON format. The first argument to json.dump() is the dictionary to be written, the second argument is the file object to write to, and the indent parameter is set to 4 to make the output more readable. We also tested this code and this is the result (file data.json is also created):"
	},
	{
		"sourceQuestionNumber": 36,
		"id": "ccnp-encor-part4-q36",
		"prompt": "What is a characteristic of traffic shaping?",
		"type": "single",
		"options": [
			"causes TCP retransmits when packets are dropped",
			"can be applied in both traffic directions",
			"queues out-of-profile packets until the buffer is full",
			"drops out-of-profile packets"
		],
		"answer": 2,
		"explanation": "Traffic shaping can be applied to outgoing direction only. Traffic shaping queues excess traffic by holding packets inside a shaping queue (buffer) -> Answer C is correct. Note: The portion of the traffic that causes the flow to exceed its QoS limit is referred to as out-of-profile packets."
	},
	{
		"sourceQuestionNumber": 37,
		"id": "ccnp-encor-part4-q37",
		"prompt": "What does the Python code accomplish?",
		"type": "single",
		"options": [
			"It returns data in JSON-RPC format.",
			"It configures interface e1/32 to be in an err-disable state.",
			"It generates a status code of 403 because the type is incorrect.",
			"It configures interface e1/32 to be in an admin down state"
		],
		"answer": 3,
		"exhibit": "import requests\nimport json\nurl='http://switch.foo.com/ins'\nswitchuser='username'\nswitchpassword='password'\nmyheaders={'content-type':'application/json'}\npayload={\n\"ins_api\": {\n\"version\":\"1.0\",\n\"type\":\"cli_conf\",\n\"chunk\":\"0\",\n\"sid\":\"1\",\n\"input\": \"configure terminal;interface e1/32 ;shutdown\",\n\"output_format\":\"json\"\n}\n}\nresponse = requests.post(url,data=json.dump(payload),\nheaders=myheaders,auth=(switchuser,switchpassword)).json()",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 38,
		"id": "ccnp-encor-part4-q38",
		"prompt": "What is a benefit of a virtual machine when compared with a physical server?",
		"type": "single",
		"options": [
			"The CPU and RAM resources on a virtual machine cannot be affected by other virtual machines.",
			"Multiple virtual servers can be deployed on the same physical server without having to buy additional hardware.",
			"Deploying a virtual machine is technically less complex than deploying a physical server.",
			"Virtual machines increase server processing performance."
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 39,
		"id": "ccnp-encor-part4-q39",
		"prompt": "An engineer must send the 172.16.2.0/24 user traffic to a packet capture tool to troubleshoot an issue. Which action completes the configuration?",
		"type": "single",
		"options": [
			"Define the remote span VLAN on SW1 and SW2.",
			"Encrypt the traffic between the users and the monitoring servers.",
			"Enable the Cisco Discovery Protocol on the server interfaces.",
			"Disable the spanning tree protocol on the monitoring server VLAN."
		],
		"answer": 0,
		"explanation": "We need to define the remote span VLAN on both switches as well: SW1(config)#vlan 50 SW1(config-vlan)#remote-span SW2(config)#vlan 50 SW2(config-vlan)#remote-span Note: In this question, SW2 captures all VLAN 60 traffic and send them to SW1 via VLAN 50.",
		"exhibit": "SW1(config)# monitor session 1 type rspan-destination\nSW1(config-mon-rspan-dst)# source remote vlan 50\nSW1(config-mon-rspan-dst)# destination interface GigabitEthernet0/1\n\nSW2(config)# monitor session 1 type rspan-source\nSW2(config-mon-rspan-src)# source vlan 60\nSW2(config-mon-rspan-src)# destination remote vlan 50",
		"exhibitImage": "/images/encor-part4/redrawn/q39.svg",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 40,
		"id": "ccnp-encor-part4-q40",
		"prompt": "Drag and drop the NTP elements from the left onto the correct descriptions on the right.",
		"type": "drag_drop",
		"items": [
			"A network device listening for NTP broadcast packets",
			"NTP servers propagating NTP broadcast packets",
			"Uses the MD5 Message Digest Algorithm",
			"Used to permit or deny access privileges to a subnet or host"
		],
		"choices": [
			"broadcast client command",
			"NTP associations",
			"NTP authentication",
			"NTP access groups"
		],
		"answer": [
			0,
			1,
			2,
			3
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"explanation": "Use the ntp broadcast client command to set your networking device to listen for NTP broadcast packets propagated through a network. The access list-based restriction scheme allows you to grant or deny certain access privileges to an entire network, a subnet within a network, or a host within a subnet. To define an NTP access group, use the ntp access-group command in global configuration mode."
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part4-q41",
		"prompt": "To which category does a REST API that has been developed for IP address management integration belong?",
		"type": "single",
		"options": [
			"eastbound",
			"northbound",
			"westbound",
			"southbound"
		],
		"answer": 2,
		"explanation": "+ Westbound (Integration) APIs: provide the capability to publish the network data, events and notifications to the external systems and consume information in Cisco DNA Center from the connected systems. Through integration APIs, Cisco DNA Center platform can power end-to-end IT processes across the value chain by integrating various domains such as IT Service Management (ITSM), IP address management (IPAM), and reporting. By leveraging the REST-based Integration Adapter APIs, bi-directional interfaces can be built to allow the exchange of contextual information between Cisco DNA Center and the external, third-party IT systems."
	},
	{
		"sourceQuestionNumber": 42,
		"id": "ccnp-encor-part4-q42",
		"prompt": "Which configuration establishes EBGP neighborship between these two directly connected neighbors and exchanges the loopback network of the two routers through BGP?",
		"type": "single",
		"options": [
			"R1(config)#router bgp 1\nR1(config-router)#neighbor 192.168.10.2 remote-as 2\nR1(config-router)#network 10.0.0.0 mask 255.0.0.0\nR2(config)#router bgp 2\nR2(config-router)#neighbor 192.168.10.1 remote-as 1\nR2(config-router)#network 10.0.0.0 mask 255.0.0.0",
			"R1(config)#router bgp 1\nR1(config-router)#neighbor 10.2.2.2 remote-as 2\nR1(config-router)#neighbor 10.2.2.2 update-source lo0\nR1(config-router)#network 10.1.1.0 mask 255.255.255.0\nR2(config)#router bgp 2\nR2(config-router)#neighbor 10.1.1.1 remote-as 1\nR2(config-router)#neighbor 10.1.1.1 update-source lo0\nR2(config-router)#network 10.2.2.0 mask 255.255.255.0",
			"R1(config)#router bgp 1\nR1(config-router)#neighbor 10.2.2.2 remote-as 2\nR1(config-router)#network 10.1.1.0 mask 255.255.255.0\nR2(config)#router bgp 2\nR2(config-router)#neighbor 10.1.1.1 remote-as 1\nR2(config-router)#network 10.2.2.0 mask 255.255.255.0",
			"R1(config)#router bgp 1\nR1(config-router)#neighbor 192.168.10.2 remote-as 2\nR1(config-router)#network 10.1.1.0 mask 255.255.255.0\nR2(config)#router bgp 2\nR2(config-router)#neighbor 192.168.10.1 remote-as 1\nR2(config-router)#network 10.2.2.0 mask 255.255.255.0"
		],
		"answer": 3,
		"explanation": "With BGP, we must advertise the correct network and subnet mask in the “network” command ( in this case network 10.1.1.0/24 on R1 and network 10.2.2.0/24 on R2). BGP is very strict in the routing advertisements. In other words, BGP only advertises the network which exists exactly in the routing table. In this case, if you put the command “network x.x.0.0 mask 255.255.0.0” or “network x.0.0.0 mask 255.0.0.0” or “network x.x.x.x mask 255.255.255.255” then BGP will not advertise anything. It is easy to establish eBGP neighborship via the direct link. But let’s see what are required when we want to establish eBGP neighborship via their loopback interfaces. We will need two commands: + The command “neighbor 10.1.1.1 ebgp-multihop 2” on R2 and “neighbor 10.2.2.2 ebgp-multihop 2” on R1. This command increases the TTL value to 2 so that BGP updates can reach the BGP neighbor which is two hops away. + A route to the neighbor loopback interface. For example: “ip route 10.2.2.0 255.255.255.0 192.168.10.2” on R1 and “ip route 10.1.1.0 255.255.255.0 192.168.10.1” on R2",
		"exhibitImage": "/images/encor-part4/redrawn/q42.svg"
	},
	{
		"sourceQuestionNumber": 43,
		"id": "ccnp-encor-part4-q43",
		"prompt": "Which action must be performed to allow RESTCONF access to the device?",
		"type": "single",
		"options": [
			"Enable the SSH service.",
			"Enable the IOX service.",
			"Enable the HTTPS service.",
			"Enable the NETCONF service."
		],
		"answer": 2,
		"explanation": "RESTCONF must run on HTTPS -> Answer D is correct.",
		"exhibit": "CPE# show iox-service\nIOx service (CAF)   : Not Running\nIOx service (HA)    : Not Supported\nIOx service (IOxman): Not Running\nLibvirtd            : Running\nCPE# show platform software yang-management process\nconfd       : Running\nnesd        : Running\nsyncfd      : Running\nncsshd      : Not Running\ndmiauthd    : Running\nnginx       : Not Running\nndbmand     : Running\npubd        : Running",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 44,
		"id": "ccnp-encor-part4-q44",
		"prompt": "Drag and drop the Cisco Catalyst Center (formerly DNA Center) northbound API characteristics from the left to the right. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"referred to as Intent API",
			"multivendor focus",
			"uses JSON exclusively",
			"RESTful API based on HTTP methods",
			"supports NETCONF, SSH, SNMP, and others"
		],
		"choices": [
			"DNA Center northbound API",
			"Not used"
		],
		"answer": [
			0,
			1,
			0,
			0,
			1
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true,
		"explanation": "Cisco DNA Center APIs are grouped into four categories: northbound, southbound, eastbound and westbound: + Northbound (Intent) APIs: enable developers to access Cisco DNA Center Automation and Assurance workflows. For example: provision SSIDs, QoS policies, update software images running on the network devices, and application health. Note: The “multivendor focus” is more suitable for Southbound API: Southbound (Multivendor Support) APIs: allows partners to add support for managing non-Cisco devices directly from Cisco DNA Center"
	},
	{
		"sourceQuestionNumber": 45,
		"id": "ccnp-encor-part4-q45",
		"prompt": "Drag and drop the characteristics from the left onto the orchestration tool classifications on the right.",
		"type": "drag_drop",
		"items": [
			"mutable infrastructure",
			"immutable infrastructure",
			"designed to install and manage software on existing servers",
			"designed to provision servers"
		],
		"choices": [
			"Configuration Management",
			"Orchestration"
		],
		"answer": [
			0,
			1,
			0,
			1
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true,
		"explanation": "Configuration management (CM) tools are great at the config nodes but less good at coordinating complex tasks. Orchestration tools tend to leave configuration to specialist tools. Traditional server environments are mutable, in that they are changed after they are installed. Administrators are always making tweaks or adding code. CM tools evolved to manage this complexity and bring order to the configuration and updating of tens to thousands of servers. An immutable infrastructure is one in which servers are never modified after they’re deployed. If something needs to be updated or changed, new servers are built afresh from a common template with the desired changes. This is the world of Terraform, where new servers replace the existing servers. This is also the philosophy of containers. With orchestration, immutability is easily applied to servers as they usually have built-in support for managing the lifecycle of a resource from creation to tearing down."
	},
	{
		"sourceQuestionNumber": 46,
		"id": "ccnp-encor-part4-q46",
		"prompt": "What is the output of this code?",
		"type": "single",
		"options": [
			"645298791871446 ##jlugyydt",
			"1st_item####### : 8791871446 at_must_display: jlugyydt",
			"1st_item#######: 645298791871446 2nd_item_that_must_display: jlugyydt##",
			"1st_item#######: 6452987918 2nd_item_that_m: jlugyydt##"
		],
		"answer": 2,
		"explanation": "The “{:#<15} : {:#<10}” is the string format which includes two placeholders. Both placeholders are left- aligned strings, padded with the # character if they are not long enough. The first placeholder is 15 characters long, and the second placeholder is 10 characters long. The “format(key,str(value))” part inserts the values of the key and value variables into the string format.",
		"exhibit": "args_dict = {'1st_item': '645298791871446',\n'2nd_item_that_must_display':'jlugyydt'}\nfor key,value in args_dict.items():\ntxt='{:#<15} : {:#<10}'.format(key,str(value))\nprint(txt)",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 47,
		"id": "ccnp-encor-part4-q47",
		"prompt": "What is a characteristic of SD-WAN Manager?",
		"type": "single",
		"options": [
			"It supports protocols such as OSPF to integrate with legacy network devices.",
			"It leverages the overlay management protocol to interface with WAN Edge devices.",
			"It uses NETCONF to configure vSmart devices to build the overlay network data plane.",
			"It requires a public IP address to allow WAN Edge devices to discover fabric components."
		],
		"answer": 2,
		"explanation": "Centralized policies are built using SD-WAN Manager, and then stored in its database. They are then sent via NETCONF to the SD-WAN Controller to become a part of vSmart configurations.-> Answer B is correct. The SD-WAN Controller then uses Overlay Management Protocol (OMP) to send the policy parameters as updates in the routing protocol to all of the WAN edge devices -> Answer A is not correct."
	},
	{
		"sourceQuestionNumber": 48,
		"id": "ccnp-encor-part4-q48",
		"prompt": "Drag and drop the REST API authentication method from the left to the description on the right.",
		"type": "drag_drop",
		"items": [
			"public API resource",
			"username and password in an encoded string",
			"API-dependent secret",
			"authorization through an identity provider"
		],
		"choices": [
			"OAuth",
			"secure vault",
			"token-based authentication",
			"HTTP basic authentication"
		],
		"answer": [
			1,
			3,
			2,
			0
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"explanation": "When Secure Vault is not in use, all information stored in its container is encrypted. When a user wants to use the files and notes stored within the app, they have to first decrypt the database. This happens by filling in a previously determined Security Lock – which could be a PIN or a password of the user’s choosing. When a user leaves the app, it automatically encrypts everything again. This way all data stored in Secure Vault is decrypted only while a user is actively using the app. In all other instances, it remains locked to any attacker, malware or spyware trying to access the data. How token-based authentication works: Users log in to a system and – once authenticated – are provided with a token to access other services without having to enter their username and password multiple times. In short, token-based authentication adds a second layer of security to application, network, or service access. OAuth is an open standard for authorization used by many APIs and modern applications. The simplest example of OAuth is when you go to log onto a website and it offers one or more opportunities to log on using another website’s/service’s logon. You then click on the button linked to the other website, the other website authenticates you, and the website you were originally connecting to logs you on itself afterward using permission gained from the second website."
	},
	{
		"sourceQuestionNumber": 49,
		"id": "ccnp-encor-part4-q49",
		"prompt": "Which technology is used as the basis for the Cisco SD-Access data plane?",
		"type": "single",
		"options": [
			"802.1Q",
			"LISP",
			"IPsec",
			"VXLAN"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 50,
		"id": "ccnp-encor-part4-q50",
		"prompt": "When should the MAC authentication bypass feature be used on a switch port?",
		"type": "single",
		"options": [
			"when authentication should be bypassed for select hosts based on their MAC address",
			"when authentication is required, but the attached host does not support 802.1X",
			"when the attached host supports 802.1X and must authenticate itself based on its MAC address instead of user credentials",
			"when the attached host supports limited 802.1X"
		],
		"answer": 1,
		"explanation": "802.1x is a great way to protect your network by authenticating everything you connect to your switch ports, However, one disadvantage of 802.1X is that your end devices have to support it. If you can’t use 802.1X but still want to secure your switch ports somehow, you can use MAC Authentication Bypass (MAB). When you enable MAB on a switchport, the switch drops all frames except for the first frame to learn the MAC address. Pretty much any frame can be used to learn the MAC address except for CDP, LLDP, STP, and DTP traffic. Once the switch has learned the MAC address, it contacts an authentication server (RADIUS) to check if it permits the MAC address."
	},
	{
		"sourceQuestionNumber": 51,
		"id": "ccnp-encor-part4-q51",
		"prompt": "How is OAuth framework used in REST API?",
		"type": "single",
		"options": [
			"as a framework to hide the security information in the REST URL",
			"by providing the user credentials to the external application",
			"by providing the external application a token that authorizes access to the account",
			"as a framework to hash the security information in the REST URL"
		],
		"answer": 2,
		"explanation": "Auth0 generates access tokens for API authorization scenarios, in JSON web token (JWT) format. The permissions represented by the access token, in OAuth terms, are known as scopes. When an application authenticates with Auth0, it specifies the scopes it wants. If those scopes are authorized by the user, then the access token will represent these authorized scopes."
	},
	{
		"sourceQuestionNumber": 52,
		"id": "ccnp-encor-part4-q52",
		"prompt": "Which JSON script is properly formatted?",
		"type": "single",
		"options": [
			"[ ''subject'': { ''title'':''Language'' ''ID'':''841283'' ''location'':''Main Campus'' } ] ]",
			"[''Vendor'': { ''type'':wholesale, ''location'':on-line, ''contact'':865-168-2213 } ]",
			"[''animals'':{ ''type'': horse, ''breed'':''Palamino, ''color:tan } ]",
			"{ ''plants'':[ { ''type'':''annual'', ''color'':''yellow'', ''season'':''summer'' } ] }"
		],
		"answer": 3,
		"explanation": "JSON script always starts with {, not [ so only Option D is correct."
	},
	{
		"sourceQuestionNumber": 53,
		"id": "ccnp-encor-part4-q53",
		"prompt": "An engineer plans to use Python to convert text files that contain device information to JSON. Drag and drop the code snippets from the bottom onto the blanks in the code to construct the request. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3"
		],
		"choices": [
			"out_file.close(out_file)",
			"with open(input_file) as text:",
			"with open(raw-data) as text:",
			"out_file.close()",
			"out_file = open(\"Json-Output.json\", \"w\")",
			"out_file = open(\"Json-Output.json\", \"r\")"
		],
		"answer": [
			1,
			4,
			3
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"exhibit": "import json\ninput_file = 'raw-data.txt'\ndictionary_1 = {}\nfields = ['Device_type', 'IP_Address', 'IOS_type', 'Username', 'Password']\n<BLANK 1>\nl = 1\nfor line in text:\n    description = list(line.strip().split(None, 4))\n    print(description)\n    Device_Number = 'Device' + str(l)\n    i = 0\n    dictionary_2 = {}\n    while i < len(fields):\n        dictionary_2[fields[i]] = description[i]\n        i = i + 1\n    dictionary_1[Device_Number] = dictionary_2\n    l = l + 1\n<BLANK 2>\njson.dump(dictionary_1, out_file, indent=4)\n<BLANK 3>",
		"exhibitLabel": "Python script"
	},
	{
		"sourceQuestionNumber": 54,
		"id": "ccnp-encor-part4-q54",
		"prompt": "How do the MAC address table and TCAM differ?",
		"type": "single",
		"options": [
			"TCAM stores Layer 2 forwarding information, and the MAC address table stores QoS information",
			"TCAM lookups can match only 1s and 0s, and MAC address lookups can match 1s, 0s and a third “care/don’t care” state",
			"TCAM is a type of memory and the MAC address table is a logical structure",
			"TCAM is populated from the ARP file, and the MAC address table is populated from the switch configuration file"
		],
		"answer": 2,
		"explanation": "When using Ternary Content Addressable Memory (TCAM) inside routers it’s used for faster address lookup that enables fast routing. MAC address table is contented in Content Addressable Memory (CAM), which is used for building and lookup of mac address table that enables L2 forwarding decisions."
	},
	{
		"sourceQuestionNumber": 55,
		"id": "ccnp-encor-part4-q55",
		"prompt": "What can be determined from the output?",
		"type": "single",
		"options": [
			"Flow monitor FLOW-CC is configured to two separate exporters.",
			"Flow record CC is configured with a single exporter.",
			"Flow record CC is configured with two separate exporters.",
			"Flow monitor FLOW-CC is configured with two separate flow records to a single exporter."
		],
		"answer": 0,
		"explanation": "From the output above, we can learn that: + Flow record CC is assigned to the flow monitor FLOW-CC + Flow Exports named “1” and “2” are assigned to the flow monitor FLOW-CC -> Answer B is correct.",
		"exhibit": "Device# show flow monitor FLOW-CC\nFlow Monitor FLOW-CC:\nDescription:         User defined\nFlow Record:         CC\nFlow Exporter:       1\n2\nCache:\nType:               normal (Platform cache)\nStatus:             allocated\nSize:               4096 entries / 311316 bytes\nInactive Timeout:   15 secs\nActive Timeout:     1800 secs\nUpdate Timeout:     1800 secs",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 56,
		"id": "ccnp-encor-part4-q56",
		"prompt": "Which feature is offered by the Secure Endpoint solution?",
		"type": "single",
		"options": [
			"NetFlow",
			"DNS Protection",
			"TrustSec",
			"File Sandboxing"
		],
		"answer": 3,
		"explanation": "AMP uses a combination of file reputation, file sandboxing, and retrospective file analysis to identify and stop threats across the attack continuum. Features include: … File Sandboxing provides you with the ability to analyze unknown files that are traversing the Cisco Web Security gateway. A highly secure sandbox environment enables AMP to glean precise details about a file’s behavior and to combine that data with detailed human and machine analysis to determine the file’s threat level. This disposition is then fed into AMP’s cloud-based intelligence network and used to dynamically update and expand the AMP cloud data set for enhanced protection."
	},
	{
		"sourceQuestionNumber": 57,
		"id": "ccnp-encor-part4-q57",
		"prompt": "Why would an architect use an OSPF virtual link?",
		"type": "single",
		"options": [
			"to connect two networks that have overlapping private IP address space",
			"to merge two existing Area 0s through a nonbackbone",
			"to allow a stub area to transit another stub area",
			"to connect a nonbackbone area to Area 0 through another nonbackbone area"
		],
		"answer": 3,
		"explanation": "In fact there are two correct answers here: All areas in an Open Shortest Path First (OSPF) autonomous system must be physically connected to the backbone area (Area 0). In some cases, where this is not possible, you can use a virtual link to connect to the backbone through a non-backbone area (-> Answer C is correct). You can also use virtual links to connect two parts of a partitioned backbone through a non-backbone area (-> Answer A is correct)."
	},
	{
		"sourceQuestionNumber": 58,
		"id": "ccnp-encor-part4-q58",
		"prompt": "Which congestion queuing method on Cisco IOS based routers uses four static queues?",
		"type": "single",
		"options": [
			"low latency",
			"custom",
			"Priority",
			"weighted fair"
		],
		"answer": 2,
		"explanation": "Priority Queuing (PQ): This type of queuing places traffic into one of four queues. Each queue has a different level of priority, and higher-priority queues must be emptied before packets are emptied from lower-priority queues. This behavior can “starve out” lower- priority traffic."
	},
	{
		"sourceQuestionNumber": 59,
		"id": "ccnp-encor-part4-q59",
		"prompt": "Which template is used when multiple templates are grouped together to run in succession in Cisco Catalyst Center?",
		"type": "single",
		"options": [
			"composite",
			"configuration",
			"regular",
			"project"
		],
		"answer": 0,
		"explanation": "Composite templates allow for the reuse of multiple regular templates, which will enable us to modularize our code for reuse, thereby using smaller chunks of configuration. Composite templates also allow us one place to make changes that affect a broader set of devices. Thus, if we upgrade one regular template applied to multiple composite templates, we may effect change on a broader set of devices. This also allows us to reduce the duplication of efforts and minimize the administrator’s amount of effort."
	},
	{
		"sourceQuestionNumber": 60,
		"id": "ccnp-encor-part4-q60",
		"prompt": "What is the role of the SD-WAN Controller in a Cisco Catalyst SD-WAN environment?",
		"type": "single",
		"options": [
			"It is the centralized network management system.",
			"It performs authentication and authorization",
			"It manages the control plane.",
			"It manages the data plane."
		],
		"answer": 2,
		"explanation": "+ Control plane (SD-WAN Controller) builds and maintains the network topology and make decisions on the traffic flows. The vSmart controller disseminates control plane information between WAN Edge devices, implements control plane policies and distributes data plane policies to network devices for enforcement."
	},
	{
		"sourceQuestionNumber": 61,
		"id": "ccnp-encor-part4-q61",
		"prompt": "When does Cisco Catalyst Center make changes to a device?",
		"type": "single",
		"options": [
			"when the network device is assigned to the site and device controllability is turned on",
			"when a NETCONF port has been configured",
			"when the network device is discovered and device controllability is turned on",
			"when the device credentials are added"
		],
		"answer": 0,
		"explanation": "Cisco Catalyst Center can make changes during discovery, inventory addition, or site assignment when device controllability is enabled. For this single-select item, the source's preferred answer is assigning the device to a site with device controllability enabled."
	},
	{
		"sourceQuestionNumber": 62,
		"id": "ccnp-encor-part4-q62",
		"prompt": "What is a characteristic of VXLAN?",
		"type": "single",
		"options": [
			"It extends Layer 2 and Layer 3 overlay networks over a Layer 2 underlay",
			"It uses TCP for transport",
			"It has a 12-bit network identifier",
			"It uses VTEPs to encapsulate and de-encapsulate frames"
		],
		"answer": 3,
		"explanation": "VTEPs connect between Overlay and Underlay network and they are responsible for encapsulating frame into VXLAN packets to send across IP network (Underlay) then decapsulating when the packets leaves the VXLAN tunnel."
	},
	{
		"sourceQuestionNumber": 63,
		"id": "ccnp-encor-part4-q63",
		"prompt": "Drag and drop the code snippets from the bottom onto the blanks in the script to convert a Python object into a JSON string. Not all options are used.",
		"type": "drag_drop",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3"
		],
		"choices": [
			"data",
			"JSONEncoder",
			"encode",
			"decode",
			"JSONDecoder"
		],
		"answer": [
			1,
			2,
			0
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"exhibit": "import json\ndata = {\n    \"measurement\": \"cefcFRUPowerOperStatus\",\n    \"maxDataPoints\": 45,\n    \"alert\": True,\n    \"errorDescription\": None,\n    \"devices\": [{\"model\": \"Cisco 4331 ISR\"}, {\"model\": \"Cisco 3500 S\"}]\n}\nobj = json.<BLANK 1>().<BLANK 2>(<BLANK 3>)\nprint(obj)",
		"exhibitLabel": "Python script",
		"explanation": "JSONEncoder class is used for serialization of any Python object while performing encoding. It contains three different methods of encoding which are: + default(obj) – Implemented in the subclass and return serialize object for o object. + encode(obj) – Same as JSON dumps Python method return JSON string of Python data structure. + iterencode(obj) – Represent string one by one and encode object. Therefore the complete code should be: obj = json.JSONEncoder().encode(data)"
	},
	{
		"sourceQuestionNumber": 64,
		"id": "ccnp-encor-part4-q64",
		"prompt": "The DevOps team noticed missing NetFlow data during peak utilization times for remote branches. Which configuration allows for this issue to be minimized or resolved?",
		"type": "single",
		"options": [
			"Configure NetFlow on the in and outbound directions.",
			"Configure long byte counters when specifying a flow record.",
			"Change the transport type from UDP to TCP.",
			"Change the flow monitor to IPv6 from IPv4."
		],
		"answer": 1,
		"explanation": "The “long” keyword enables collecting the total number of bytes or packets from the flow using a 64-bit counter rather than a 32-bit counter.",
		"exhibit": "flow record NetFlow-Record\nmatch ipv4 protocol\nmatch ipv4 source address\nmatch ipv4 destination address\nmatch transport source-port\nmatch transport destination-port\ncollect counter bytes\ncollect counter packets\nflow exporter NetFlow-Exporter\ndestination 192.168.0.254\ntransport udp 2055\nflow monitor NetFlow-Monitor\nexporter NetFlow-Exporter\nrecord NetFlow-Record\ninterface GigabitEthernet0/0\nip flow monitor NetFlow-Monitor input",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 65,
		"id": "ccnp-encor-part4-q65",
		"prompt": "How does a Type 1 hypervisor function?",
		"type": "single",
		"options": [
			"It runs directly on a physical server and includes its own operating system",
			"It runs on a virtual server and includes its own operating system",
			"It runs directly on a physical server and depends on a previously installed operating system",
			"It runs on a virtual server and depends on a previously installed operating systems"
		],
		"answer": 0,
		"explanation": "There are two types of hypervisors: type 1 and type 2 hypervisor. In type 1 hypervisor (or native hypervisor), the hypervisor is installed directly on the physical server. Then instances of an operating system (OS) are installed on the hypervisor. Type 1 hypervisor has direct access to the hardware resources. Therefore they are more efficient than hosted architectures. Some examples of type 1 hypervisor are VMware vSphere/ESXi, Oracle VM Server, KVM and Microsoft Hyper-V. In contrast to type 1 hypervisor, a type 2 hypervisor (or hosted hypervisor) runs on top of an operating system and not the physical hardware directly. A big advantage of Type 2 hypervisors is that management console software is not required. Examples of type 2 hypervisor are VMware Workstation (which can run on Windows, Mac and Linux) or Microsoft Virtual PC (only runs on Windows)."
	},
	{
		"sourceQuestionNumber": 66,
		"id": "ccnp-encor-part4-q66",
		"prompt": "What is the purpose of data modeling languages?",
		"type": "single",
		"options": [
			"to provide a framework to describe data flow patterns in networks",
			"to translate encoded data for interoperability between different CPU architectures",
			"to specify algorithms necessary to decode binary-encoded protocol data units",
			"to describe a data schema convertible into any data encoding format"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 67,
		"id": "ccnp-encor-part4-q67",
		"prompt": "A network engineer must permit administrators to automatically authenticate if there is no response from either of the AAA servers. Which configuration achieves these results?",
		"type": "single",
		"options": [
			"aaa authentication login default group radius none",
			"aaa authentication login default group radius",
			"aaa authentication enable default group radius local",
			"aaa authentication login default group tacacs+ line"
		],
		"answer": 0,
		"explanation": "If “automatically authenticate” means no authentication is required then answer D is correct with keyword “none” (requires no authentication if “radius” servers fails). If “automatically authenticate” means authentication with local database of the router then answer C is correct with keyword “local” (requires authentication with local username & password). But maybe this question implied “no authentication is required” so answer D is better.",
		"exhibit": "Router# show running-config\n! lines omitted for brevity\nenable secret 5 $dfe£w525£fd$@SR@D2d2d2f\nusername cisco password 0 cisco\naaa new-model\nradius-server host 10.11.11.11 auth-port 1312 acct-port 1646\nradius-server host 10.11.11.12 auth-port 1645 acct-port 1646\nradius-server key cisco123",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 68,
		"id": "ccnp-encor-part4-q68",
		"prompt": "High bandwidth utilization is occurring on interface Gig0/1 of a router. An engineer must identify the flows that are consuming the most bandwidth. Cisco Catalyst Center is used as a flow exporter and is configured with the IP address 192.168.23.1 and UDP port 23000. Which configuration must be applied to set NetFlow data export and capture on the router?",
		"type": "single",
		"options": [
			"R1(config)# ip flow-export R1(config)# ip flow-export destination 192.168.23.1 23000 R1(config)# interface Gig0/1 R1(config-if)# ip flow monitor",
			"R1(config)# ip flow-export R1(config)# ip flow-export destination 192.168.23.1 R1 (config)# interface Gig0/1 R1(config-if)# collect counter bytes R1(config-if)# collect counter packets",
			"R1(config)# ip flow-export version 9 R1(config)# ip flow-export destination 192.168.23.1 23000 R1(config)# interface Gig0/1 R1(config-if)# ip flow ingress R1(config-if)# ip flow egress",
			"R1(config)# ip flow-export version 9 R1(config)# ip flow-export destination 192.168.23.1 23000 R1(config)# interface Gig0/1 R1(config-if)# ip flow-top-talkers"
		],
		"answer": 2,
		"explanation": "The default UDP port is 2055 but we need port 23000 in this question so we have to manually configure it with “ip flow-export destination 192.168.23.1 23000” command. Also the “collect counter bytes” & “collect counter packets” must be placed under flow record, not under interface mode -> Option B is not correct. The syntax of “ip flow monitor …” command is ip flow monitor {monitor_name} -> Option A is not correct. The “top talkers” feature must be configured under global configuration mode, not interface mode -> Option D is not correct. -> Only Option C is left."
	},
	{
		"sourceQuestionNumber": 69,
		"id": "ccnp-encor-part4-q69",
		"prompt": "What is the result of this python code?",
		"type": "single",
		"options": [
			"0",
			"7.5",
			"7",
			"1"
		],
		"answer": 3,
		"explanation": "The % symbol in Python is called the Modulo Operator. It returns the remainder of dividing the left hand operand by right hand operand."
	},
	{
		"sourceQuestionNumber": 70,
		"id": "ccnp-encor-part4-q70",
		"prompt": "Which configuration saves the running configuration to the startup configuration and logs a “saving configuration automatically” message when a syslog message that contains “SYS-5-CONFIG_I” is received’",
		"type": "single",
		"options": [
			"event manager applet saveconfig event syslog pattern 'SYS-5-CONFIG_I' period 1 event track 1 action 1.0 cli command 'write mem' action 2.0 syslog msg 'saving configuration automatically'",
			"event manager applet save_config action 1.0 string match 'SYS-5-CONFIG_I' save_config action 2.0 cli command 'write mem' action 3.0 syslog msg 'saving configuration automatically'",
			"event manager applet save_config event syslog pattern 'SYS-5-CONFIG_I' period 1 action 1.0 cli command 'end' action 2.0 cli command 'write mem action 3.0 syslog msg 'saving configuration automatically'",
			"event manager applet save_config event syslog pattern 'SYS-5-CONFIG_I' period 1 action 1.0 cli command 'write mem' action 2.0 syslog msg 'saving configuration automatically'"
		],
		"answer": 3,
		"explanation": "To use the “string match” keyword, we should use “?” and “*” to match the whole string or it will return false. For example we should use: action 1.0 string match “*SYS-5-CONFIG_I*” save_config When we receive the pattern “SYS-5-CONFIG_I”, that means we have just configured something and exited configuration mode. In the example below, we will see the syslog “%SYS-5-CONFIG_I” message after exit the configuration mode: -> Therefore we don’t need the “end” command -> Option D is correct."
	},
	{
		"sourceQuestionNumber": 71,
		"id": "ccnp-encor-part4-q71",
		"prompt": "The NETCONF object is sent to a Cisco IOS XE switch. What is the purpose of the object?",
		"type": "single",
		"options": [
			"View the configuration of all GigabitEthernet interfaces.",
			"Set the description of interface GigabitEthernet1 to “1”.",
			"Discover the IP address of interface GigabitEthernet.",
			"Remove the IP address from interface GigabitEthernet1."
		],
		"answer": 2,
		"explanation": "The selection node is “ip” (<ip></ip>) therefore the router will return the IP address of that GigabitEthernet interface. Good reference: https://netdevops.me/2020/netconf-subtree-filtering-by-example/",
		"exhibit": "<?xml version=\"1.0\"?>\n<nc:rpc message-id=\"101\" xmlns:nc=\"urn:ietf:params:xml:ns:yang:ietf-netconf-base:1.0\">\n  <nc:get>\n    <nc:filter type=\"subtree\">\n      <native xmlns=\"http://cisco.com/ns/yang/ned/ios\">\n        <interface>\n          <GigabitEthernet>\n            <name>1</name>\n            <ip/>\n          </GigabitEthernet>\n        </interface>\n      </native>\n    </nc:filter>\n  </nc:get>\n</nc:rpc>",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 72,
		"id": "ccnp-encor-part4-q72",
		"prompt": "What is a characteristic of Catalyst Center Northbound APIs?",
		"type": "single",
		"options": [
			"They simplify the management of network infrastructure devices",
			"They enable automation of network infrastructure based on intent",
			"They utilize multivendor support APIs",
			"They utilize RESTCONF"
		],
		"answer": 1,
		"explanation": "Software-Defined Access (SDA) uses the software-defined architectural model, with a controller and various APIs. At the center sits the Digital Network Architecture (DNA) Center controller. Catalyst Center is the controller for SDA networks."
	},
	{
		"sourceQuestionNumber": 73,
		"id": "ccnp-encor-part4-q73",
		"prompt": "An engineer must configure router R1 to validate user logins via RADIUS and fall back to the local user database if the RADIUS server is not available. Which configuration must be applied?",
		"type": "single",
		"options": [
			"aaa authorization exec default radius local",
			"aaa authorization exec default radius",
			"aaa authentication exec default radius local",
			"aaa authentication exec default radius"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 74,
		"id": "ccnp-encor-part4-q74",
		"prompt": "How does a Type 2 hypervisor function?",
		"type": "single",
		"options": [
			"It enables other operating systems to run on it.",
			"It is installed as an application on an already installed operating system.",
			"It runs on a virtual server and includes its own operating system,",
			"It runs directly on a physical server and includes its own operating system."
		],
		"answer": 1,
		"explanation": "There are two types of hypervisors: type 1 and type 2 hypervisor. In type 1 hypervisor (or native hypervisor), the hypervisor is installed directly on the physical server. Then instances of an operating system (OS) are installed on the hypervisor. Type 1 hypervisor has direct access to the hardware resources. Therefore they are more efficient than hosted architectures. Some examples of type 1 hypervisor are VMware vSphere/ESXi, Oracle VM Server, KVM and Microsoft Hyper-V. In contrast to type 1 hypervisor, a type 2 hypervisor (or hosted hypervisor) runs on top of an operating system and not the physical hardware directly. A big advantage of Type 2 hypervisors is that management console software is not required. Examples of type 2 hypervisor are VMware Workstation (which can run on Windows, Mac and Linux) or Microsoft Virtual PC (only runs on Windows)."
	},
	{
		"sourceQuestionNumber": 75,
		"id": "ccnp-encor-part4-q75",
		"prompt": "An engineer is troubleshooting a connectivity issue and executes a traceoute. What does the result confirm?",
		"type": "single",
		"options": [
			"The protocol is unreachable",
			"The probe timed out",
			"The destination server reported it is too busy",
			"The destination port is unreachable"
		],
		"answer": 1,
		"explanation": "In Cisco routers, the codes for a traceroute command reply are: ! — success * — time out N — network unreachable H — host unreachable P — protocol unreachable A — admin denied Q — source quench received (congestion) ? — unknown (any other ICMP message)",
		"exhibit": "Router# traceroute 10.10.10.1\nType escape sequence to abort.\nTracing the route to 10.10.10.1\n1       10.0.0.1    5 msec   5 msec  5 msec\n2       10.5.0.1   15 msec  17 msec  17 msec\n3       10.10.10.1     *        *       *",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 76,
		"id": "ccnp-encor-part4-q76",
		"prompt": "Which protocol does Cisco Catalyst SD-WAN use to protect control plane communication?",
		"type": "single",
		"options": [
			"IPsec",
			"OMP",
			"DTLS",
			"STUN"
		],
		"answer": 2,
		"explanation": "The vSmart controller, which is the centralized brain of the Cisco SD-WAN solution, establishes and maintains DTLS or TLS connections to all Cisco SD-WAN devices in the overlay network: to the routers, the vBond orchestrators, to Cisco vManage, and to other vSmart controllers. These connections carry control plane traffic."
	},
	{
		"sourceQuestionNumber": 77,
		"id": "ccnp-encor-part4-q77",
		"prompt": "CR2 and CR3 are configured with OSPF. Which configuration, when applied to CR1, allows CR1 to exchange OSPF information with CR2 and CR3 but not with other network devices or on new interfaces that are added to CR1?",
		"type": "single",
		"options": [
			"router ospf 1 network 10.165.231.0 0.0.0.255 area 0 network 172.27.206.0 0.0.0.255 area 0 network 172.24.206.0 0.0.0.255 area 0 passive-interface GigabitEthernet0/2",
			"router ospf 1 network 10.0.0.0 0.255.255.255 area 0 network 172.16.0.0 0.15.255.255 area 0 passive-interface GigabitEthernet0/2",
			"router ospf 1 network 0.0.0.0 255.255.255.255 area 0 passive-interface GigabitEthernet0/2",
			"interface Gi0/2 ip ospf 1 area 0 ! router ospf 1 passive-interface GigabitEthernet0/2"
		],
		"answer": 0,
		"explanation": "By using the correct and exact network and subnet masks, CR1 will not turn on OSPF on new interfaces and it cannot exchange OSPF with other network devices by other interfaces than Gi0/0 & Gi0/1. In this question we should understand that these commands make sure CR1 cannot form OSPF neighbor relationship with other routers directly (on a new interface). If it is connected through a switch then surely it can form OSPF neighbor relationship. For example if we add a new router to SW3 in the 10.165.231.0/24 subnet then surely it will create OSPF neighbor relationshipo with CR1. Answer “router ospf 1 network 0.0.0.0 255.255.255.255 area 0 passive-interface GigabitEthernet0/2″ is not correct because if CR1 has a new interface then OSPF will also be turned on that interface. Answer “interface Gi0/2 ip ospf 1 area 0 ! router ospf 1 passive-interface GigabitEthernet0/2″ is not correct as OSPF is not run on Gi0/1 and CR1 and CR3 cannot exchange OSPF information.",
		"exhibitImage": "/images/encor-part4/redrawn/q77.svg"
	},
	{
		"sourceQuestionNumber": 78,
		"id": "ccnp-encor-part4-q78",
		"prompt": "Drag and drop the QoS mechanisms from the left onto their descriptions on the right.",
		"type": "drag_drop",
		"items": [
			"A bandwidth-management technique that delays datagrams",
			"A tool to enforce rate limiting on ingress or egress",
			"The portion of the 802.1Q header used to classify packets"
		],
		"choices": [
			"shaping",
			"policing",
			"CoS"
		],
		"answer": [
			0,
			1,
			2
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false,
		"explanation": "Class of Service (CoS) is a 3 bit field within an Ethernet frame header when we use 802.1q which supports virtual LANs on an Ethernet network. This field specifies a priority value which is between 0 and 63 inclusive which can be used in the Quality of Service (QoS) to differentiate traffic. Traffic policing is also known as rate limiting as it propagates bursts. When the traffic rate reaches the configured maximum rate (or committed information rate), excess traffic is dropped (or remarked). The result is an output rate that appears as a saw-tooth with crests and troughs. Traffic shaping retains excess packets in a queue and then schedules the excess for later transmission over increments of time -> It causes delay."
	},
	{
		"sourceQuestionNumber": 79,
		"id": "ccnp-encor-part4-q79",
		"prompt": "What is the process for moving a virtual machine from one host machine to another with no downtime?",
		"type": "single",
		"options": [
			"live migration",
			"multisite replication",
			"high availability",
			"disaster recovery"
		],
		"answer": 0,
		"explanation": "Live migration refers to the process of moving a running virtual machine or application between different physical machines without disconnecting the client or application. Memory, storage, and network connectivity of the virtual machine are transferred from the original guest machine to the destination. An example of live migration tool is VMware vSphere vMotion."
	},
	{
		"sourceQuestionNumber": 80,
		"id": "ccnp-encor-part4-q80",
		"prompt": "An engineer applies this configuration to router R1. How does R1 respond when the user ‘cisco’ logs in?",
		"type": "single",
		"options": [
			"It places the user into EXEC mode but permits the user to execute only the show startup-config command",
			"It displays the startup config and then terminates the session",
			"It places the user into EXEC mode and permits the user to execute any command",
			"It displays the startup config and then permits the user to execute commands"
		],
		"answer": 1,
		"explanation": "The line “username cisco autocommand show startup-config” causes the specified command (“show startup- config” in this case) to be issued automatically after the user logs in. After the “autocommand” is executed, the user is logged out and the session is disconnected, unless you configure the “username user nohangup” option, which causes the session to remain active, giving the operator another login prompt. The “noescape” keyword prevents a user from using an escape character on the host to which that user is connected.",
		"exhibit": "username cisco privilege 15 noescape secret 5 F7u$9cyE438490035m8TQ$nv&6502x\nusername cisco autocommand show startup-config\naaa authentication login default local-case enable\naaa authorization exec default local",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 81,
		"id": "ccnp-encor-part4-q81",
		"prompt": "Which policy feature is used with TrustSec to provide endpoint entitlement in an enterprise network?",
		"type": "single",
		"options": [
			"security group tags",
			"access control lists",
			"virtual local area network",
			"virtual routing and forwarding"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 82,
		"id": "ccnp-encor-part4-q82",
		"prompt": "A network architect has partially configured static NAT. Which commands should be added to complete the configuration?",
		"type": "single",
		"options": [
			"R1(config)#interface GigabitEthernet0/0\nR1(config-if)#ip pat inside\nR1(config)#interface GigabitEthernet0/1\nR1(config-if)#ip pat outside",
			"R1(config)#interface GigabitEthernet0/0\nR1(config-if)#ip nat outside\nR1(config)#interface GigabitEthernet0/1\nR1(config-if)#ip nat inside",
			"R1(config)#interface GigabitEthernet0/0\nR1(config-if)#ip pat outside\nR1(config)#interface GigabitEthernet0/1\nR1(config-if)#ip pat inside",
			"R1(config)#interface GigabitEthernet0/0\nR1(config-if)#ip nat inside\nR1(config)#interface GigabitEthernet0/1\nR1(config-if)#ip nat outside"
		],
		"answer": 1,
		"explanation": "The syntax of NAT command is ip nat inside source static local-ip global-ip so we can deduce the first IP address is the local IP address where we apply “ip nat inside” command and the second IP address is the global IP address where we apply “ip nat outside” command.",
		"exhibitImage": "/images/encor-part4/redrawn/q82.svg",
		"exhibit": "R1(config)# ip nat inside source static 10.70.5.1 10.45.1.7",
		"exhibitLabel": "Exhibit"
	},
	{
		"sourceQuestionNumber": 83,
		"id": "ccnp-encor-part4-q83",
		"prompt": "Which API does Cisco Catalyst Center use to retrieve information about images?",
		"type": "single",
		"options": [
			"SWIM",
			"PnP",
			"Img-Mgmt",
			"Client Health"
		],
		"answer": 0,
		"explanation": "Cisco DNA Center SWIM uses the Cisco Automatic Software Distribution (ASD) service to access metadata and download software images for devices."
	}
];
