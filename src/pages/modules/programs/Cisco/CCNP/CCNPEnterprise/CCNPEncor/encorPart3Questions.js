export const CCNP_ENCOR_PART3_QUESTIONS = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part3-q1",
		"type": "drag_drop",
		"prompt": "Drag and drop the DHCP messages that are exchanged between a client and an AP into the order they are exchanged on the right.",
		"answer": [
			1,
			0,
			3,
			2
		],
		"items": [
			"Step 1",
			"Step 2",
			"Step 3",
			"Step 4"
		],
		"choices": [
			"DHCP Request",
			"DHCP Offer",
			"DHCP Discover",
			"DHCP ACK"
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part3-q2",
		"type": "single",
		"prompt": "What is the value of the variable list after the code is run?",
		"options": [
			"[1, 2, 1, 2, 1, 2]",
			"[1, 2] * 3",
			"[1, 2], [1, 2], [1, 2]",
			"[3, 6]"
		],
		"answer": 0,
		"exhibit": "list = [1, 2]\nlist = list * 3\nprint(list)"
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part3-q3",
		"type": "single",
		"prompt": "An engineer must configure router R1 to allow only NETCONF connections from the management VLAN. Which command completes this configuration?",
		"options": [
			"R1(config)# netconf-yang ssh ipv4 access-list name netconfacl",
			"R1(config)# ip http secure-server R1(config)# ip http accounting commands 12 default",
			"R1(config-if)# ip access-group netconfacl out",
			"R1(config-if)# ip access-group netconfacl in"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part3-q4",
		"type": "single",
		"prompt": "A security policy requires all idle EXEC sessions to be terminated in 600 seconds. Which configuration achieves this goal?",
		"options": [
			"line vty 0 15 exec-timeout 10 0",
			"line vty 0 15 exec-timeout",
			"line vty 0 15 absolute-timeout 600",
			"line vty 0 4 exec-timeout 600"
		],
		"answer": 0,
		"exhibit": "Router#show running-config | begin line vty\nline vty 0 4\n session-timeout 30\n exec-timeout 120 0\n session-limit 30\n login local\nline vty 5 15\n session-timeout 30\n exec-timeout 30 0\n session-limit 30\n login local"
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part3-q5",
		"type": "single",
		"prompt": "Refer to the exhibit. Which configuration causes the traffic from PC-1 to the internet to use the link between CoreSW-1 and CoreSW-2 when both switches are up?",
		"options": [
			"CoreSW-2(config)# interface vlan 10 CoreSW-2(config-if)# standby 10 priority 100",
			"CoreSW-1(config)# interface vlan 10 CoreSW-1(config-if)# standby 10 priority 90",
			"CoreSW-2(config)# interface vlan 10 CoreSW-2(config-if)# standby 10 priority 110",
			"CoreSW-1(config)# interface vlan 10 CoreSW-1(config-if)# standby 10 priority 100"
		],
		"answer": 2,
		"exhibitImage": "/images/encor-part3/redrawn/q5.svg"
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part3-q6",
		"type": "multi",
		"prompt": "Which two solutions are used for backing up a Cisco Catalyst Center Assurance database? (Choose two)",
		"options": [
			"NFS share",
			"local server",
			"non-linux server",
			"remote server",
			"bare metal server"
		],
		"answer": [
			0,
			3
		]
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part3-q7",
		"type": "single",
		"prompt": "Which devices does Cisco Catalyst Center (formerly DNA Center) configure when deploying an IP-based access control policy?",
		"options": [
			"All devices integrating with ISE",
			"selected individual devices",
			"all devices in selected sites",
			"all wired devices"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part3-q8",
		"type": "single",
		"prompt": "Which technology provides an overlay fabric to connect remote locations utilizing commodity data paths and improves network performance, boosts security and reduces costs?",
		"options": [
			"SD-WAN",
			"VTEP",
			"InfiniBand",
			"VXLAN"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part3-q9",
		"type": "multi",
		"prompt": "Which two security features are available when implementing NTP? (Choose two)",
		"options": [
			"encrypted authentication mechanism",
			"clock offset authentication",
			"broadcast association mode",
			"access list based restriction scheme",
			"symmetric server passwords"
		],
		"answer": [
			0,
			3
		]
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part3-q10",
		"type": "single",
		"prompt": "Which configuration saves the running configuration to the startup configuration and logs a “saving configuration automatically” message when a syslog message that contains “SYS-5-CONFIG_I” is received?",
		"options": [
			"Option A\nevent manager applet saveconfig\nevent syslog pattern \"SYS-5-CONFIG_I\" period 1\nevent track 1\naction 1.0 cli command \"write mem\"\naction 2.0 syslog msg \"saving configuration automatically\"",
			"Option B\nevent manager applet save_config\naction 1.0 string match \"SYS-5-CONFIG_I\" save_config\naction 2.0 cli command \"write mem\"\naction 3.0 syslog msg \"saving configuration automatically\"",
			"Option C\nevent manager applet save_config\nevent syslog pattern \"SYS-5-CONFIG_I\" period 1\naction 1.0 cli command \"end\"\naction 2.0 cli command \"write mem\"\naction 3.0 syslog msg \"saving configuration automatically\"",
			"Option D\nevent manager applet save_config\nevent syslog pattern \"SYS-5-CONFIG_I\" period 1\naction 1.0 cli command \"write mem\"\naction 2.0 syslog msg \"saving configuration automatically\""
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 11,
		"id": "ccnp-encor-part3-q11",
		"type": "multi",
		"prompt": "Refer to the exhibit. Which two commands are required on router R1 to block FTP and allow all other traffic from the Branch 2 network? (Choose two)",
		"options": [
			"Option A\ninterface GigabitEthernet0/0\nip address 10.0.0.1 255.255.255.0\nip access-group 101 out",
			"Option B\ninterface Gigabitethernet0/0\nip address 10.0.101.1 255.255.255.0\nip access-group 101 in",
			"Option C\naccess-list 101 deny tcp 10.0.2.0 0.0.0.255 host 10.0.101.3 eq ftp-data\naccess-list 101 permit ip any any",
			"Option D\naccess-list 101 deny tcp 10.0.2.0 0.0.0.255 host 10.0.101.3 eq ftp\naccess-list 101 deny tcp 10.0.2.0 0.0.0.255 host 10.0.101.3 eq ftp-data\naccess-list 101 permit ip any any",
			"Option E\naccess-list 101 deny tcp 10.0.2.0 0.0.0.255 host 10.0.101.3 eq ftp\naccess-list 101 permit ip any any"
		],
		"answer": [
			0,
			3
		],
		"exhibitImage": "/images/encor-part3/redrawn/q11.svg"
	},
	{
		"sourceQuestionNumber": 12,
		"id": "ccnp-encor-part3-q12",
		"type": "single",
		"prompt": "Refer to the exhibit. Which privilege level is assigned to VTY users?",
		"options": [
			"1",
			"7",
			"13",
			"15"
		],
		"answer": 0,
		"exhibit": "R1# show running-config | begin line con\nline con 0\n exec-timeout 0 0\n privilege level 15\n logging synchronous\n stopbits 1\nline aux 0\n exec-timeout 0 0\n privilege level 15\n logging synchronous\n stopbits 1\nline vty 0 4\n password 7 03384737389E938\n login\nline vty 5 15\n password 7 03384737389E938\n login\n!\nend\nR1# show running-config | include aaa\nno aaa new-model\nR1#"
	},
	{
		"sourceQuestionNumber": 13,
		"id": "ccnp-encor-part3-q13",
		"type": "single",
		"prompt": "A server running Linux is providing support for virtual machines along with DNS and DHCP services for a small business. Which technology does this represent?",
		"options": [
			"container",
			"Type 1 hypervisor",
			"hardware pass-through",
			"Type 2 hypervisor"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 14,
		"id": "ccnp-encor-part3-q14",
		"type": "single",
		"prompt": "Which characteristic applies to a traditional WAN solution but not to a Cisco SD-WAN solution?",
		"options": [
			"lengthy installation times",
			"centralized reachability, security, and application policies",
			"low complexity and increased overall solution scale",
			"operates over DTLS/TLS authenticated and secured tunnels"
		],
		"answer": 0,
		"exhibit": "R1(config)# ip nat inside source static 192.168.10.17 192.168.27.42"
	},
	{
		"sourceQuestionNumber": 15,
		"id": "ccnp-encor-part3-q15",
		"type": "single",
		"prompt": "An engineer applies the configuration in the exhibit to R1. Which command set should be added to complete the configuration?",
		"options": [
			"Option A\nR1(config)# interface GigabitEthernet 0/0\nR1(config-if)# ip nat outside\nR1(config)# interface GigabitEthernet 0/1\nR1(config-if)# ip nat inside",
			"Option B\nR1(config)# interface GigabitEthernet 0/0\nR1(config)# ip pat outside\nR1(config)# interface GigabitEthernet 0/1\nR1(config)# ip pat inside",
			"Option C\nR1(config)# interface GigabitEthernet",
			"Option D\nR1(config)# interface GigabitEthernet 0/0\nR1(config)# ip pat inside\nR1(config)# interface GigabitEthernet 0/1\nR1(config)# ip pat outside\nR1(config)# interface GigabitEthernet 0/0\nR1(config-if)# ip nat inside\nR1(config)# interface GigabitEthernet 0/1\nR1(config-if)# ip nat outside"
		],
		"answer": 0,
		"exhibit": "R1(config)# ip nat inside source static 192.168.10.17 192.168.27.42"
	},
	{
		"sourceQuestionNumber": 16,
		"id": "ccnp-encor-part3-q16",
		"type": "multi",
		"prompt": "Which two threats does AMP4E have the ability to block? (Choose two)",
		"options": [
			"DDoS",
			"ransomware",
			"SQL injection",
			"Microsoft Word macro attack",
			"email phishing"
		],
		"answer": [
			1,
			3
		]
	},
	{
		"sourceQuestionNumber": 17,
		"id": "ccnp-encor-part3-q17",
		"type": "single",
		"prompt": "What is the role of SD-WAN Controller in a Cisco SD-WAN environment?",
		"options": [
			"to establish secure control plane connections",
			"to monitor, configure, and maintain SD-WAN devices",
			"to provide secure data plane connectivity over WAN links",
			"to perform initial authentication of devices"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 18,
		"id": "ccnp-encor-part3-q18",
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
		"sourceQuestionNumber": 19,
		"id": "ccnp-encor-part3-q19",
		"type": "single",
		"prompt": "What is one difference between Saltstack and Ansible?",
		"options": [
			"SaltStack uses an API proxy agent to program Cisco boxes on agent mode, whereas Ansible uses a Telnet connection",
			"SaltStack uses the Ansible agent on the box, whereas Ansible uses a Telnet server on the box",
			"SaltStack is constructed with minion, whereas Ansible is constructed with YAML",
			"SaltStack uses SSH to interact with Cisco devices, whereas Ansible uses an event bus"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 20,
		"id": "ccnp-encor-part3-q20",
		"type": "single",
		"prompt": "What is provided by the Secure Network Analytics component of the Cisco Cyber Threat Defense solution?",
		"options": [
			"real-time threat management to stop DDoS attacks to the core and access networks",
			"real-time awareness of users, devices and traffic on the network",
			"malware control",
			"dynamic threat control for web traffic"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 21,
		"id": "ccnp-encor-part3-q21",
		"type": "match",
		"prompt": "Drag and drop the description from the left onto the correct QoS components on the right.",
		"answer": [
			0,
			1,
			0,
			1,
			0,
			1
		],
		"items": [
			"causes TCP retransmission when traffic is dropped",
			"buffers excessive traffic",
			"introduces no delay and jitter",
			"introduces delay and jitter",
			"drops excessive traffic",
			"typically delays, rather than drops traffic"
		],
		"choices": [
			"Traffic Policing",
			"Traffic Shaping"
		],
		"matchStyle": "numbers"
	},
	{
		"sourceQuestionNumber": 22,
		"id": "ccnp-encor-part3-q22",
		"type": "single",
		"prompt": "Which technique is used to protect end user devices and data from unknown file behavior?",
		"options": [
			"crypto file ransomware protection using a file hash calculation",
			"file retrospection using continuous scan and analyses",
			"file sandboxing using a protected environment to analyze and simulate the behavior of unknown files",
			"phishing file quarantine using an internal environment to store attached files"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 23,
		"id": "ccnp-encor-part3-q23",
		"type": "single",
		"prompt": "Refer to the exhibit. Which command set is needed to configure and verify router R3 to measure the response time from router R3 to the file server located in the data center?",
		"options": [
			"Option A\nip sla 6\nicmp-echo 172.29.139.134 source-ip 172.29.139.132\nfrequency 300\nip sla schedule 6 start-time now\nshow ip protocol",
			"Option B\nip sla 6\nicmp-echo 172.29.139.134 source-ip 172.29.139.132\nfrequency 300\nip sla schedule 6 start-time now",
			"Option C\nip sla 6\nicmp-echo 10.0.1.3 source-ip 10.0.0.3\nfrequency 300\nip sla schedule 6 life forever start-time now\nshow ip sla statistics 6",
			"Option D\nip sla 6\nicmp-echo 10.0.1.3 source-ip 10.0.0.3\nfrequency 300\nip sla schedule 6 life forever start-time now\nshow ip protocol"
		],
		"answer": 2,
		"exhibit": "R1(config)# ip nat inside source static 192.168.10.17 192.168.27.42"
	},
	{
		"sourceQuestionNumber": 24,
		"id": "ccnp-encor-part3-q24",
		"type": "single",
		"prompt": "How do the RIB and the FIB differ?",
		"options": [
			"FIB contains routes learned through a dynamic routing protocol, and the RIB contains routes that are static or directly connected.",
			"RIB contains the interface for a destination, and the FIB contains the next hop information.",
			"FIB is derived from the control plane, and the RIB is derived from the data plane.",
			"RIB is derived from the control plane, and the FIB is derived from the RIB."
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 25,
		"id": "ccnp-encor-part3-q25",
		"type": "single",
		"prompt": "An engineer is configuring RADIUS-Based Authentication with EAP. MS-CHAPv2 is configured on a client device. Which outer method protocol must be configured on the ISE to support this authentication type?",
		"options": [
			"EAP-TLS",
			"EAP-FAST",
			"LDAP",
			"PEAP"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 26,
		"id": "ccnp-encor-part3-q26",
		"type": "single",
		"prompt": "Which QoS queuing method transmits packets out of the interface in the order the packets arrive?",
		"options": [
			"custom",
			"weighted- fair",
			"FIFO",
			"priority"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 27,
		"id": "ccnp-encor-part3-q27",
		"type": "single",
		"prompt": "Where in Cisco Catalyst Center is documentation of each API call, organized by its functional area?",
		"options": [
			"Developer Toolkit",
			"platform management",
			"platform bundles",
			"Runtime Dashboard"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 28,
		"id": "ccnp-encor-part3-q28",
		"type": "multi",
		"prompt": "What are two differences between the RIB and the FIB? (Choose two)",
		"options": [
			"The FIB is derived from the data plane, and the RIB is derived from the FIB.",
			"The RIB is a database of routing prefixes, and the FIB is the information used to choose the egress interface for each packet.",
			"FIB is a database of routing prefixes, and the RIB is the information used to choose the egress interface for each packet.",
			"The FIB is derived from the control plane, and the RIB is derived from the FIB.",
			"The RIB is derived from the control plane, and the FIB is derived from the RIB."
		],
		"answer": [
			1,
			4
		]
	},
	{
		"sourceQuestionNumber": 29,
		"id": "ccnp-encor-part3-q29",
		"type": "single",
		"prompt": "In a Cisco SD-Access solution, what is the role of the Identity Services Engine?",
		"options": [
			"It provides GUI management and abstraction via apps that share context.",
			"It is leveraged for dynamic endpoint to group mapping and policy definition.",
			"It is used to analyze endpoint to app flows and monitor fabric status.",
			"It manages the LISP EID database."
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 30,
		"id": "ccnp-encor-part3-q30",
		"type": "single",
		"prompt": "Which LISP infrastructure device provides connectivity between non-LISP sites and LISP sites by receiving non-LISP traffic with a LISP site destination?",
		"options": [
			"PETR",
			"PITR",
			"map resolver",
			"map server"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 31,
		"id": "ccnp-encor-part3-q31",
		"type": "single",
		"prompt": "Refer to the exhibit. Which command must be applied to complete the configuration and enable RESTCONF?",
		"options": [
			"ip http secure-server",
			"ip http server",
			"ip http secure-port 443",
			"ip http client username restconf"
		],
		"answer": 0,
		"exhibit": "R1(config)# no aaa new-model\nR1(config)# username admin privilege 15 secret cisco123\nR1(config)# ip http secure-port 445"
	},
	{
		"sourceQuestionNumber": 32,
		"id": "ccnp-encor-part3-q32",
		"type": "single",
		"prompt": "Which device, in a LISP routing architecture, receives LISP map requests and determines which ETR should handle the map request?",
		"options": [
			"proxy ETR",
			"routing locator",
			"map resolver",
			"map server"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 33,
		"id": "ccnp-encor-part3-q33",
		"type": "single",
		"prompt": "Refer to the exhibit. What is the purpose of the configuration?",
		"options": [
			"The router will function in NTP in client mode",
			"The router will use 172.16.1.1 as the source for NTP packets",
			"The router is allowed to receive NTP broadcast packets",
			"The router will function as an authoritative NTP server"
		],
		"answer": 3,
		"exhibit": "R1(config)# ntp source GigabitEthernet1/1\nR1(config)# ntp master\nR1(config)# ntp peer 192.168.1.1\nR1(config)# interface GigabitEthernet 1/0\nR1(config-if)# ip address 172.16.1.1 255.255.255.248\nR1(config-if)# ntp broadcast\nR1(config)# interface GigabitEthernet 1/1\nR1(config-if)# ip address 172.31.100.1 255.255.255.0"
	},
	{
		"sourceQuestionNumber": 34,
		"id": "ccnp-encor-part3-q34",
		"type": "single",
		"prompt": "Which algorithms are used to secure REST API from brute attacks and minimize the impact?",
		"options": [
			"SHA-512 and SHA-384",
			"MD5 algorithm-128 and SHA-384",
			"SHA-1, SHA-256, and SHA-512",
			"PBKDF2, BCrypt, and SCrypt"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 35,
		"id": "ccnp-encor-part3-q35",
		"type": "single",
		"prompt": "Refer to the exhibit. The network administrator must be able to perform configuration changes when all the RADIUS servers are unreachable. Which configuration allows all commands to be authorized if the user has successfully authenticated?",
		"options": [
			"aaa authorization exec default group radius none",
			"aaa authentication login default group radius local none",
			"aaa authorization exec default group radius",
			"aaa authorization exec default group radius if-authenticated"
		],
		"answer": 3,
		"exhibit": "enable secret cisco\nusername cisco privilege 15 secret cisco\naaa new-model\naaa authentication login default group radius local\naaa authorization network default group radius"
	},
	{
		"sourceQuestionNumber": 37,
		"id": "ccnp-encor-part3-q37",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer must configure an ERSPAN tunnel that mirrors traffic from Linux1 on Switch1 to Linux2 on Switch2. Which command must be added to the source configuration to enable the ERSPAN tunnel?",
		"options": [
			"(config-mon-erspan-src-dst)#no shut",
			"(config-mon-erspan-src-dst)#monitor session 1 activate",
			"(config-mon-erspan-src-dst)#traffic bidirectional",
			"(config-mon-erspan-src-dst)#ip address 10.10.10.10"
		],
		"answer": 3,
		"exhibitImage": "/images/encor-part3/redrawn/q37.svg"
	},
	{
		"sourceQuestionNumber": 38,
		"id": "ccnp-encor-part3-q38",
		"type": "multi",
		"prompt": "A network administrator is implementing a routing configuration change and enables routing debugs to track routing behavior during the change. The logging output on the terminal is interrupting the command typing process. Which two actions can the network administrator take to minimize the possibility of typing commands incorrectly? (Choose two)",
		"options": [
			"Configure the logging synchronous global configuration command",
			"Configure the logging delimiter feature",
			"Configure the logging synchronous command under the vty",
			"Press the TAB key to reprint the command in a new line",
			"Increase the number of lines on the screen using the terminal length command"
		],
		"answer": [
			2,
			3
		]
	},
	{
		"sourceQuestionNumber": 39,
		"id": "ccnp-encor-part3-q39",
		"type": "single",
		"prompt": "Refer to the exhibit. These commands have been added to the configuration of a switch. Which command flags an error if it is added to this configuration?",
		"options": [
			"monitor session 1 source interface FastEthernet0/1 rx",
			"monitor session 1 source interface port-channel 6",
			"monitor session 1 source vlan 10",
			"monitor session 1 source interface port-channel 7, port-channel 8"
		],
		"answer": 2,
		"exhibit": "vlan 222 remote-span\n!\nvlan 223 remote-span\n!\nmonitor session 1 source interface FastEthernet0/1 tx\nmonitor session 1 source interface FastEthernet0/2 rx\nmonitor session 1 source interface port-channel 5\nmonitor session 1 destination remote vlan 222"
	},
	{
		"sourceQuestionNumber": 40,
		"id": "ccnp-encor-part3-q40",
		"type": "single",
		"prompt": "Refer to the exhibit. An attacker can advertise OSPF fake routes from 172.16.20.0 network to the OSPF domain and black hole traffic. Which action must be taken to avoid this attack and still be able to advertise this subnet into OSPF?",
		"options": [
			"Configure 172.16.20.0 as a stub network.",
			"Configure graceful restart on the 172.16.20.0 interface.",
			"Configure a passive interface on R2 toward 172.16.20.0.",
			"Apply a policy to filter OSPF packets on R2."
		],
		"answer": 2,
		"exhibitImage": "/images/encor-part3/redrawn/q40.svg"
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part3-q41",
		"type": "single",
		"prompt": "What is a consideration when designing a Cisco SD-Access underlay network?",
		"options": [
			"End user subnets and endpoints are part of the underlay network",
			"The underlay switches provide endpoint physical connectivity for users",
			"Static routing is a requirement",
			"It must support IPv4 and IPv6 underlay networks"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 42,
		"id": "ccnp-encor-part3-q42",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer must block all traffic from a router to its directly connected subnet 209.165.200.0/24. The engineer applies access control list EGRESS in the outbound direction on the GigabitEthernet0/0 interface. However, the router can still ping hosts on the subnet. Which explanation is true?",
		"options": [
			"Access control lists that are applied outbound to a router interface do not affect traffic that is sourced from the router",
			"Only standard access control lists can block traffic from a source IP address",
			"After an access control list is applied to an interface, that interface must be shut and no shut for the access control list to take effect",
			"The access control list must contain an explicit deny to block traffic from the router"
		],
		"answer": 0,
		"exhibit": "Extended IP access list EGRESS\n 10 permit ip 10.0.0.0 0.0.0.255 any\n! --- output omitted ---\n!\ninterface GigabitEthernet0/0\n ip address 209.165.200.255 255.255.255.0\n ip access-group EGRESS out\n duplex auto\n speed auto\n media-type rj45\n!"
	},
	{
		"sourceQuestionNumber": 43,
		"id": "ccnp-encor-part3-q43",
		"type": "single",
		"prompt": "Which feature is used to propagate ARP broadcast, and link-local frames across a Cisco SD-Access fabric to address connectivity needs for silent hosts that require reception of traffic to start communicating?",
		"options": [
			"Native Fabric Multicast",
			"Layer 2 Flooding",
			"SOA Transit",
			"Multisite Fabric"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 44,
		"id": "ccnp-encor-part3-q44",
		"type": "single",
		"prompt": "Which JSON script is properly formatted?",
		"options": [
			"Option A\n[ \"Lodging\": [ { \"type\":hotel, \"location\":B01, \"contact\":555-234-2342 } ] ]",
			"Option B\n{ \"truck\": [ { \"type\":\"Ford\", \"color\":\"red\", \"year\":\"1998\" } ] }",
			"Option C\n[\"car\": { \"type\":\"Ford\", \"color\":\"red\", \"year\":\"1998\", }",
			"Option D\n[ \"subject\": { \"title\":\"Art History\" \"listing\":\"elective\" ] \"session\":\"Spring\" ] } }"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 45,
		"id": "ccnp-encor-part3-q45",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer must ensure that all traffic leaving AS 200 will choose Link 2 as the exit point. Assuming that all BGP neighbor relationships have been formed and that the attributes have not been changed on any of the routers, which configuration accomplish task?",
		"options": [
			"R4(config-router)#bgp default local-preference 200",
			"R3(config-router)#neighbor 10.1.1.1 weight 200",
			"R3(config-router)#bgp default local-preference 200",
			"R4(config-router)#neighbor 10.2.2.2 weight 200"
		],
		"answer": 0,
		"exhibitImage": "/images/encor-part3/redrawn/q45.svg"
	},
	{
		"sourceQuestionNumber": 46,
		"id": "ccnp-encor-part3-q46",
		"type": "drag_drop",
		"prompt": "Drag and drop the LISP components on the left to the correct description on the right.",
		"answer": [
			2,
			0,
			1
		],
		"items": [
			"IPv4 or IPv6 address of an endpoint within a LISP site",
			"network infrastructure component that learns EID-prefix mapping entries from an ETR",
			"de-encapsulates LISP packets coming from outside of the LISP site to destinations inside of the site"
		],
		"choices": [
			"map server",
			"ETR",
			"EID"
		]
	},
	{
		"sourceQuestionNumber": 47,
		"id": "ccnp-encor-part3-q47",
		"type": "single",
		"prompt": "What is a characteristic of a Type 1 hypervisor?",
		"options": [
			"It is installed on an operating system and supports other operating systems above it.",
			"It is completely independent of the operating system.",
			"Problems in the base operating system can affect the entire system.",
			"It is referred to as a hosted hypervisor."
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 48,
		"id": "ccnp-encor-part3-q48",
		"type": "single",
		"prompt": "What is an advantage of utilizing data models in a multivendor environment?",
		"options": [
			"facilitating a unified approach to configuration and management",
			"lowering CPU load incurred to managed devices",
			"removing the distinction between configuration and runtime state data",
			"improving communication security with binary-encoded protocols"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 49,
		"id": "ccnp-encor-part3-q49",
		"type": "single",
		"prompt": "Refer to the exhibit. Which configuration must be applied for the TACACS+ server to grant access-level rights to remote users?",
		"options": [
			"R1(config)# aaa authorization exec default group tacacs+",
			"R1(config)# aaa authorization exec default local if-authenticated",
			"R1(config)# aaa authentication login enable",
			"R1(config)# aaa accounting commands 15 default start-stop group tacacs+"
		],
		"answer": 0,
		"exhibit": "aaa new-model\naaa authentication login default group tacacs+ local\n!\ntacacs server prod\n address ipv4 10.10.10.23\n key cisco123\n!\nip tacacs source-interface GigabitEthernet0/0"
	},
	{
		"sourceQuestionNumber": 50,
		"id": "ccnp-encor-part3-q50",
		"type": "single",
		"prompt": "Which Cisco Catalyst Center application is responsible for group-based access control permissions?",
		"options": [
			"Design",
			"Provision",
			"Assurance",
			"Policy"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 51,
		"id": "ccnp-encor-part3-q51",
		"type": "single",
		"prompt": "In Cisco SD-WAN, which protocol is used to measure link quality?",
		"options": [
			"OMP",
			"BFD",
			"RSVP",
			"IPsec"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 52,
		"id": "ccnp-encor-part3-q52",
		"type": "single",
		"prompt": "Which NGFW deployment mode can block flows crossing the firewall?",
		"options": [
			"Passive",
			"Tap",
			"Inline tap",
			"Inline"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 53,
		"id": "ccnp-encor-part3-q53",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer is investigating why guest users are able to access other guest devices when the users are connected to the customer guest WLAN. What action resolves this issue?",
		"options": [
			"implement P2P blocking",
			"implement MFP client protection",
			"implement split tunneling",
			"implement Wi-Fi direct policy"
		],
		"answer": 0,
		"exhibitImage": "/images/encor-part3/redrawn/q53.svg"
	},
	{
		"sourceQuestionNumber": 54,
		"id": "ccnp-encor-part3-q54",
		"type": "single",
		"prompt": "What is the role of SD-WAN Controller in a Cisco SD-WAN environment?",
		"options": [
			"to establish secure control plane connections",
			"to monitor, configure, and maintain SD-WAN devices",
			"to provide secure data plane connectivity over WAN links",
			"to perform initial authentication of devices"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 55,
		"id": "ccnp-encor-part3-q55",
		"type": "drag_drop",
		"prompt": "Drag and drop the characteristics from the left onto the corresponding switching architectures on the right.",
		"answer": [
			0,
			0,
			1,
			1
		],
		"items": [
			"Each routing protocol has its own information base",
			"It is built from information obtained from dynamic routing protocols and connected and static routes",
			"It is known as CEF",
			"It is used to make destination prefix-based switching decisions"
		],
		"choices": [
			"RIB",
			"FIB"
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true
	},
	{
		"sourceQuestionNumber": 56,
		"id": "ccnp-encor-part3-q56",
		"type": "single",
		"prompt": "Which configuration creates a CoPP policy that provides unlimited SSH access from client 10.0.0.5 and denies access from all other SSH clients?",
		"options": [
			"Option A\naccess-list 100 permit tcp host 10.0.0.5 any eq 22\naccess-list 100 deny tcp any any eq 22\n!\nclass-map match-all telnet_copp\n match access-group 100\n!\npolicy-map CoPP\n class telnet_copp\n  police 8000\n!\ncontrol-plane\n service-policy input CoPP",
			"Option B\naccess-list 100 permit tcp host 10.0.0.5 any eq 22\naccess-list 100 deny tcp any any eq 22\n!\nclass-map match-all telnet_copp\n match access-group 100\n!\npolicy-map CoPP\n class telnet_copp\n  drop\n!\ncontrol-plane\n service-policy input CoPP",
			"Option C\naccess-list 100 deny tcp host 10.0.0.5 any eq 22\naccess-list 100 permit tcp any any eq 22",
			"Option D\naccess-list 100 permit tcp any any eq 22\naccess-list 100 deny tcp host 10.0.0.5 any eq 22\n!\nclass-map match-all telnet_copp\n match access-group 100\n!\npolicy-map CoPP\n class telnet_copp\n  drop\n!\ncontrol-plane\n service-policy input CoPP"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 57,
		"id": "ccnp-encor-part3-q57",
		"type": "single",
		"prompt": "Which LISP device is responsible for publishing EID-to-RLOC mappings for a site?",
		"options": [
			"ETR",
			"MS",
			"ITR",
			"MR"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 58,
		"id": "ccnp-encor-part3-q58",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer tries to log in to router R1. Which configuration enables a successful login?",
		"options": [
			"R1#username admin privilege 15 aaa authorization exec default local netconf-yang",
			"R1# netconf-yang username admin privilege 15 secret cisco123 aaa new-model aaa authorization exec default local",
			"R1# aaa new-model aaa authorization exec default local enable aaa admin privilege 15",
			"R1# username admin privilege 15 aaa authorization exec default local"
		],
		"answer": 1,
		"exhibitImage": "/images/encor-part3/redrawn/q58.svg"
	},
	{
		"sourceQuestionNumber": 59,
		"id": "ccnp-encor-part3-q59",
		"type": "single",
		"prompt": "Refer to the exhibit. Which privilege level is assigned to VTY users?",
		"options": [
			"1",
			"7",
			"13",
			"15"
		],
		"answer": 0,
		"exhibit": "R1# show running-config | begin line con\nline con 0\n exec-timeout 0 0\n privilege level 15\n logging synchronous\n stopbits 1\nline aux 0\n exec-timeout 0 0\n privilege level 15\n logging synchronous\n stopbits 1\nline vty 0 4\n password 7 03384737389E938\n login\nline vty 5 15\n password 7 03384737389E938\n login\n!\nend\nR1# show running-config | include aaa\nno aaa new-model\nR1#"
	},
	{
		"sourceQuestionNumber": 60,
		"id": "ccnp-encor-part3-q60",
		"type": "single",
		"prompt": "Refer to the exhibit. Which HTTP request produced the REST API response returned by the Cisco Catalyst Center (formerly DNA Center) platform?",
		"options": [
			"GET /network-device?macAddress=ac:4a:56:6c:7c:00",
			"PUT /network-device?macAddress=ac:4a:56:6c:7c:00",
			"POST /network-device?macAddress=ac:4a:56:6c:7c:00",
			"fetch /network-device?macAddress=ac:4a:56:6c:7c:00"
		],
		"answer": 0,
		"exhibit": "{\n  \"inventoryStatusDetail\": \"</status><general code=\\\"SUCCESS\\\"/></ status>\",\n  \"serialNumber\": \"F0L25040021\",\n  \"lastUpdateTime\": 1631261682276,\n  \"hostname\": \"c3504.abc.inc\",\n  \"tagcount\": \"0\",\n  \"***Output omitted***\": \"\",\n  \"lineCardId\": \"\",\n  \"managedAtleastOnce\": true,\n  \"location\": null,\n  \"type\": \"cisco 3504 Wireless LAN controller\",\n  \"managementState\": \"Managed\",\n  \"instanceUuid\": \"6b741b27-f7e7-4470-b6fc-d5168cc59502\",\n  \"instanceTenantId\": \"5e8e896e4d4add00ca2b6487\",\n  \"id\": \"6b74ib27-f7e7-4470-b6fc-d5168cc59502\"\n}"
	},
	{
		"sourceQuestionNumber": 61,
		"id": "ccnp-encor-part3-q61",
		"type": "single",
		"prompt": "Which command set configures RSPAN to capture outgoing traffic from VLAN 3 on interface GigabitEthernet 0/3 while ignoring other VLAN traffic on the same interface?",
		"options": [
			"Option A\nmonitor session 2 source interface gigabitethernet0/3 rx\nmonitor session 2 filter vlan 3",
			"Option B\nmonitor session 2 source interface gigabitethernet0/3 tx\nmonitor session 2 filter vlan 3",
			"Option C\nmonitor session 2 source interface gigabitethernet0/3 rx\nmonitor session 2 filter vlan 1-2,4-4094",
			"Option D\nmonitor session 2 source interface gigabitethernet0/3 tx\nmonitor session 2 filter vlan 1-2,4-4094"
		],
		"answer": 1
	},
	{
		"sourceQuestionNumber": 62,
		"id": "ccnp-encor-part3-q62",
		"type": "drag_drop",
		"prompt": "Drag and drop the characteristics from the left onto the routing protocols they describe on the right.",
		"answer": [
			0,
			1,
			1,
			0
		],
		"items": [
			"Dual Diffusing Update algorithm",
			"cost-based metric",
			"Dijkstra algorithm",
			"metrics are bandwidth, delay, reliability, load, and MTU"
		],
		"choices": [
			"EIGRP",
			"OSPF"
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true
	},
	{
		"sourceQuestionNumber": 63,
		"id": "ccnp-encor-part3-q63",
		"type": "single",
		"prompt": "What is one characteristic of the Cisco SD-Access control plane?",
		"options": [
			"It stores remote routes in a centralized database server",
			"Each router processes every possible destination and route",
			"It allows host mobility only in the wireless network",
			"It is based on VXLAN technology"
		],
		"answer": 0
	},
	{
		"sourceQuestionNumber": 64,
		"id": "ccnp-encor-part3-q64",
		"type": "single",
		"prompt": "Refer to the exhibit. What does the error message relay to the administrator who is trying to configure a Cisco IOS device?",
		"options": [
			"A NETCONF request was made for a data model that does not exist.",
			"The device received a valid NETCONF request and serviced it without error.",
			"A NETCONF message with valid content based on the YANG data models was made, but the request failed.",
			"The NETCONF running datastore is currently locked."
		],
		"answer": 0,
		"exhibit": "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<data xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\"/>"
	},
	{
		"sourceQuestionNumber": 65,
		"id": "ccnp-encor-part3-q65",
		"type": "single",
		"prompt": "Refer to the exhibit. An engineer builds an EEM script to apply an access list. Which statement must be added to complete the script?",
		"options": [
			"event none",
			"action 2.1 cli command “ip access-list extended 101”",
			"action 3.1 cli command ”ip access-list extended 101”",
			"action 6.0 cli command ”ip access-list extended 101″"
		],
		"answer": 0,
		"exhibit": "ip access-list extended 101\n 10 deny ip any any\n!\nevent manager applet Block_Users\naction 1.0 cli command \"enable\"\naction 2.0 cli command \"configure terminal\"\naction 3.0 cli command \"interface GigabitEthernet1\"\naction 4.0 cli command \"ip access-group 101 in\"\naction 5.0 cli command \"ip access-group 101 out\""
	},
	{
		"sourceQuestionNumber": 66,
		"id": "ccnp-encor-part3-q66",
		"type": "single",
		"prompt": "Which encoding is used to protect a username and login with RESTful API basic authentication?",
		"options": [
			"Type-7",
			"SHA-1",
			"MD5",
			"Base64"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 67,
		"id": "ccnp-encor-part3-q67",
		"type": "drag_drop",
		"prompt": "Drag and drop the code snippets from the bottom onto blanks in the Python script so that the program changes the IP address and saves it as a new JSON file on the disk. Not all options are used.",
		"answer": [
			3,
			1,
			0,
			5
		],
		"exhibit": "import json\nwith open(\"json_ios_xe.json\", \"r\") as json_file:\n    json_file_content = json_file.[Blank 1]()\n\ndecoded_json = json.[Blank 2](json_file_content)\ndecoded_json[\"Cisco-IOS-XE-native:interface\"][\"GigabitEthernet\"][0][\"ip\"][\"address\"][\"primary\"][\"address\"] = \"192.168.1.2\"\n\nencoded_json_compact = json.[Blank 3](decoded_json)\nencoded_json_indented = json.dumps(decoded_json, indent=4)\n\nwith open(\"json_ios_xe_compact.json\", \"w\") as json_file:\n    json_file.[Blank 4](encoded_json_compact)\n\nwith open(\"json_ios_xe_indented.json\", \"w\") as json_file:\n    json_file.write(encoded_json_indented)",
		"items": [
			"Blank 1: json_file method",
			"Blank 2: JSON parser",
			"Blank 3: JSON serializer",
			"Blank 4: json_file method"
		],
		"choices": [
			"dumps",
			"loads",
			"open",
			"read",
			"load",
			"write"
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false
	},
	{
		"sourceQuestionNumber": 68,
		"id": "ccnp-encor-part3-q68",
		"type": "multi",
		"prompt": "Which two mechanisms are available to secure NTP? (Choose two)",
		"options": [
			"IP prefix list-based",
			"IPsec",
			"TACACS-based authentication",
			"IP access list-based",
			"Encrypted authentication"
		],
		"answer": [
			3,
			4
		]
	},
	{
		"sourceQuestionNumber": 69,
		"id": "ccnp-encor-part3-q69",
		"type": "single",
		"prompt": "Refer to the exhibit. Which configuration must be applied to ensure that the preferred path for traffic from AS 65010 toward AS 65020 uses the R2 to R4 path?",
		"options": [
			"R4(config)# router bgp 65020 R4(config-router)# bgp default local-preference 300 R5(config)# router bgp 65020 R5(config-router)# bgp default local-preference 200",
			"R2(config)# router bgp 65010 R2(config-router)# bgp default local-preference 300 R1(config)# router bgp 65010 R1(config-router)# bgp default local-preference 200",
			"R2(config)# router bgp 65010 R2(config-router)# bgp default local-preference 200 R1(config)# router bgp 65010 R1(config-router)# bgp default local-preference 300",
			"R4(config)# router bgp 65020 R4(config-router)# bgp default local-preference 200 R5(config)# router bgp 65020 R5(config-router)# bgp default local-preference 300"
		],
		"answer": 1,
		"exhibitImage": "/images/encor-part3/redrawn/q69.svg"
	},
	{
		"sourceQuestionNumber": 70,
		"id": "ccnp-encor-part3-q70",
		"type": "drag_drop",
		"prompt": "Refer to the exhibit. An engineer must deny HTTP traffic from host A to host B while allowing all other communication between the hosts. Drag and drop the commands into the configuration to achieve these results. Some commands may be used more than once. Not all commands are used.",
		"answer": [
			5,
			5,
			0,
			1
		],
		"exhibit": "SW1(config)# ip access-list extended DENY-HTTP\nSW1(config-ext-nacl)# [Blank A] tcp host 10.1.1.10 host 10.1.1.20 eq www\n\nSW1(config)# ip access-list extended MATCH_ALL\nSW1(config-ext-nacl)# [Blank B] ip any any\n\nSW1(config)# vlan access-map HOST-A-B 10\nSW1(config-access-map)# match ip address DENY-HTTP\nSW1(config-access-map)# [Blank C]\n\nSW1(config)# vlan access-map HOST-A-B 20\nSW1(config-access-map)# match ip address MATCH_ALL\nSW1(config-access-map)# [Blank D]\n\nSW1(config)# vlan filter HOST-A-B vlan 10",
		"items": [
			"Blank A: DENY-HTTP ACL action",
			"Blank B: MATCH_ALL ACL action",
			"Blank C: VLAN access-map sequence 10 action",
			"Blank D: VLAN access-map sequence 20 action"
		],
		"choices": [
			"action drop",
			"action forward",
			"filter",
			"match",
			"deny",
			"permit"
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true,
		"exhibitImage": "/images/encor-part3/redrawn/q70.svg"
	},
	{
		"sourceQuestionNumber": 71,
		"id": "ccnp-encor-part3-q71",
		"type": "drag_drop",
		"prompt": "Drag and drop the code snippets from the bottom onto the blanks in the Python script to convert a Python object into a JSON string. Not all options are used.",
		"answer": [
			1,
			0,
			2
		],
		"exhibit": "import [Blank 1]\n\ndata = {\n    \"measurement\": \"freeMemory\",\n    \"maxDataPoints\": 30,\n    \"alert\": True,\n    \"policy\": \"1.2.1\",\n    \"devices\": [{\"model\": \"Cisco 2921 ISR\", \"ipv4\": \"10.10.10.1\"}]\n}\nmodel = data[\"devices\"][0][\"model\"]\n\njson_string = [Blank 2](data)\n\nprint([Blank 3])",
		"items": [
			"Blank 1: imported module",
			"Blank 2: JSON conversion function",
			"Blank 3: serialized JSON variable"
		],
		"choices": [
			"json.dumps",
			"json",
			"json_string",
			"json.loads"
		],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": false
	},
	{
		"sourceQuestionNumber": 72,
		"id": "ccnp-encor-part3-q72",
		"type": "multi",
		"prompt": "Which two new security capabilities are introduced by using a next-generation firewall at the Internet edge? (Choose two)",
		"options": [
			"VPN",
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
		"sourceQuestionNumber": 73,
		"id": "ccnp-encor-part3-q73",
		"type": "single",
		"prompt": "Refer to the exhibit. Which Python code snippet prints the descriptions of disabled interfaces only?",
		"options": [
			"Option A\nfor interface in netconf_data[\"GigabitEthernet\"]:\n    print(interface[\"description\"])",
			"Option B\nfor interface in netconf_data[\"GigabitEthernet\"]:\n    if interface[\"disabled\"] == \"true\":\n        print(interface[\"description\"])",
			"Option C\nfor interface in netconf_data[\"GigabitEthernet\"]:\n    if interface[\"enabled\"] != \"true\":\n        print(interface[\"description\"])",
			"Option D\nfor interface in netconf_data[\"GigabitEthernet\"]:\n    if interface[\"enabled\"] == False:\n        print(interface[\"description\"])"
		],
		"answer": 2,
		"exhibit": ">>> netconf_data[\"GigabitEthernet\"][0][\"enabled\"]\nu'false'\n>>> netconf_data[\"GigabitEthernet\"][1][\"enabled\"]\nu'true'\n>>> netconf_data[\"GigabitEthernet\"][2][\"enabled\"]\nu'false'\n>>> netconf_data[\"GigabitEthernet\"][2][\"description\"]\nu'my description'"
	},
	{
		"sourceQuestionNumber": 74,
		"id": "ccnp-encor-part3-q74",
		"type": "single",
		"prompt": "What is the role of the RP in PIM sparse mode?",
		"options": [
			"The RP responds to the PIM join messages with the source of requested multicast group",
			"The RP maintains default aging timeouts for all multicast streams requested by the receivers",
			"The RP acts as a control-plane node and does not receive or forward multicast packets",
			"The RP is the multicast router that is the root of the PIM-SM shared multicast distribution tree"
		],
		"answer": 3
	},
	{
		"sourceQuestionNumber": 75,
		"id": "ccnp-encor-part3-q75",
		"type": "single",
		"prompt": "An engineer is concerned with the deployment of a new application that is sensitive to inter-packet delay variance. Which command configures the router to be the destination of jitter measurements?",
		"options": [
			"Router(config)# ip sla responder udp-connect 172.29.139.134 5000",
			"Router(config)# ip sla responder tcp-connect 172.29.139.134 5000",
			"Router(config)# ip sla responder udp-echo 172.29.139.134 5000",
			"Router(config)# ip sla responder tcp-echo 172.29.139.134 5000"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 76,
		"id": "ccnp-encor-part3-q76",
		"type": "single",
		"prompt": "Refer to the terminal output. An engineer configured TACACS+ to authenticate remote users, but the configuration is not working as expected. Assuming the server prod uses the shared secret cisco123, which configuration corrects the key-related error?",
		"options": [
			"R1(config)#ip tacacs source-interface Gig0/0",
			"R1(config)#tacacs-server prod R1(config-server-tacacs)#key cisco123",
			"R1(config)#aaa authorization exec default group tacacs+ local",
			"R1(config)#tacacs-server prod R1(config-server-tacacs)#port 1020"
		],
		"answer": 1,
		"exhibitLabel": "Terminal",
		"exhibit": "*Apr 6 13:25:03.826: AAA/BIND(00000055): Bind i/f\n*Apr 6 13:25:03.826: AAA/AUTHEN/LOGIN (00000055): Pick method list 'default'\n*Apr 6 13:25:03.826: TPLUS: Queuing AAA Authentication request 85 for processing\n*Apr 6 13:25:03.826: TPLUS(00000055) login timer started 1020 sec timeout\n*Apr 6 13:25:03.826: TPLUS: processing authentication start request id 85\n*Apr 6 13:25:03.826: TPLUS: Authentication start packet created for 85()\n*Apr 6 13:25:03.826: TPLUS: Using server 10.106.60.182\n*Apr 6 13:25:03.826: TPLUS(00000055)/0/NB_WAIT/225FE2DC: Started 5 sec timeout\n*Apr 6 13:25:03.830: TPLUS(00000055)/0/NB_WAIT: socket event 2\n*Apr 6 13:25:03.830: TPLUS(00000055)/0/NB_WAIT: wrote entire 38 bytes request\n*Apr 6 13:25:03.830: TPLUS(00000055)/0/READ: socket event 1\n*Apr 6 13:25:03.830: TPLUS(00000055)/0/READ: Would block while reading\n*Apr 6 13:25:03.886: TPLUS(00000055)/0/READ: socket event 1\n*Apr 6 13:25:03.886: TPLUS(00000055)/0/READ: read entire 12 header bytes (expect 6 bytes data)\n*Apr 6 13:25:03.886: TPLUS(00000055)/0/READ: socket event 1\n*Apr 6 13:25:03.886: TPLUS(00000055)/0/READ: read entire 18 bytes response\n*Apr 6 13:25:03.886: TPLUS(00000055)/0/225FE2DC: Processing the reply packet\n*Apr 6 13:25:03.886: TPLUS: received bad AUTHEN packet length = 6, expected 43974\n*Apr 6 13:25:03.886: TPLUS: Invalid AUTHEN packet (check keys)"
	},
	{
		"sourceQuestionNumber": 77,
		"id": "ccnp-encor-part3-q77",
		"type": "single",
		"prompt": "What function does VXLAN perform in an SD-Access deployment?",
		"options": [
			"policy plane forwarding",
			"control plane forwarding",
			"data plane forwarding",
			"systems management and orchestration"
		],
		"answer": 2
	},
	{
		"sourceQuestionNumber": 78,
		"id": "ccnp-encor-part3-q78",
		"type": "single",
		"prompt": "What mechanism does PIM use to forward multicast traffic?",
		"options": [
			"PIM sparse mode uses a pull model to deliver multicast traffic",
			"PIM dense mode uses a pull model to deliver multicast traffic",
			"PIM sparse mode uses receivers to register with the RP",
			"PIM sparse mode uses a flood and prune model to deliver multicast traffic"
		],
		"answer": 0
	}
];
