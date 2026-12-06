import { splitPromptExhibit } from "../../../../../../utils/splitPromptExhibit.js";

const q2Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q2.png", import.meta.url).href;
const q4Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q4.png", import.meta.url).href;
const q6Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q6.png", import.meta.url).href;
const q15Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q15.png", import.meta.url).href;
const q16Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q16.png", import.meta.url).href;
const q17Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q17.png", import.meta.url).href;
const q20Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q20.png", import.meta.url).href;
const q25Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q25.png", import.meta.url).href;
const q26Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q26.png", import.meta.url).href;
const q27Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q27.png", import.meta.url).href;
const q33Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q33.png", import.meta.url).href;
const q56Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q56.png", import.meta.url).href;
const q69Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q69.png", import.meta.url).href;
const q73Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q73.png", import.meta.url).href;
const q75Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q75.png", import.meta.url).href;
const q77Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q77.png", import.meta.url).href;
const q80Exhibit = new URL("../../../../../../assets/ccnp-encor-part1/q80.png", import.meta.url).href;

const rawPart1Questions = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part1-q1",
		"type": "multi",
		"prompt": "Which two security mechanisms are used by Cisco Threat Defense to gain visibility into the most dangerous \ncyber threats? (Choose two)",
		"options": [
			"dynamic enforce policy",
			"file reputation",
			"virtual private networks",
			"Traffic Telemetry",
			"VLAN segmentation"
		],
		"answer": [
			1,
			3
		]
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part1-q2",
		"type": "match",
		"prompt": "Drag and drop the code snippets from the bottom onto the blanks in the code to construct a request that \nconfigures a deny rule on an access list.",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3",
			"Blank 4"
		],
		"choices": [
			"access-list-seq-rule",
			"deny",
			"ip",
			"dst-any"
		],
		"answer": [
			0,
			1,
			2,
			3
		],
		"matchStyle": "assign"
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part1-q3",
		"type": "multi",
		"prompt": "Which two operations are valid for RESTCONF? (Choose two)",
		"options": [
			"HEAD",
			"REMOVE",
			"PULL",
			"GET",
			"ADD",
			"PUSH"
		],
		"answer": [
			0,
			3
		]
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part1-q4",
		"type": "single",
		"prompt": "Refer to the exhibit. \nA network administrator must configure router B to allow traffic only from network 10.100.2.0 to networks \noutside of router B. Which configuration must be applied?",
		"options": [
			"RouterB(config)# access-list 101 permit ip \n10.100.2.0 0.0.0.255 any",
			"RouterB(config)# access-list 101 permit ip \n10.100.3.0 0.0.0.255 any \n\nRouterB(config)# access-list 101 deny any \n! \nRouterB(config)# int g0/0/0 \nRouterB(config-if)# ip access-group 101 out \nRouterB(config)# access-list 101 deny any \nRouterB(config)# int g0/0/0 \nRouterB(config-if)# ip access-group 101 out \n! \nRouterB(config)# int g0/0/1 \nRouterB(config-if)# ip access-group 101 out",
			"RouterB(config)# access-list 101 permit ip \n10.100.2.0 0.0.0.255 any \nRouterB(config)# access-list 101 deny any \n! \nRouterB(config)# int g0/0/2 \nRouterB(config-if)# ip access-group 101 in",
			"RouterB(config)# access-list 101 permit ip \n10.100.2.0 0.0.0.255 any \nRouterB(config)# int g0/0/0 \nRouterB(config-if)# ip access-group 101 out \n! \nRouterB(config)# int g0/0/1 \nRouterB(config-if)# ip access-group 101 out"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part1-q5",
		"type": "match",
		"prompt": "Drag and drop the Cisco SD-Access solution areas from the left onto the protocols they use on the right.",
		"items": [
			"Fabric Security Policy",
			"Fabric control Plane",
			"Fabric data plane",
			"external connectivity from fabric"
		],
		"choices": [
			"CTS",
			"LISP",
			"VXLAN",
			"BGP"
		],
		"answer": [
			0,
			1,
			2,
			3
		],
		"matchStyle": "assign"
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part1-q6",
		"type": "match",
		"prompt": "Drag and drop the code snippets from the bottom onto the blanks in the script to convert a Python object \ninto a compact JSON object by removing space characters. Not all options are used.",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3"
		],
		"choices": [
			"?dumps?",
			"data",
			"separators=(?,?, ?:?)",
			"?loads?"
		],
		"answer": [
			0,
			1,
			2
		]
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part1-q7",
		"type": "single",
		"prompt": "Which configuration restricts the amount of SSH that a router accepts to 100 kbps?",
		"options": [
			"class-map match-all CoPP_SSH\nmatch access-group name CoPP_SSH\n!\npolicy-map CoPP_SSH\nclass CoPP_SSH\npolice cir 100000\nexceed-action drop\n!\n!\n!\ninterface GigabitEthernet0/1\nip address 209.165.200.225\n255.255.255.0\nip access-group CoPP_SSH out\nduplex auto\nspeed auto\nmedia-type rj45\nservice-policy input CoPP_SSH\n!\nip access-list extended CoPP_SSH\npermit tcp any any eq 22\n!",
			"class-map match-all CoPP_SSH\nmatch access-group name CoPP_SSH\n!\npolicy-map CoPP_SSH\nclass CoPP_SSH\npolice cir CoPP_SSH\nexceed-action drop\n!\n!\n!\ninterface GigabitEthernet0/1\nip address 209.165.200.225\n255.255.255.0\nip access-group CoPP_SSH out\nduplex auto\nspeed auto\nmedia-type rj45\nservice-policy input CoPP_SSH\n!\nip access-list extended CoPP_SSH\ndeny tcp any any eq 22\n!",
			"class-map match-all CoPP_SSH\nmatch access-group name CoPP_SSH\n!\npolicy-map CoPP_SSH\nclass CoPP_SSH\npolice cir 100000\nexceed-action drop\n!\n!\n!\ncontrol-plane\nservice-policy input CoPP_SSH\n!\nip access-list extended CoPP_SSH\npermit tcp any any eq 22\n!",
			"class-map match-all CoPP_SSH\nmatch access-group name CoPP_SSH\n!\npolicy-map CoPP_SSH\nclass CoPP_SSH\npolice cir 100000\nexceed-action drop\n!\n!\n!\ncontrol-plane transit\nservice-policy input CoPP_SSH\n!\nip access-list extended CoPP_SSH\npermit tcp any any eq 22\n!"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part1-q8",
		"type": "single",
		"prompt": "Refer to the exhibit. Which command must be configured for RESTCONF to operate on port 8888?",
		"options": [
			"ip http port 8888",
			"restconf port 8888",
			"ip http restconf port 8888",
			"restconf http port 8888"
		],
		"answer": 0,
		"exhibit": "restconf\n!\nip http server\nip http authentication local\nip http secure-server\n!"
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part1-q9",
		"type": "single",
		"prompt": "What is one primary REST security design principle?",
		"options": [
			"password hash",
			"fail-safe defaults",
			"adding a timestamp in requests",
			"OAuth"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part1-q10",
		"type": "single",
		"prompt": "Which action is a LISP ITR responsible for?",
		"options": [
			"responding to map-request messages",
			"finding EID-to-RLOC mappings",
			"accepting registration requests from ETRs",
			"forwarding user data traffic"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 11,
		"id": "ccnp-encor-part1-q11",
		"type": "multi",
		"prompt": "An engineer modifies the existing ISE guest portal URL to use a static FQDN. Users immediately report that \nthey receive certificate errors when they are redirected to the new page. Which two additional configuration \nsteps are needed to implement the change? (Choose two)",
		"options": [
			"Create and sign a new CSR that contains the static FQDN entry",
			"Add the FQDN entry under the WLC virtual interface",
			"Manually configure the hosts file on each user device",
			"Disable HTTPS on the WLC under the Management menu",
			"Add a new DNS record to resolve the FQDN to the PSN IP address"
		],
		"answer": [
			0,
			4
		]
	},
	{
		"sourceQuestionNumber": 12,
		"id": "ccnp-encor-part1-q12",
		"type": "single",
		"prompt": "In a Cisco Catalyst switch equipped with two supervisor modules an administrator must temporally remove \nthe active supervisor from the chassis to perform hardware maintenance on it. Which mechanism ensure that \nthe active supervisor removal is not disruptive to the network operation?",
		"options": [
			"NSF/NSR",
			"SSO",
			"HSRP",
			"VRRP"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 13,
		"id": "ccnp-encor-part1-q13",
		"type": "single",
		"prompt": "Which JSON script is properly formatted?",
		"options": [
			"{ \n\"car\":[ \n{ \n\"type\":\"Ford\", \n\"color\":\"red\", \n\"year\":\"1998\" \n} \n] \n}",
			"\"truck\":[ \n{ \n\"type\":\"Dodge\", \n\"color\":\"blue\", \n\"year\":\"2015\" \n} \n]",
			"[ \n\"book\":{ \n\"title\":\"Engineering\" \n, \n\"grade\":\"11\", \n\"edition\":\"4\". \n} \n]",
			"{ \"device\": \n{[ \n\"type\":\"switch, \n\"model\":\"Catalyst\", \n\"mac\":\"00:46:10:06:93:55\", \n] \n} \n}"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 14,
		"id": "ccnp-encor-part1-q14",
		"type": "single",
		"prompt": "Which encryption hashing algorithm does NTP use for authentication?",
		"options": [
			"SSL",
			"AES256",
			"AES128",
			"MD5"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 15,
		"id": "ccnp-encor-part1-q15",
		"type": "single",
		"prompt": "Refer to the exhibit. \n\nAn engineer configures the trunk and proceeds to configure an ERSPAN session to monitor VLANs 10, 20, and \n30. Which command must be added to complete this configuration?",
		"options": [
			"Device(config-mon-erspan-src-dst)# mtu 1460",
			"Device(config-mon-erspan-src-dst)# no vrf 1",
			"Device(config-mon-erspan-src-dst)# erspan id 6",
			"Device(config-mon-erspan-src)# no filter vlan 30"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 16,
		"id": "ccnp-encor-part1-q16",
		"type": "match",
		"prompt": "Drag and drop the snippets onto the blanks within the code to create an EEM script that adds an entry to a \nlocally stored text file with a timestamp when a configuration change is made. Not all options are used.",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3"
		],
		"choices": [
			"event cli pattern",
			"?enable?",
			"event syslog pattern",
			"?conf t?",
			"| append flash",
			"flash"
		],
		"answer": [
			2,
			1,
			4
		]
	},
	{
		"sourceQuestionNumber": 17,
		"id": "ccnp-encor-part1-q17",
		"type": "single",
		"prompt": "Refer to the exhibit. \nWhich command when applied to the Atlanta router reduces type 3 LSA flooding into the backbone area and \nsummarizes the inter-area routes on the Dallas router?",
		"options": [
			"Atlanta(config-route)#area 0 range 192.168.0.0 255.255.252.0",
			"Atlanta(config-route)#area 1 range 192.168.0.0 255.255.252.0",
			"Atlanta(config-route)#area 0 range 192.168.0.0 255.255.248.0",
			"Atlanta(config-route)#area 1 range 192.168.0.0 255.255.248.0"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 18,
		"id": "ccnp-encor-part1-q18",
		"type": "single",
		"prompt": "Refer to the exhibit. What is output by this code?",
		"options": [
			"0 5",
			"0 1 2 3 4 5",
			"0 1 2 3 4",
			"(0,5)"
		],
		"answer": 2,
		"exhibit": "for x in range(5):\n    print(x)"
	},
	{
		"sourceQuestionNumber": 19,
		"id": "ccnp-encor-part1-q19",
		"type": "single",
		"prompt": "What is a benefit of YANG modules?",
		"options": [
			"tightly coupled models with encoding to improve performance",
			"easier multivendor interoperability provided by common or industry models",
			"avoidance of ecosystem fragmentation by having fixed modules that cannot be changed",
			"single protocol and model coupling to simplify maintenance and support"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 20,
		"id": "ccnp-encor-part1-q20",
		"type": "single",
		"prompt": "Refer to the exhibit. \n\nWhich configuration change ensures that R1 is the active gateway whenever it is in a functional state for the \n172.30.110.0/24 network?",
		"options": [
			"R1 \nstandby 1 preempt \nR2 \nstandby 1 priority \n90",
			"R1 \nstandby 1 preempt \nR2 \nstandby 1 priority \n100",
			"R2 \nstandby 1 priority \n100 \nstandby 1 preempt",
			"R2 \nstandby 1 priority \n110 \nstandby 1 preempt"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 21,
		"id": "ccnp-encor-part1-q21",
		"type": "single",
		"prompt": "What is contained in the VXLAN header?",
		"options": [
			"VXLAN network identifier",
			"source and destination RLOC ID",
			"endpoint ID",
			"original Layer 2 VLAN ID"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 22,
		"id": "ccnp-encor-part1-q22",
		"type": "single",
		"prompt": "Refer to the exhibit. What is displayed when the code is run?",
		"options": [
			"The answer is 25",
			"The answer is 70",
			"The answer is 5",
			"The answer is 100"
		],
		"answer": 0,
		"exhibit": "def main():\n    print(\"The answer is \" + str(magic(5)))\n\ndef magic(num):\n    try:\n        answer = num + 2 * 10\n    except:\n        answer = 100\n    return answer\n\nmain()"
	},
	{
		"sourceQuestionNumber": 23,
		"id": "ccnp-encor-part1-q23",
		"type": "multi",
		"prompt": "Which two steps are required for a complete Cisco Catalyst Center upgrade? (Choose two)",
		"options": [
			"golden image selection",
			"automation backup",
			"proxy configuration",
			"application updates",
			"system update"
		],
		"answer": [
			3,
			4
		]
	},
	{
		"sourceQuestionNumber": 24,
		"id": "ccnp-encor-part1-q24",
		"type": "single",
		"prompt": "Which function is performed by SD-WAN Controller in the Cisco SD-WAN architecture?",
		"options": [
			"redistribution between OMP and other routing protocols",
			"facilitation of NAT detection and traversal",
			"distribution of centralized policies",
			"execution of localized policies"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 25,
		"id": "ccnp-encor-part1-q25",
		"type": "single",
		"prompt": "Refer to the exhibit. \nWhy does the OSPF neighborship fail between the two interfaces?",
		"options": [
			"The IP subnet mask is not the same.",
			"There is a mismatch in the OSPF interface network type.",
			"The OSPF timers are different.",
			"The MTU is nor the same."
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 26,
		"id": "ccnp-encor-part1-q26",
		"type": "single",
		"prompt": "Refer to the exhibit. \nClients \nare reporting an issue with the voice traffic from the branch site to the central site. What is the cause of this \nissue?",
		"options": [
			"The voice traffic is using the link with less available bandwidth",
			"There is a high delay on the WAN links",
			"There is a routing loop on the network",
			"Traffic is load-balancing over both links, causing packets to arrive out of order"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 27,
		"id": "ccnp-encor-part1-q27",
		"type": "single",
		"prompt": "Refer to the exhibit. \nAn engineer must deny HTTP traffic from host A to host B while allowing all other communication between \nthe hosts. Which command set accomplishes this task?",
		"options": [
			"SW1(config)# ip access-list extended DENY- \nHTTP \nSW1(config-ext-nacl)#permit tcp host 10.1.1.10 \nhost 10.1.1.20 eq www \nSW1(config)# ip access-list extended \nMATCH_ALL \nSW1(config-ext-nacl)# permit ip any any \nSW1(config)# vlan access-map HOST-A-B 10 \nSW1(config-access-map)# match ip address \nDENY-HTTP \nSW1(config-access-map)# action drop \nSW1(config)# vlan access-map HOST-A-B 20 \nSW1(config-access-map)# match ip address \nMATCH_ALL \nSW1(config-access-map)# action forward \nSW1(config)# vlan filter HOST-A-B vlan 10",
			"SW1(config)# mac access-list extended HOST- \nA-B \nSW1(config-ext-macl)# permit host \naaaa.bbbb.cccc aaaa.bbbb.dddd \nSW1(config)# ip access-list extended DENY- \nHTTP \nSW1(config-ext-nacl)#permit tcp host 10.1.1.10 \nhost 10.1.1.20 eq www \nSW1(config)# vlan access-map DROP-MAC 10 \nSW1(config-access-map)# match mac address \nHOST-A-B \nSW1(config-access-map)# action forward \nSW1(config)# vlan access-map HOST-A-B 20 \nSW1(config-access-map)# match ip address \nDENY-HTTP \nSW1 (config-access-map)# action drop \nSW1(config)# vlan filter HOST-A-B vlan 10",
			"SW1(config)# mac access-list extended HOST- \nA-B \nSW1(config-ext-macl)# permit host \naaaa.bbbb.cccc aaaa.bbbb.dddd \nSW1(config)# ip access-list extended DENY- \nHTTP",
			"SW1(config)# ip access-list extended DENY- \nHTTP \nSW1(config-ext-nacl)#deny tcp host 10.1.1.10 \nhost 10.1.1.20 eq www \nSW1(config)# ip access-list extended \nMATCH_ALL \n\nSW1(config-ext-nacl)#deny tcp host 10.1.1.10 \nhost 10.1.1.20 eq www \nSW1(config)# vlan access-map DROP-MAC 10 \nSW1(config-access-map)# match mac address \nHOST-A-B \nSW1(config-access-map)# action drop \nSW1(config)# vlan access-map HOST-A-B 20 \nSW1(config-access-map)# match ip address \nDENY-HTTP \nSW1(config-access-map)# action drop \nSW1(config)# vlan filter HOST-A-B vlan 10 \nSW1(config-ext-nacl)# permit ip any any \nSW1(config)# vlan access-map HOST-A-B 10 \nSW1(config-access-map)# match ip address \nDENY-HTTP \nSW1(config-access-map)# action drop \nSW1(config)# vian access-map HOST-A-B 20 \nSW1(config-access-map)# match ip address \nMATCH_ALL \nSW1(config-access-map)# action forward \nSW1(config)# vlan filter HOST-A-B vlan 10"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 28,
		"id": "ccnp-encor-part1-q28",
		"type": "single",
		"prompt": "Which virtualization component creates VMs and performs hardware abstraction that allows multiple VMs to \nrun at the same time?",
		"options": [
			"rkt",
			"Docker",
			"container",
			"hypervisor"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 29,
		"id": "ccnp-encor-part1-q29",
		"type": "single",
		"prompt": "Refer to the exhibit. A network engineer must log in to the router via the console, but the RADIUS servers are not reachable. Which credentials allow console access?",
		"options": [
			"the username “cisco” and the password “cisco123”",
			"no username and only the password “test123”",
			"no username and only the password “cisco123”",
			"the username “cisco” and the password “cisco”"
		],
		"answer": 2,
		"exhibit": "Router# show running-config\n! lines omitted for brevity\nusername cisco password 0 cisco\n\naaa authentication login group1 group radius line\naaa authentication login group2 group radius local\naaa authentication login group3 group radius none\n\nline con 0\n password 0 cisco123\n login authentication group1\nline aux 0\n login authentication group3\nline vty 0 4\n password 0 test123\n login authentication group2"
	},
	{
		"sourceQuestionNumber": 30,
		"id": "ccnp-encor-part1-q30",
		"type": "match",
		"prompt": "Drag and drop the LISP components from the left onto the function they perform on the right. Not all options \nare used.",
		"items": [
			"accepts LISP encapsulated map requests",
			"learns of EID prefix mapping entries from an ETR",
			"receives traffic from LISP sites and sends it to non-LISP sites",
			"receives packets from site-facing interfaces"
		],
		"choices": [
			"LISP map resolver",
			"LISP map server",
			"LISP proxy ETR",
			"LISP ITR",
			"LISP ETR"
		],
		"answer": [
			0,
			1,
			2,
			3
		]
	},
	{
		"sourceQuestionNumber": 31,
		"id": "ccnp-encor-part1-q31",
		"type": "match",
		"prompt": "Drag and drop the characteristics from the left onto the correct places on the right.",
		"items": [
			"used to build IP routing tables",
			"used to make layer 2 forwarding decisions",
			"records MAC address, port of arrival, VLAN and timestamps",
			"stores ACL, QoS and other upper layer information"
		],
		"choices": [
			"MAC Address table",
			"TCAM table"
		],
		"answer": [
			1,
			0,
			0,
			1
		]
	},
	{
		"sourceQuestionNumber": 32,
		"id": "ccnp-encor-part1-q32",
		"type": "single",
		"prompt": "Which technology is used to provide Layer 2 and Layer 3 logical networks in the Cisco SD-Access \narchitecture?",
		"options": [
			"underlay network",
			"overlay network",
			"VPN routing/forwarding",
			"easy virtual network"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 33,
		"id": "ccnp-encor-part1-q33",
		"type": "match",
		"prompt": "Drag and drop the snippets onto the blanks within the code to construct a script that advertises the network \nprefix 192.168.5.0/24 into a BGP session. Not all options are used.",
		"items": [
			"Blank 1",
			"Blank 2",
			"Blank 3"
		],
		"choices": [
			"192.168.5.0",
			"255.255.255.0",
			"mask",
			"with-mask",
			"subnet-mask"
		],
		"answer": [
			0,
			2,
			1
		]
	},
	{
		"sourceQuestionNumber": 34,
		"id": "ccnp-encor-part1-q34",
		"type": "single",
		"prompt": "What does Call Admission Control require the client to send in order to reserve the bandwidth?",
		"options": [
			"SIP flow information",
			"Wi-Fi multimedia",
			"traffic specification",
			"VoIP media session awareness"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 35,
		"id": "ccnp-encor-part1-q35",
		"type": "single",
		"prompt": "Which network devices secure API platform?",
		"options": [
			"next-generation intrusion detection systems",
			"Layer 3 transit network devices",
			"content switches",
			"web application firewalls"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 36,
		"id": "ccnp-encor-part1-q36",
		"type": "single",
		"prompt": "What is a characteristic of VXLAN?",
		"options": [
			"It uses TCP for transport.",
			"It has a 12-byte packet header.",
			"It extends Layer 2 and Layer 3 overlay networks over a Layer 2 underlay.",
			"It is a multi-tenant solution."
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 37,
		"id": "ccnp-encor-part1-q37",
		"type": "single",
		"prompt": "What is the function of the fabric control plane node in a Cisco SD-Access deployment?",
		"options": [
			"It is responsible for policy application and network segmentation in the fabric.",
			"It performs traffic encapsulation and security profiles enforcement in the fabric.",
			"It holds a comprehensive database that tracks endpoints and networks in the fabric.",
			"It provides integration with legacy nonfabric-enabled environments."
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 38,
		"id": "ccnp-encor-part1-q38",
		"type": "single",
		"prompt": "Which capability does a distributed virtual switch have?",
		"options": [
			"use floating static routes",
			"provide configuration consistency across the hosts",
			"run dynamic routing protocols",
			"use advanced IPsec encryption algorithms"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 39,
		"id": "ccnp-encor-part1-q39",
		"type": "single",
		"prompt": "Refer to the exhibit. Which code results in the working Python script displaying a list of network devices from the Cisco Catalyst Center?",
		"options": [
			"login = dnac_login(dnac[\"host\"], dnac[\"username\"], dnac[\"password\"])\nnetwork_device_list(dnac, login)\nfor item in dnac_devices:\n    print(dnac_devices.item)",
			"login = dnac_login(dnac[\"host\"], dnac[\"username\"], dnac[\"password\"])\nnetwork_device_list(dnac, login)\nprint(dnac_devices)",
			"network_device_list(dnac[\"host\"], dnac[\"username\"], dnac[\"password\"])\nlogin = dnac_login(dnac)\nprint(dnac_devices)",
			"network_device_list(dnac[\"host\"], dnac[\"username\"], dnac[\"password\"])\nlogin = dnac_login(dnac)\nfor item in dnac_devices:\n    print(dnac_devices.item)"
		],
		"answer": 1,
		"exhibit": "#!/usr/bin/env python3\nfrom env_lab import dnac\nimport json\nimport requests\nimport urllib3\nfrom requests.auth import HTTPBasicAuth\nfrom prettytable import PrettyTable\n\ndnac_devices = PrettyTable(['Hostname', 'Platform Id', 'Software Type', 'Software Version', 'Up Time'])\ndnac_devices.padding_width = 1\n\nheaders = {\n    'content-type': \"application/json\",\n    'x-auth-token': \"\"\n}\n\ndef dnac_login(host, username, password):\n    url = \"https://{}/api/system/v1/auth/token\".format(host)\n    response = requests.request(\"POST\", url, auth=HTTPBasicAuth(username, password), headers=headers, verify=False)\n    return response.json()[\"Token\"]\n\ndef network_device_list(dnac, token):\n    url = \"https://{}/api/v1/network-device\".format(dnac['host'])\n    headers[\"x-auth-token\"] = token\n    response = requests.get(url, headers=headers, verify=False)\n    data = response.json()\n    for item in data['response']:\n        dnac_devices.add_row([item[\"hostname\"], item[\"platformId\"], item[\"softwareType\"], item[\"softwareVersion\"], item[\"upTime\"]])"
	},
	{
		"sourceQuestionNumber": 40,
		"id": "ccnp-encor-part1-q40",
		"type": "multi",
		"prompt": "Which two methods are used to assign security group tags to the user in a Cisco Trust Sec architecture? \n(Choose two)",
		"options": [
			"modular QoS",
			"policy routing",
			"web authentication",
			"DHCP",
			"IEEE 802.1x"
		],
		"answer": [
			2,
			4
		]
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part1-q41",
		"type": "single",
		"prompt": "Refer to the exhibit. \ninterface   GigabitEthernet1 \nip   address   10.10.10.1   255.255.255.0 \n! \naccess-list   10   permit   10.10.10.1 \n! \nmonitor   session   10   type   erspan-source \nsource   interface   Gi1 \ndestination \nerspan-id   10 \n\nip   address   192.168.1.1 \nWhich command filters the ERSPAN session packets only to interface GigabitEthernet1?",
		"options": [
			"source ip 10.10.10.1",
			"source interface gigabitethernet1 ip 10.10.10.1",
			"filter access-group 10",
			"destination ip 10.10.10.1"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 42,
		"id": "ccnp-encor-part1-q42",
		"type": "multi",
		"prompt": "Refer to the exhibit. \nR1 \ninterface   GigabitEthernet0/0 \nip   address   192.168.250.2   255.255.255.0 \nstandby   20   ip   192.168.250.1 \nstandby   20   priority   120 \nR2 \ninterface   GigabitEthernet0/0 \nip   address   192.168.250.3   255.255.255.0 \nstandby   20   ip   192.168.250.1 \nstandby   20   priority   110 \nWhat are two effects of this configuration? (Choose two)",
		"options": [
			"R1 becomes the active router",
			"R1 becomes the standby router",
			"If R2 goes down, R1 becomes active but reverts to standby when R2 comes back online",
			"If R1 goes down, R2 becomes active but reverts to standby when R1 comes back online",
			"If R1 goes down, R2 becomes active and remains the active device when R1 comes back online"
		],
		"answer": [
			0,
			4
		]
	},
	{
		"sourceQuestionNumber": 43,
		"id": "ccnp-encor-part1-q43",
		"type": "match",
		"prompt": "Drag and drop the automation characteristics from the left onto the corresponding tools on the right.",
		"items": [
			"all functions are performed over SSH",
			"YAML configuration language",
			"based on Python",
			"Ruby syntax in configuration files"
		],
		"choices": [
			"Ansible",
			"Chef"
		],
		"answer": [
			0,
			0,
			0,
			1
		]
	},
	{
		"sourceQuestionNumber": 44,
		"id": "ccnp-encor-part1-q44",
		"type": "multi",
		"prompt": "Which two features does the Cisco SD-Access architecture add to a traditional campus network? (Choose \ntwo)",
		"options": [
			"private VLANs",
			"software-defined segmentation",
			"SD-WAN",
			"identity services",
			"modular QoS"
		],
		"answer": [
			1,
			3
		]
	},
	{
		"sourceQuestionNumber": 45,
		"id": "ccnp-encor-part1-q45",
		"type": "single",
		"prompt": "What is a benefit of using segmentation with TrustSec?",
		"options": [
			"Integrity checks prevent data from being modified in transit.",
			"Packets sent between endpoints on a LAN are encrypted using symmetric key cryptography.",
			"Security group tags enable network segmentation.",
			"Firewall rules are streamlined by using business-level profiles."
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 46,
		"id": "ccnp-encor-part1-q46",
		"type": "single",
		"prompt": "The login method is configured on the VTY lines of a router with these parameters. \n– The first method for authentication is TACACS \n– If TACACS is unavailable, login is allowed without any provided credentials \nWhich configuration accomplishes this task?",
		"options": [
			"R1#sh run | include aaa \naaa new-model \naaa authentication login VTY group tacacs+ none \naaa session-id common \n\nR1# sh run | section vty \nline vty 0 4 \npassword 7 0202039485748 \nR1# sh run | include username \nR1#",
			"R1# sh run | include aaa \naaa new-model \naaa authentication login default group tacacs+ \naaa session-id common \nR1# sh run | section vty \nline vty 0 4 \ntransport input none \nR1#",
			"R1# sh run | include aaa \naaa new-model \naaa authentication login default group tacacs+ none \naaa session-id common \nR1# sh run | section vty \nline vty 0 4 \npassword 7 0202039485748",
			"R1# sh run | include aaa \naaa new-model \naaa authentication login telnet group tacacs+ none \naaa session-id common \nR1# sh run | section vty \nline vty 0 4 \nR1# sh run | include username \nR1#"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 47,
		"id": "ccnp-encor-part1-q47",
		"type": "single",
		"prompt": "Which resource must a hypervisor make available to the virtual machines?",
		"options": [
			"bandwidth",
			"IP address",
			"processor",
			"secure access"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 48,
		"id": "ccnp-encor-part1-q48",
		"type": "match",
		"prompt": "An engineer is working with the Cisco Catalyst Center API. Drag and drop the methods from the left onto the \nactions that they are used for on the right.",
		"items": [
			"remove an element using the API",
			"extract information from the API",
			"update an element",
			"create an element"
		],
		"choices": [
			"DELETE",
			"GET",
			"PUT",
			"POST"
		],
		"answer": [
			0,
			1,
			2,
			3
		],
		"matchStyle": "assign"
	},
	{
		"sourceQuestionNumber": 49,
		"id": "ccnp-encor-part1-q49",
		"type": "single",
		"prompt": "What is the differences between TCAM and the MAC address table?",
		"options": [
			"Router prefix lookups happens in CAM. MAC address table lookups happen in TCAM",
			"The MAC address table supports partial matches. TCAM requires an exact match",
			"The MAC address table is contained in CAM. ACL and QoS information is stored in TCAM",
			"TCAM is used to make Layer 2 forwarding decisions. CAM is used to build routing tables"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 50,
		"id": "ccnp-encor-part1-q50",
		"type": "match",
		"prompt": "Drag and drop the characteristic from the left onto the orchestration tools that they describe on the right.",
		"items": [
			"uses playbooks",
			"procedural",
			"uses a pull model",
			"declarative"
		],
		"choices": [
			"Ansible",
			"Puppet"
		],
		"answer": [
			0,
			0,
			1,
			1
		]
	},
	{
		"sourceQuestionNumber": 51,
		"id": "ccnp-encor-part1-q51",
		"type": "single",
		"prompt": "Which IPv4 packet field carries the QoS IP classification marking?",
		"options": [
			"ID",
			"TTL",
			"FCS",
			"ToS"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 52,
		"id": "ccnp-encor-part1-q52",
		"type": "single",
		"prompt": "Refer to the exhibit. An administrator must collect basic statistics about the approximate amount of IPv4 and IPv6 flows entering Gi0/0 using NetFlow. However, the administrator is concerned that NetFlow processing during periods of high utilization on Gi0/0 will overwhelm the router CPU. Which configuration minimizes CPU impact and keeps the data flows across Gi0/0 intact?",
		"options": [
			"interface Gi0/0\nload-interval 600\nip flow monitor v4Talkers\nipv6 flow monitor v6Talkers",
			"policy-map Talkers\nclass class-default\npolice cir percent 50\nconform-action\ntransmit\nexceed-action drop\n!\ninterface Gi0/0\nservice-policy input\nTalkers\nip flow monitor\nv4Talkers\nipv6 flow monitor\nv6Talkers",
			"sampler R-1-1024\nmode random 1 out-of 1024\n!\ninterface Gi0/0\nip flow monitor v4Talkers sampler R-1-1024\ninput\nipv6 flow monitor v6Talkers sampler R-1-1024\ninput",
			"interface Gi0/0\nno ip route-cache\nip flow monitor\nv4Talkers\nipv6 flow monitor\nv6Talkers"
		],
		"answer": 2,
		"exhibit": "flow record v4Talkers\n match ipv4 source address\n match ipv4 destination address\n collect counter bytes long\n!\nflow record v6Talkers\n match ipv6 source address\n match ipv6 destination address\n collect counter bytes long\n!\nflow monitor v4Talkers\n record v4Talkers\n!\nflow monitor v6Talkers\n record v6Talkers"
	},
	{
		"sourceQuestionNumber": 53,
		"id": "ccnp-encor-part1-q53",
		"type": "single",
		"prompt": "Refer to the exhibit. \nDevice#configure terminal \nDevice(config)#netconf ssh acl 1 \nDevice(config)#netconf lock-time 100 \nDevice(config)#netconf max-sessions 1 \nDevice(config)#netconf max-message \n10 \nA network engineer must configure NETCONF. After creating the configuration, the engineer gets output from \nthe command show line, but not from show running-config. Which command completes the configuration?",
		"options": [
			"Device(config)# no netconf ssh acl 1",
			"Device(config)# netconf max-sessions 100",
			"Device(config)# netconf lock-time 500",
			"Device(config)# netconf max-message 1000"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 54,
		"id": "ccnp-encor-part1-q54",
		"type": "single",
		"prompt": "An engineer must configure a multicast UDP jitter operation. Which configuration should be applied?",
		"options": [
			"Router(config)#ip sla 1 \nRouter(config)#udp jitter 10.0.0.1 source-ip 192.168.1.1",
			"Router(config)#ip sla 1 \nRouter(config)#udp-jitter 192.0.2.115 65051 num-packets 20",
			"Router(config)#ip sla 1 \nRouter(config)#udp-jitter 192.0.2.115 65051",
			"Router(config)#ip sla 1 \nRouter(config)#udp jitter 239.1.1.1 65051 end-point list List source-ip 192.168.1.1"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 55,
		"id": "ccnp-encor-part1-q55",
		"type": "multi",
		"prompt": "Which two mechanisms are used with OAuth 2.0 for enhanced validation? (Choose two)",
		"options": [
			"authorization",
			"custom headers",
			"request management",
			"authentication",
			"accounting"
		],
		"answer": [
			0,
			3
		]
	},
	{
		"sourceQuestionNumber": 56,
		"id": "ccnp-encor-part1-q56",
		"type": "single",
		"prompt": "Refer to the exhibit. \n\nHow does the router handle traffic after the CoPP policy is configured on the router?",
		"options": [
			"Traffic coming to R1 that does not match access list SNMP is dropped.",
			"Traffic generated by R1 that matches access list SNMP is policed.",
			"Traffic passing through R1 that matches access list SNMP is policed.",
			"Traffic coming to R1 that matches access list SNMP is policed."
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 57,
		"id": "ccnp-encor-part1-q57",
		"type": "multi",
		"prompt": "Which two characteristics apply to the endpoint security aspect of the Cisco Threat Defense architecture? \n(Choose two)",
		"options": [
			"outbound URL analysis and data transfer controls",
			"detect and block ransomware in email attachments",
			"cloud-based analysis of threats",
			"blocking of fileless malware in real time",
			"user context analysis"
		],
		"answer": [
			0,
			1
		]
	},
	{
		"sourceQuestionNumber": 58,
		"id": "ccnp-encor-part1-q58",
		"type": "match",
		"prompt": "Drag and drop the characteristics from the left onto the routing protocols they describe on the right.",
		"items": [
			"It is an Advanced Distance Vector routing protocol",
			"It relies on the Diffused Update Algorithm to calculate the shortest path to a destination",
			"It requires an Autonomous System number to create a routing instance for exchanging routing information",
			"The default Administrative Distance is equal to 110",
			"It requires a process ID that is local to the router",
			"It uses virtual links to connect two parts of a partitioned backbone through a non-backbone area"
		],
		"choices": [
			"EIGRP",
			"OSPF"
		],
		"answer": [
			0,
			0,
			0,
			1,
			1,
			1
		]
	},
	{
		"sourceQuestionNumber": 59,
		"id": "ccnp-encor-part1-q59",
		"type": "single",
		"prompt": "Which activity requires access to Cisco Catalyst Center CLI?",
		"options": [
			"provisioning a wireless LAN controller",
			"creating a configuration template",
			"upgrading the Cisco Catalyst Center software",
			"graceful shutdown of Cisco Catalyst Center"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 60,
		"id": "ccnp-encor-part1-q60",
		"type": "single",
		"prompt": "How does EIGRP differ from OSPF?",
		"options": [
			"EIGRP is more prone to routing loops than OSPF",
			"EIGRP supports equal or unequal path cost, and OSPF supports only equal path cost.",
			"EIGRP has a full map of the topology, and OSPF only knows directly connected neighbors",
			"EIGRP uses more CPU and memory than OSPF"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 61,
		"id": "ccnp-encor-part1-q61",
		"type": "single",
		"prompt": "What is the function of vBond in a Cisco SDWAN deployment?",
		"options": [
			"onboarding of SDWAN routers into the SD-WAN overlay",
			"pushing of configuration toward SD-WAN routers",
			"initiating connections with SD-WAN routers automatically",
			"gathering telemetry data from SD-WAN routers"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 62,
		"id": "ccnp-encor-part1-q62",
		"type": "single",
		"prompt": "Refer to the exhibit. An administrator writes a script to fetch the list of devices that are registered with Cisco Catalyst Center. Why does the execution abort?",
		"options": [
			"The “dna-center” hostname cannot be resolved to an IP address",
			"The username or the password is incorrect",
			"The TLS certificate of DNA Center is invalid",
			"The authentication URL is incorrect"
		],
		"answer": 1,
		"exhibit": "#!/usr/bin/python3\nimport requests\n\nrequests.urllib3.disable_warnings()\n\nAuthURL=\"https://dna-center/dna/system/api/v1/auth/token\"\nUSER=\"admin\"\nPASSWORD=\"SomePassword\"\n\nResponse = requests.post(AuthURL, auth=(USER, PASSWORD), verify=False)\nif Response.status_code < 200 or Response.status_code > 299:\n    print(f\"Aborting; received status code {Response.status_code}\")\n    exit()\n\n<...removed...>\n\nadmin@linux:~$ ./fetch.py\nAborting; received status code 401"
	},
	{
		"sourceQuestionNumber": 63,
		"id": "ccnp-encor-part1-q63",
		"type": "single",
		"prompt": "When is GLBP preferred over HSRP?",
		"options": [
			"When encrypted helm are required between gateways h a single group",
			"When the traffic load needs to be shared between multiple gateways using a single virtual IP",
			"When the gateway routers are a mix of Cisco and non-Cisco routers",
			"When clients need the gateway MAC address lo Be the same between multiple gateways"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 64,
		"id": "ccnp-encor-part1-q64",
		"type": "single",
		"prompt": "A network engineer wants to configure console access to a router without using AAA so that the privileged \nexec mode is entered directly after a user provide the correct login credentials. Which action achieves this \ngoal?",
		"options": [
			"Configure   login authentication privileged   on line con 0",
			"Configure a local username with privilege level 15",
			"Configure   privilege level 15   on line con 0",
			"Configure a RADIUS or TACACS+ server and use it to send the privilege level"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 65,
		"id": "ccnp-encor-part1-q65",
		"type": "single",
		"prompt": "An engineer must create an EEM applet that sends a syslog message in the event a change happens in the \nnetwork due to trouble with an OSPF process. Which action should the engineer use?",
		"options": [
			"action 1 syslog msg “OSPF ROUTING ERROR”",
			"action 1 syslog send “OSPF ROUTING ERROR”",
			"action 1 syslog pattern “OSPF ROUTING ERROR”",
			"action 1 syslog write “OSPF ROUTING ERROR”"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 66,
		"id": "ccnp-encor-part1-q66",
		"type": "single",
		"prompt": "Which method does Cisco Catalyst Center use to allow management of non-Cisco devices through \nsouthbound protocols?",
		"options": [
			"It creates device packs through the use of an SDK",
			"It obtains MIBs from each vendor that details the APIs available.",
			"It uses an API call to interrogate the devices and register the returned data.",
			"It imports available APIs for the non-Cisco device in a CSV format."
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 67,
		"id": "ccnp-encor-part1-q67",
		"type": "single",
		"prompt": "What does a YANG model provide?",
		"options": [
			"standardized data structure independent of the transport protocols",
			"creation of transport protocols and their interaction with the OS",
			"user access to interact directly with the CLI of the device to receive or modify network configurations",
			"standardized data structure that can be used only with NETCONF or RESTCONF transport protocols"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 68,
		"id": "ccnp-encor-part1-q68",
		"type": "single",
		"prompt": "Refer to the exhibit. Which commands are required to allow SSH connection to the router?",
		"options": [
			"Router(config)#access-list 10 permit tcp any eq \n22 any \nRouter(config)#class-map class-ssh \nRouter(config-cmap)#match access-group 10 \nRouter(config)#policy-map CoPP \nRouter(config-pmap)#class class-ssh \nRouter(config-pmap-c)#police 100000 conform- \naction transmit",
			"Router(config)#access-list 100 permit udp any \nany eq 22 \nRouter(config)#access-list 101 permit tcp any \nany eq 22 \nRouter(config)#class-map class-ssh \nRouter(config-cmap)#match access-group 101 \nRouter(config)#policy-map CoPP \nRouter(config-pmap)#police 100000 conform- \naction transmit",
			"Router(config)#access-list 100 permit tcp any \neq 22 any \nRouter(config)#class-map class-ssh \nRouter(config-cmap)#match access-group 10 \nRouter(config)#policy-map CoPP \nRouter(config-pmap)#class class-ssh \nRouter(config-pmap-c)#police 100000 conform- \naction transmit",
			"Router(config)#access-list 100 permit tcp any \nany eq 22 \nRouter(config)#access-list 101 permit tcp any \nany eq 22 \nRouter(config)#class-map class-ssh \nRouter(config-cmap)#match access-group 101 \nRouter(config)#policy-map CoPP \nRouter(config-pmap)#class class-ssh \n\nRouter(config-pmap-c)#police 100000 conform- \naction transmit"
		],
		"answer": 3,
		"exhibit": "R1#show policy-map control-plane\nControl Plane\nService-policy output: CoPP\n\nClass-map: SNMP-Out (match-all)\n 0 packets, 0 bytes\n 5 minute offered rate 0000 bps, drop rate 0000 bps\n Match: access-group name SNMP\n police:\n  cir 8000 bps, bc 1500 bytes\n  conformed 0 packets, 0 bytes; action: transmit\n  exceeded 0 packets, 0 bytes; action: drop\n  conformed 0000 bps, exceed 0000 bps\n\nClass-map: class-default (match-any)\n 13858 packets, 1378745 bytes\n 5 minute offered rate 0000 bps, drop rate 0000 bps\n Match: any"
	},
	{
		"sourceQuestionNumber": 69,
		"id": "ccnp-encor-part1-q69",
		"type": "single",
		"prompt": "Refer to the exhibit. \nR1 \ninterface   Ethernet0/0 \nip   address   10.1.1.10   255.255.255.0 \nip   nat   inside \n! \ninterface   Serial0/0 \nip   address   209.165.201.1   255.255.255.224 \nip   nat   outside \n! \nip   nat   pool   Busi   209.165.201.1   209.165.201.2 netmask 255.255.255.252 \nip   nat   inside   source   list   1   pool   Busi \n\n! \naccess-list   permit   10.1.1.0   0.0.0.255 \n! \nR1#show   ip   nat   statistics \nTotal   active   translations:   1   (0   static, 1 dynamic, 0 extended) \nOutside   Interfaces: \nInside   Interfaces: \nEthernet0/0 \nHits:   119   Misses:   1 \nExpired   translations:   0 \nDynamic   mappings: \n--   Inside   Source \naccess-list   1   pool   Busi   refcount   1 \npool   fred:   netmask   255.255.255.252 \nstart   209.165.201.1   end   209.165.201.2 \ntype   generic,   total   addresses   2,   allocated 1 (50%), misses 0 \nA network engineer configures NAT on R1 and enters the show command to verify the configuration. What \ndoes the output confirm?",
		"options": [
			"R1 is configured with NAT overload parameters",
			"The first packet triggered NAT to add on entry to NAT table",
			"A Telnet from 160.1.1.1 to 10.1.1.10 has been initiated",
			"R1 to configured with PAT overload parameters"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 70,
		"id": "ccnp-encor-part1-q70",
		"type": "single",
		"prompt": "Refer to the exhibit. \nRouter#show   run   |   b   vty \nline   vty   0   4 \nsession-timeout   30 \nexec-timeout   120   0 \nsession-limit   30 \nlogin   local \nline   vty   5   15 \nsession-timeout   30 \nexec-timeout   30   0 \nsession-limit   30 \n\nlogin   local \nOnly administrators from the subnet 10.10.10.0/24 are permitted to have access to the router. A secure \nprotocol must be used for the remote access and management of the router instead of clear-text protocols. \nWhich configuration achieves this goal?",
		"options": [
			"access-list 23 permit 10.10.10.0 \n0.0.0.255 \nline vty 0 4 \naccess-class 23 in \ntransport input ssh",
			"access-list 23 permit 10.10.10.0 \n0.0.0.255 \nline vty 0 15 \naccess-class 23 in \ntransport input ssh",
			"access-list 23 permit 10.10.10.0 \n0.0.0.255 \nline vty 0 15 \naccess-class 23 out \ntransport input all",
			"access-list 23 permit 10.10.10.0 \n255.0.0.0 \nline vty 0 15 \naccess-class 23 in \ntransport input ssh"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 71,
		"id": "ccnp-encor-part1-q71",
		"type": "multi",
		"prompt": "What are two benefits of implementing a Cisco SD-WAN architecture? (Choose two)",
		"options": [
			"It provides resilient and effective traffic flow using MPLS",
			"It improves endpoint protection by integrating embedded and cloud security features",
			"It allows configuration of application-aware policies with real time enforcement",
			"It simplifies endpoint provisioning through standalone router management",
			"It enforces a single, scalable, hub-and-spoke topology"
		],
		"answer": [
			1,
			2
		]
	},
	{
		"sourceQuestionNumber": 72,
		"id": "ccnp-encor-part1-q72",
		"type": "multi",
		"prompt": "Refer to the exhibit. Which two facts does the device output confirm? (Choose two)",
		"options": [
			"The device is using the default HSRP hello timer",
			"The standby device is configured with the default HSRP priority",
			"The device’s HSRP group uses the virtual IP address 10.0.3.242",
			"The device is configured with the default HSRP priority",
			"The device sends unicast messages to its peers"
		],
		"answer": [
			0,
			1
		],
		"exhibit": "Vlan503 - Group 1\n State is Active\n 1 state change, last state change 32w6d\n Virtual IP address is 10.0.3.241\n Active virtual MAC address is 0000.0c07.ac01\n Local virtual MAC address is 0000.0c07.ac01 (v1 default)\n Hello time 3 sec, hold time 10 sec\n Next hello sent in 0.064 secs\n Preemption enabled\n Active router is local\n Standby router is 10.0.3.242, priority 100 (expires in 10.624 sec)\n Priority 110 (configured 110)\n Group name is \"hsrp-VI503-1\" (default)"
	},
	{
		"sourceQuestionNumber": 73,
		"id": "ccnp-encor-part1-q73",
		"type": "single",
		"prompt": "Refer to the exhibit. \nR1(config)# ip nat inside source static 10.70.5.1 \n10.45.1.7 \nA network architect has partially configured static NAT. which commands should be asked to complete the \nconfiguration?",
		"options": [
			"R1(config)#interface GigabitEthernet0/0 \nR1(config)#ip pat outside \nR1(config)#interface GigabitEthernet0/1 \nR1(config)#ip pat inside",
			"R1(config)#interface GigabitEthernet0/0 \nR1(config)#ip nat outside \nR1(config)#interface GigabitEthernet0/1 \nR1(config)#ip nat inside",
			"R1(config)#interface GigabitEthernet0/0 \nR1(config)#ip nat inside \nR1(config)#interface GigabitEthernet0/1 \nR1(config)#ip nat outside",
			"R1(config)#interface GigabitEthernet0/0 \nR1(config)#ip pat inside \nR1(config)#interface GigabitEthernet0/1 \nR1(config)#ip pat outside"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 74,
		"id": "ccnp-encor-part1-q74",
		"type": "single",
		"prompt": "Which Python library is used to work with YANG data models via NETCONF?",
		"options": [
			"Postman",
			"requests",
			"ncclient",
			"cURL"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 75,
		"id": "ccnp-encor-part1-q75",
		"type": "multi",
		"prompt": "Refer to the exhibit. \nWhich two configurations enable R1 and R2 to advertise routes into OSPF? (Choose two)",
		"options": [
			"R2 \nrouter ospf 0 \nnetwork 172.16.1.0 255.255.255.0 area 0 \nnetwork 172.16.2.0 255.255.255.0 area 0",
			"R2 \nrouter ospf 0 \nnetwork 172.16.1.0 0.0.0.255 area 0 \nnetwork 172.16.2.0 255.255.255.0 area 0",
			"R1 \nrouter ospf 0 \nnetwork 192.168.1.0 0.0.0.255 area 0 \nnetwork 192.168.2.0 0.0.0.255 area 0",
			"R2 \nrouter ospf 0 \nnetwork 172.16.1.0 0.0.0.255 area 0 \nnetwork 172.16.2.0 0.0.0.255 area 0",
			"R1 \nrouter ospf 0 \nnetwork 192.168.1.0 255.255.255.0 area 0 \nnetwork 192.168.2.0 255.255.255.0 area 0"
		],
		"answer": [
			2,
			3
		]
	},
	{
		"sourceQuestionNumber": 76,
		"id": "ccnp-encor-part1-q76",
		"type": "multi",
		"prompt": "Which two functions is an edge node responsible for? (Choose two)",
		"options": [
			"provides multiple entry and exit points for fabric traffic",
			"provides the default exit point for fabric traffic",
			"provides the default entry point for fabric traffic",
			"provides a host database that maps endpoint IDs to a current location",
			"authenticates endpoints"
		],
		"answer": [
			0,
			4
		]
	},
	{
		"sourceQuestionNumber": 77,
		"id": "ccnp-encor-part1-q77",
		"type": "multi",
		"prompt": "Refer to the exhibit. \n\nA network engineer is troubleshooting an issue with the file server based on reports of slow file \ntransmissions. Which two commands or command sets are required in switch SW1 to analyze the traffic from \nthe file server with a packet analyzer? (Choose two)",
		"options": [
			"SW1#show monitor",
			"SW1(config)#monitor session 1 source interface gigabitethernet0/3 \nSW1(config)#monitor session 1 destination interface gigabitethernet0/1 encapsulation replicate",
			"SW1#show ip route",
			"SW1#show vlan"
		],
		"answer": [
			0,
			1
		]
	},
	{
		"sourceQuestionNumber": 78,
		"id": "ccnp-encor-part1-q78",
		"type": "single",
		"prompt": "What is one difference between Saltstack and Ansible?",
		"options": [
			"SaltStack uses an API proxy agent to program Cisco boxes on agent mode, whereas Ansible uses a Telnet \nconnection",
			"SaltStack uses the Ansible agent on the box, whereas Ansible uses a Telnet server on the box",
			"SaltStack is constructed with minion, whereas Ansible is constructed with YAML",
			"SaltStack uses SSH to interact with Cisco devices, whereas Ansible uses an event bus"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 79,
		"id": "ccnp-encor-part1-q79",
		"type": "single",
		"prompt": "Which protocol is used to encrypt control plane traffic between SD-WAN controllers and SD-WAN endpoints?",
		"options": [
			"DTLS",
			"IPsec",
			"PGP",
			"HTTPS"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 80,
		"id": "ccnp-encor-part1-q80",
		"type": "single",
		"prompt": "Refer to the exhibit. \nBR(config)#interface \ntunnel1 \nBR(config-if)#keepalive 5 3 \nHQ(config)#interface \ntunnel1 \nHQ(config-if)#keepalive 5 \n3 \nWhat is the effect of these commands on the BR and HQ tunnel interfaces?",
		"options": [
			"The tunnel line protocol goes down when the keepalive counter reaches 6",
			"The keepalives are sent every 5 seconds and 3 retries",
			"The keepalives are sent every 3 seconds and 5 retries.",
			"The tunnel line protocol goes down when the keepalive counter reaches 5"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 81,
		"id": "ccnp-encor-part1-q81",
		"type": "match",
		"prompt": "Drag and drop the solutions that comprise Cisco Cyber Threat Defense from the left onto the objectives they \naccomplish on the right.",
		"items": [
			"detects suspicious web activity",
			"analyzes network behavior and detects anomalies",
			"uses pxGrid to remediate security threats"
		],
		"choices": [
			"StealthWatch",
			"Web Security Appliance",
			"Identity Services Engine"
		],
		"answer": [
			1,
			0,
			2
		],
		"matchStyle": "assign"
	},
	{
		"sourceQuestionNumber": 82,
		"id": "ccnp-encor-part1-q82",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer builds an EEM script to apply an access list. Which statement must be added to complete the script?",
		"options": [
			"event none",
			"action 2.1 cli command “ip action 3.1 cli command 101”",
			"action 3.1 cli command ”ip access-list extended 101”",
			"action 6.0 cli command ”ip access-list extended 101″"
		],
		"answer": 0,
		"exhibit": "ip access-list extended 101\n 10 deny ip any any\n!\nevent manager applet Block_Users\n action 1.0 cli command \"enable\"\n action 2.0 cli command \"configure terminal\"\n action 3.0 cli command \"interface GigabitEthernet1\"\n action 4.0 cli command \"ip access-group 101 in\"\n action 5.0 cli command \"ip access-group 101 out\""
	},
	{
		"sourceQuestionNumber": 83,
		"id": "ccnp-encor-part1-q83",
		"type": "multi",
		"prompt": "Which two new security capabilities are introduced by using a next-generation firewall at the Internet edge? \n(Choose two)",
		"options": [
			"DVPN",
			"NAT",
			"stateful packet inspection",
			"application-level inspection",
			"integrated intrusion prevention"
		],
		"answer": [
			3,
			4
		]
	},
	{
		"sourceQuestionNumber": 84,
		"id": "ccnp-encor-part1-q84",
		"type": "single",
		"prompt": "Why would a small or mid-size business choose a cloud solution over an on-premises solution?",
		"options": [
			"Cloud provides lower upfront cost than on-premises.",
			"Cloud provides more control over the implementation process than on-premises.",
			"Cloud provides greater ability for customization than on-premises.",
			"Cloud provides higher data security than on-premises."
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 85,
		"id": "ccnp-encor-part1-q85",
		"type": "single",
		"prompt": "Why does the vBond orchestrator have a public IP?",
		"options": [
			"to allow for global reachability from all WAN Edges in the Cisco SD-WAN and to facilitate NAT traversal",
			"to provide access to Cisco Smart Licensing servers for license enablement",
			"to enable vBond to learn the public IP of WAN Edge devices that are behind NAT gateways or in private \naddress space",
			"to facilitate downloading and distribution of operational and security patches"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 86,
		"id": "ccnp-encor-part1-q86",
		"type": "single",
		"prompt": "An engineer must export the contents of the devices object in JSON format. Which statement must be use?",
		"options": [
			"json.print(Devices)",
			"json.loads(Devices)",
			"json.dumps(Devices)",
			"json.repr(Devices)"
		],
		"answer": 2
	}
];

const exhibitImages = {
	2: q2Exhibit,
	4: q4Exhibit,
	6: q6Exhibit,
	15: q15Exhibit,
	16: q16Exhibit,
	17: q17Exhibit,
	20: q20Exhibit,
	25: q25Exhibit,
	26: q26Exhibit,
	27: q27Exhibit,
	33: q33Exhibit,
	56: q56Exhibit,
	69: q69Exhibit,
	73: q73Exhibit,
	75: q75Exhibit,
	77: q77Exhibit,
	80: q80Exhibit,
};

const splitExhibitQuestionNumbers = new Set([41,42,53,69,70,73,80]);

export const CCNP_ENCOR_PART1_QUESTIONS = rawPart1Questions.map((question) => {
	let preparedQuestion = question;
	if (splitExhibitQuestionNumbers.has(question.sourceQuestionNumber)) {
		const split = splitPromptExhibit(question.prompt);
		if (!split.exhibit) throw new Error(`Could not separate the exhibit for CCNP ENCOR Part 1 question ${question.sourceQuestionNumber}.`);
		preparedQuestion = { ...question, prompt: split.prompt, exhibit: split.exhibit };
	}
	const exhibitImage = exhibitImages[question.sourceQuestionNumber];
	return exhibitImage ? { ...preparedQuestion, exhibitImage } : preparedQuestion;
});
