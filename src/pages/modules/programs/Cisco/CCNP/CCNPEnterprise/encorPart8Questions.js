export const CCNP_ENCOR_PART8_QUESTIONS = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part8-q1",
		"type": "single",
		"prompt": "What is the result of the configuration?",
		"exhibit": "policy-map port-queue\n class dscp-10-11-12\n  bandwidth percent 20\n  queue-limit dscp 10 percent 20\n  queue-limit dscp 11 percent 30\n  queue-limit dscp 12 percent 20",
		"exhibitLabel": "QoS policy configuration",
		"options": [
			"DSCP values 10, 11, and 12 are collectively assigned 70% of the total bandwidth, with each DSCP value having its own queue limit.",
			"DSCP values 10, 11, and 12 share 20% of the bandwidth; their queue limits are 20%, 30%, and 20%, respectively.",
			"DSCP values 10, 11, and 12 each receive an equal share of the bandwidth, with a 20% queue limit for each.",
			"DSCP values 10, 11, and 12 are respectively allocated 20%, 30%, and 20% of the policy-map bandwidth."
		],
		"answer": 1,
		"explanation": "The class receives 20% of interface bandwidth. The three queue-limit settings define separate queue thresholds; they do not add to the class bandwidth."
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part8-q2",
		"type": "single",
		"prompt": "What is the result of the configuration?",
		"exhibit": "Service-policy output: AutoQos-4.0-Output-Policy\n  queue stats for all priority classes:\n    Queueing\n    priority level 1\n    (total drops) 0\n    (bytes output) 2693490\n  Class-map: AutoQos-4.0-Output-Priority-Queue (match-any)\n    Match: dscp cs4 (32) cs5 (40) ef (46)\n    Match: cos 5\n    Priority: 30% (300000 kbps), burst bytes 7500000,\n    Priority Level: 1",
		"exhibitLabel": "Policy-map interface output",
		"options": [
			"All traffic is shaped to a maximum rate of 300,000 kbps.",
			"Queue limits are set based on packet count and total drops.",
			"High-priority traffic is allocated 30% of the bandwidth.",
			"All DSCP traffic is assigned priority level 1."
		],
		"answer": 2,
		"explanation": "The priority class is allocated 30% of interface bandwidth; the setting does not shape all interface traffic."
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part8-q3",
		"type": "single",
		"prompt": "R1 is the primary VRRP router and advertises every 3 seconds. Which command must be added to the backup routers so they learn the primary advertisement interval?",
		"exhibit": "R1: vrrp 1 ip 192.168.1.254\n    vrrp 1 timers advertise 3\n    vrrp 1 priority 120\nR2: vrrp 1 ip 192.168.1.254\n    vrrp 1 priority 110\nR3: vrrp 1 ip 192.168.1.254\n    vrrp 1 priority 100",
		"exhibitLabel": "VRRP interface configuration",
		"options": [
			"vrrp 1 timers learn",
			"vrrp 1 timers advertise 3",
			"vrrp 1 preempt",
			"vrrp 1 preempt delay minimum 3"
		],
		"answer": 0,
		"explanation": "The backup routers use `vrrp 1 timers learn` to learn the advertisement interval from the master."
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part8-q4",
		"type": "single",
		"prompt": "A developer needs a token format that encodes claims and securely exchanges information between two parties without encryption. Which token type meets this requirement?",
		"options": [
			"An encoded JSON token used for authentication only",
			"An encrypted JSON token used for authentication",
			"An encoded JSON token used to securely exchange information",
			"An encrypted JSON token used for authorization"
		],
		"answer": 2,
		"explanation": "A signed JSON Web Token (JWT) encodes claims and protects their integrity without encrypting the payload."
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part8-q5",
		"type": "match",
		"matchStyle": "numbers",
		"prompt": "Match each endpoint device to the multilayer security approach suited to secure corporate network access.",
		"items": ["Corporate security camera", "Corporate desktop", "Vendor tablet"],
		"choices": ["MAB", "802.1X", "WebAuth"],
		"answer": [0, 1, 2],
		"explanation": "MAB suits devices without an 802.1X supplicant or display, 802.1X suits managed desktops, and WebAuth suits a browser-capable guest device."
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part8-q6",
		"type": "drag_drop",
		"prompt": "Complete the EEM applet by matching each numbered blank with a configuration snippet. The applet updates an interface description when a new CDP neighbor is detected. Not all options are used.",
		"exhibit": "event manager applet update-port-description\nevent [Blank 1] interface regexp .*Ethernet.* cdp add\naction 1.0 string trimright \"$_nd_cdp_entry_name\" \".cisco.com\"\naction 1.1 set _host \"$_string_result\"\naction 2.0 [Blank 2] \"port ID Ethernet([0-9]/[0-9])\" \"$_nd_port_id\" match _int\naction 2.1 set _int \"$_nd_port_id\"\naction 3.0 cli command \"enable\"\naction 3.1 cli command \"config t\"\naction 3.2 cli command \"interface $_nd_local_intf_name\"\naction 3.3 cli command \"description Connected to $_host $_int\"\naction 3.4 cli command \"do write memory\"\naction 4.0 [Blank 3] \"EEM updated description on $_nd_local_intf_name and saved config\"\naction 5.0 exit",
		"exhibitLabel": "EEM neighbor-discovery applet",
		"items": ["Blank 1", "Blank 2", "Blank 3"],
		"choices": ["neighbor-discovery", "cns-event", "regexp", "publish-event", "syslog pattern", "syslog msg"],
		"answer": [0, 2, 5],
		"explanation": "The applet listens for a CDP neighbor-discovery event, uses `regexp` to extract the port, and writes the completion message with `syslog msg`."
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part8-q7",
		"type": "single",
		"prompt": "Assuming the IP address is a valid Python string and the NETCONF service is available, what does the snippet achieve?",
		"exhibit": "from ncclient import manager\n\nwith manager.connect(\n    host=\"192.168.0.1\",\n    port=22,\n    username=\"admin\",\n    password=\"password1\",\n    hostkey_verify=True,\n    device_params={\"name\": \"nexus\"}\n) as m:\n    ...",
		"exhibitLabel": "NETCONF connection snippet",
		"options": [
			"It creates a temporary connection to a Cisco Nexus device and retrieves an API token.",
			"It opens a tunnel and encapsulates login information if the host key is correct.",
			"It opens an ncclient connection to a Cisco Nexus device and keeps it open for the context duration.",
			"It creates an SSH connection using a stored key and ignores the password."
		],
		"answer": 2,
		"explanation": "The `with` statement opens an ncclient manager connection and closes it when the context exits."
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part8-q8",
		"type": "single",
		"prompt": "Which statement describes the dynamic key establishment used for downlink MACsec after successful IEEE 802.1X authentication?",
		"options": [
			"IEEE 802.1AE provides encryption and authentication services.",
			"MKA establishes MACsec keys between the host and switch using keying material from a successful IEEE 802.1X session.",
			"MKA uses keys generated through an anonymous Diffie-Hellman exchange.",
			"IEEE 802.1AE is negotiated using Cisco AnyConnect NAM and the SAP protocol."
		],
		"answer": 1,
		"explanation": "MKA uses keying material from the authenticated session to establish and distribute MACsec session keys."
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part8-q9",
		"type": "single",
		"prompt": "Which feature maintains HSRP state when control switches from an active route processor to a standby route processor on a supported device?",
		"options": ["Preemption", "IP SLA tracking", "Stateful switchover", "HSRP tracking"],
		"answer": 2,
		"explanation": "Stateful Switchover synchronizes state to the standby route processor so HSRP state is preserved during a switchover."
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part8-q10",
		"type": "match",
		"matchStyle": "numbers",
		"prompt": "Match each REST API access method to its description.",
		"items": ["HTTP basic authentication", "OAuth 2.0", "No authentication"],
		"choices": [
			"Username and password in an encoded string",
			"Authorization through an authorization server",
			"Public API resource"
		],
		"answer": [0, 1, 2],
		"explanation": "Basic authentication sends encoded credentials, OAuth 2.0 uses an authorization server to issue tokens, and a public resource may require no authentication."
	},
	{
		"sourceQuestionNumber": 11,
		"id": "ccnp-encor-part8-q11",
		"type": "multi",
		"prompt": "Which two campus Layer 3 design practices address route aggregation toward the core and ECMP load distribution? (Choose two)",
		"options": [
			"Configure passive-interface on nontransit links.",
			"Implement security features at the core.",
			"Summarize routes from the aggregation layer toward the core layer.",
			"Tune Cisco Express Forwarding load balancing hash for ECMP routing.",
			"Summarize from the access layer toward the aggregation layer."
		],
		"answer": [2, 3],
		"explanation": "Summarization toward the core and tuning the CEF hash for ECMP are the two practices described."
	},
	{
		"sourceQuestionNumber": 12,
		"id": "ccnp-encor-part8-q12",
		"type": "single",
		"prompt": "Which component provides the centralized management plane for Cisco SD-WAN?",
		"options": [
			"SD-WAN Validator (formerly vBond)",
			"WAN Edge",
			"SD-WAN Controller (formerly vSmart)",
			"SD-WAN Manager (formerly vManage)"
		],
		"answer": 3,
		"explanation": "SD-WAN Manager, formerly vManage, provides centralized network management."
	},
	{
		"sourceQuestionNumber": 13,
		"id": "ccnp-encor-part8-q13",
		"type": "single",
		"prompt": "Which virtual switch allows centralized management of networking across multiple ESXi hosts?",
		"options": ["OVS", "vSwitch", "AVS", "vDS"],
		"answer": 3,
		"explanation": "A VMware Distributed Switch (vDS) provides centralized management across multiple ESXi hosts."
	},
	{
		"sourceQuestionNumber": 14,
		"id": "ccnp-encor-part8-q14",
		"type": "single",
		"prompt": "What is one advantage of reusable data model definitions when adding functionality to an API client application?",
		"options": ["Increased compatibility", "Easier feature extensibility", "Stronger security properties", "Lower resource requirements"],
		"answer": 1,
		"explanation": "Reusable models reduce duplicated data structures and make new client features easier to extend."
	},
	{
		"sourceQuestionNumber": 15,
		"id": "ccnp-encor-part8-q15",
		"type": "multi",
		"prompt": "Which two actions are recommended transport-security practices for protecting REST API communications? (Choose two)",
		"options": [
			"Enable out-of-band authentication.",
			"Use TLS for encryption.",
			"Enable mutual TLS authentication of the session.",
			"Use TACACS+ authentication.",
			"Use a password hash."
		],
		"answer": [1, 2],
		"explanation": "TLS encrypts traffic in transit; mutual TLS also authenticates both the client and server."
	},
	{
		"sourceQuestionNumber": 16,
		"id": "ccnp-encor-part8-q16",
		"type": "multi",
		"prompt": "Which two identity and access-control mechanisms are used in an OAuth 2.0 deployment with an OpenID Connect identity layer? (Choose two)",
		"options": ["Custom headers", "Authentication", "Authorization", "Request management", "Accounting"],
		"answer": [1, 2],
		"explanation": "OAuth 2.0 handles authorization, while OpenID Connect adds user authentication."
	},
	{
		"sourceQuestionNumber": 17,
		"id": "ccnp-encor-part8-q17",
		"type": "single",
		"prompt": "The DC2 server expects traffic from the DC1 database to use source network 10.50.250.0/24. The server initiates a connection to inside-global address 10.50.250.1. Assuming correct routing, platform support, and no filtering, which endpoints can initiate communication with this static NAT configuration?",
		"exhibitImage": "/images/encor-part8/redrawn/q17.svg",
		"options": [
			"Only the server can initiate communication.",
			"Only the database can initiate communication.",
			"The server and database cannot communicate.",
			"The server and database can initiate communication."
		],
		"answer": 3,
		"explanation": "A static one-to-one NAT entry exists before traffic begins, allowing either endpoint to initiate communication."
	},
	{
		"sourceQuestionNumber": 18,
		"id": "ccnp-encor-part8-q18",
		"type": "single",
		"prompt": "In a LISP environment, which function is performed by an ETR?",
		"exhibitImage": "/images/encor-part8/redrawn/q18.svg",
		"options": [
			"It locates EID-to-RLOC mappings for all traffic going to LISP-capable sites.",
			"It forwards encapsulated messages from the map server to the authoritative ITR for the EID.",
			"It registers EID prefixes with the map server.",
			"It accepts registration requests and aggregates registered EID prefixes to client ITRs."
		],
		"answer": 2,
		"explanation": "An ETR registers its site's EID prefixes and RLOC information with the map server using Map-Register messages."
	},
	{
		"sourceQuestionNumber": 19,
		"id": "ccnp-encor-part8-q19",
		"type": "single",
		"prompt": "Which functional category of API does Cisco Catalyst SD-WAN Manager use to retrieve performance statistics for external monitoring systems?",
		"options": ["Monitoring APIs", "Management APIs", "Northbound APIs", "Southbound APIs"],
		"answer": 0,
		"explanation": "Monitoring APIs expose operational and performance statistics such as device health and interface counters."
	},
	{
		"sourceQuestionNumber": 20,
		"id": "ccnp-encor-part8-q20",
		"type": "single",
		"prompt": "What is the result of the Python script?",
		"exhibit": "from ncclient import manager\n\nRTR1_MGR = manager.connect(\n    host=\"192.168.10.1\",\n    port=830,\n    username=\"admin\",\n    password=\"cisco\",\n    hostkey_verify=False,\n    device_params={\"name\": \"csr\"}\n)\nFILTER = \"\"\"\n<filter>\n  <native xmlns=\"http://cisco.com/ns/yang/Cisco-IOS-XE-native\">\n    <interface></interface>\n  </native>\n</filter>\n\"\"\"\nprint(RTR1_MGR.get_config(\"running\", FILTER))\nRTR1_MGR.close_session()",
		"exhibitLabel": "NETCONF running-configuration filter",
		"options": [
			"It configures a new interface and prints the applied configuration.",
			"It updates the username and password and prints the new configuration.",
			"It prints interface error logs and recent events.",
			"It prints the running configuration of the interfaces on the device."
		],
		"answer": 3,
		"explanation": "The script passes an interface filter to `get_config` and prints the matching running configuration."
	},
	{
		"sourceQuestionNumber": 21,
		"id": "ccnp-encor-part8-q21",
		"type": "single",
		"prompt": "Which solution supports hardware-based, line-rate Ethernet frame encryption between two sites connected by a transparent Layer 2 WAN service?",
		"options": ["IPsec", "TrustSec", "MACsec", "GRE"],
		"answer": 2,
		"explanation": "MACsec provides Layer 2 frame encryption and can be processed at line rate by dedicated hardware."
	},
	{
		"sourceQuestionNumber": 22,
		"id": "ccnp-encor-part8-q22",
		"type": "single",
		"prompt": "Which signed claims token can validate a client's authorization context and be transmitted in HTTP requests?",
		"options": ["SSH", "TLS", "HTTPS", "JWT"],
		"answer": 3,
		"explanation": "A signed JWT carries claims and is commonly sent in an HTTP Authorization header."
	},
	{
		"sourceQuestionNumber": 23,
		"id": "ccnp-encor-part8-q23",
		"type": "multi",
		"prompt": "Which two hierarchical network layers are combined in a collapsed-core, two-tier campus design? (Choose two)",
		"options": ["Edge nodes", "Distribution nodes", "Extended nodes", "Core nodes", "Border nodes"],
		"answer": [1, 3],
		"explanation": "A collapsed-core design combines the distribution and core layers."
	},
	{
		"sourceQuestionNumber": 24,
		"id": "ccnp-encor-part8-q24",
		"type": "single",
		"prompt": "The default login method must use TACACS+ first and allow login without credentials if TACACS+ is unavailable. Which configuration accomplishes this?",
		"options": [
			"aaa new-model\naaa authentication login telnet group tacacs+ none\naaa session-id common",
			"aaa new-model\naaa authentication login default group tacacs+\naaa session-id common",
			"aaa new-model\naaa authentication login default group tacacs+ none\naaa session-id common",
			"aaa new-model\naaa authentication login VTY group tacacs+ none\naaa session-id common"
		],
		"answer": 2,
		"explanation": "The default method list tries TACACS+ and then uses `none` if that method is unavailable."
	},
	{
		"sourceQuestionNumber": 25,
		"id": "ccnp-encor-part8-q25",
		"type": "single",
		"prompt": "Which multicast operational mode initially floods multicast traffic and sends a prune upstream when no downstream receivers or routers require it?",
		"options": ["PIM sparse mode", "PIM dense mode", "IGMPv3", "IGMPv2"],
		"answer": 1,
		"explanation": "PIM dense mode initially floods traffic and prunes branches without interested receivers."
	},
	{
		"sourceQuestionNumber": 26,
		"id": "ccnp-encor-part8-q26",
		"type": "single",
		"prompt": "What is the role of the switch in the NTP hierarchy?",
		"exhibit": "ntp server 192.168.1.1 version 2\nntp server 192.168.1.2 version 3\nntp peer 192.168.1.3\nntp authenticate\nntp authentication-key 1 md5 141E1D7C1A3B15\nntp trusted-key 1",
		"exhibitLabel": "NTP configuration",
		"options": [
			"The switch operates as an NTP stratum 1 server.",
			"The switch is configured as an NTP broadcast client.",
			"The switch is configured as an NTP master.",
			"The switch is configured as an NTP client."
		],
		"answer": 3,
		"explanation": "The `ntp server` commands configure the switch to use remote NTP sources, making it an NTP client."
	},
	{
		"sourceQuestionNumber": 27,
		"id": "ccnp-encor-part8-q27",
		"type": "single",
		"prompt": "Which sequence of integers is printed, one per line?",
		"exhibit": "for x in range(0, 5):\n    print(x)",
		"exhibitLabel": "Python range loop",
		"options": ["0, 1, 2, 3, 4, 5", "(0, 5)", "0, 5", "0, 1, 2, 3, 4"],
		"answer": 3,
		"explanation": "Python's `range(0, 5)` includes 0 and stops before 5."
	},
	{
		"sourceQuestionNumber": 28,
		"id": "ccnp-encor-part8-q28",
		"type": "drag_drop",
		"prompt": "Complete the EEM applet that enables Loopback0 and logs a message when the specified syslog message is received. Not all commands are used.",
		"exhibit": "event [Blank 1] Enable_Loopback0\nevent [Blank 2] \"Interface Loopback0, changed state to administratively down\"\naction 1.0 cli command \"enable\"\naction 2.0 cli command \"configure terminal\"\naction 3.0 cli command \"interface loopback 0\"\naction 4.0 cli command \"no shutdown\"\naction 5.0 [Blank 3] \"Loopback0 has been enabled\"\naction 6.0 cli command \"end\"",
		"exhibitLabel": "EEM Loopback0 applet",
		"items": ["Blank 1", "Blank 2", "Blank 3"],
		"choices": ["syslog msg", "syslog pattern", "manager applet", "manager detector"],
		"answer": [2, 1, 0],
		"explanation": "The applet uses `manager applet` to define it, `syslog pattern` to trigger it, and `syslog msg` to log its action."
	},
	{
		"sourceQuestionNumber": 29,
		"id": "ccnp-encor-part8-q29",
		"type": "single",
		"prompt": "A Python script loads the exhibit into a variable named `data`. Which expression returns `Gi1/0/2`?",
		"exhibit": "{\n  \"hostname\": \"CoreSW1\",\n  \"platform\": \"C9500\",\n  \"interfaces\": [\"Gi1/0/1\", \"Gi1/0/2\", \"Gi1/0/3\"]\n}",
		"exhibitLabel": "JSON device data",
		"options": [
			"data[\"interfaces\"][\"Gi1/0/2\"]",
			"data[\"interfaces\"][2]",
			"data[\"Gi1/0/2\"]",
			"data[\"interfaces\"][1]"
		],
		"answer": 3,
		"explanation": "The interfaces value is a list, and index 1 returns its second entry."
	},
	{
		"sourceQuestionNumber": 30,
		"id": "ccnp-encor-part8-q30",
		"type": "single",
		"prompt": "Assuming the username, password, and time module are defined, what does the script do after a successful reachability check?",
		"exhibit": "from pythonping import ping\nimport paramiko\nimport sys\ns = \"%s %s\" % (sys.argv[1], \"\")\ns1 = s.replace(\" \", \"\")\nip = s1\nt = \"%s %s\" % (sys.argv[2], \"\")\nr = ping(s1, count=7)\nr1 = r.success()\nif r1 != True:\n    exit()\nclient = paramiko.SSHClient()\nclient.load_system_host_keys()\nclient.set_missing_host_key_policy(paramiko.AutoAddPolicy())\nclient.connect(ip, port=22, username=usr, password=pswd)\nstdin, stdout, stderr = client.exec_command(t + \"\\n\")\ntime.sleep(3)\nprint(t)\nfor u in stdout:\n    print(u)\nclient.close()",
		"exhibitLabel": "Ping and SSH automation script",
		"options": [
			"Displays command output without checking device reachability.",
			"Displays the output of a command entered on the device in a single line.",
			"Connects by SSH to an IP address manually entered on the device.",
			"Displays the output of the command executed over SSH."
		],
		"answer": 3,
		"explanation": "After ping succeeds, Paramiko executes the supplied command over SSH and prints each output line."
	},
	{
		"sourceQuestionNumber": 31,
		"id": "ccnp-encor-part8-q31",
		"type": "match",
		"matchStyle": "numbers",
		"prompt": "Match each QoS configuration snippet to its description.",
		"items": [
			"Class A: police cir 100000",
			"Class B: priority 100",
			"Class C: bandwidth 100",
			"Class D: shape average 100000"
		],
		"choices": [
			"Limits throughput to 100 Kbps by dropping excess traffic",
			"Creates a strict priority queue with a maximum throughput of 100 Kbps",
			"Guarantees a minimum throughput of 100 Kbps",
			"Limits throughput to 100 Kbps by queuing excess traffic"
		],
		"answer": [0, 1, 2, 3],
		"explanation": "Policing drops excess traffic, priority provides LLQ, bandwidth guarantees a minimum, and shaping queues excess traffic."
	},
	{
		"sourceQuestionNumber": 32,
		"id": "ccnp-encor-part8-q32",
		"type": "match",
		"matchStyle": "numbers",
		"prompt": "Match each characteristic to the technology type it describes.",
		"items": [
			"Maintains consistent configuration state of infrastructure resources",
			"Puppet is an example of this technology type",
			"Automates workflows across multiple technologies and domains",
			"Terraform is an example of this technology type"
		],
		"choices": ["Configuration Management", "Orchestration"],
		"answer": [0, 0, 1, 1],
		"explanation": "Configuration management maintains resource state; orchestration coordinates workflows across systems."
	},
	{
		"sourceQuestionNumber": 33,
		"id": "ccnp-encor-part8-q33",
		"type": "multi",
		"prompt": "What are two potential architectural benefits of a directly routed traditional WAN instead of an encapsulated SD-WAN overlay? (Choose two)",
		"options": [
			"Comprehensive configuration standardization",
			"Lower data plane overhead",
			"Simplified troubleshooting",
			"Lower control plane abstraction",
			"Faster fault detection"
		],
		"answer": [1, 3],
		"explanation": "A directly routed WAN avoids overlay encapsulation overhead and has less control-plane abstraction."
	},
	{
		"sourceQuestionNumber": 34,
		"id": "ccnp-encor-part8-q34",
		"type": "single",
		"prompt": "Which action provides sufficient dynamic one-to-one NAT mappings for all 254 potential hosts simultaneously?",
		"exhibit": "ip nat pool Internet 10.10.10.1 10.10.10.100 netmask 255.255.255.0\nip nat inside source route-map Users pool Internet\n\nip access-list standard Users\n 10 permit 192.168.1.0 0.0.0.255\n\nroute-map Users permit 10\n match ip address Users",
		"exhibitLabel": "NAT pool and route-map configuration",
		"options": [
			"Configure a match-host type NAT pool.",
			"Reconfigure the pool to use the 192.168.1.0 address range.",
			"Increase the NAT pool size to support 254 usable addresses.",
			"Configure a one-to-one type NAT pool."
		],
		"answer": 2,
		"explanation": "The existing pool contains 100 addresses; the pool must provide 254 usable addresses for all hosts simultaneously."
	},
	{
		"sourceQuestionNumber": 35,
		"id": "ccnp-encor-part8-q35",
		"type": "single",
		"prompt": "An engineer must modify ACL EGRESS to allow all IP traffic from 10.1.10.0/24 to 10.1.2.0/24 without disrupting existing traffic flows. Which configuration should be used?",
		"exhibit": "Extended IP access list EGRESS\n10 permit ip 10.1.100.0 0.0.0.255 10.1.2.0 0.0.0.255\n20 deny ip any any",
		"exhibitLabel": "Existing EGRESS access list",
		"options": [
			"config t\nip access-list extended EGRESS\npermit ip 10.1.10.0 255.255.255.0 10.1.2.0 255.255.255.0",
			"config t\nip access-list extended EGRESS\n5 permit ip 10.1.10.0 0.0.0.255 10.1.2.0 0.0.0.255",
			"config t\nip access-list extended EGRESS2\npermit ip 10.1.10.0 0.0.0.255 10.1.2.0 0.0.0.255\npermit ip 10.1.100.0 0.0.0.255 10.1.2.0 0.0.0.255\ndeny ip any any\ninterface g0/1\nno ip access-group EGRESS out\nip access-group EGRESS2 out",
			"config t\nip access-list extended EGRESS\npermit ip 10.1.10.0 0.0.0.255 10.1.2.0 0.0.0.255"
		],
		"answer": 1,
		"explanation": "Sequence number 5 inserts the new permit before sequence 10 and the existing deny at sequence 20."
	},
	{
		"sourceQuestionNumber": 36,
		"id": "ccnp-encor-part8-q36",
		"type": "multi",
		"prompt": "Which two authentication methods can be used to assign scalable group tags to users in a Cisco TrustSec architecture? (Choose two)",
		"options": ["Modular QoS", "Policy routing", "Web authentication", "DHCP", "IEEE 802.1X"],
		"answer": [2, 4],
		"explanation": "Cisco ISE can assign SGTs after successful WebAuth or 802.1X authentication."
	},
	{
		"sourceQuestionNumber": 37,
		"id": "ccnp-encor-part8-q37",
		"type": "single",
		"prompt": "Which traditional multilayer network design reduces convergence time between an aggregation layer and a Layer 2 access layer?",
		"options": [
			"A traditional looped design that extends common VLANs between separate access switches",
			"Cisco SD-Access between aggregation intermediate nodes and access layers",
			"Cisco SD-Access between aggregation and access-layer edge nodes",
			"A traditional nonlooped design that keeps VLANs localized to individual access switches"
		],
		"answer": 3,
		"explanation": "A nonlooped routed-access design localizes VLANs and reduces spanning-tree scope and convergence dependencies."
	},
	{
		"sourceQuestionNumber": 38,
		"id": "ccnp-encor-part8-q38",
		"type": "single",
		"prompt": "What is the broad source of security visibility in Cisco Cyber Threat Defense?",
		"options": [
			"Security threats based on log messages and telemetry information",
			"User-stored data and internal dependencies for running programs",
			"Network software vulnerabilities through continuous scan probes",
			"Command-and-control traffic between compromised hosts and attackers"
		],
		"answer": 0,
		"explanation": "Cyber Threat Defense uses network telemetry, logs, and contextual information to provide threat visibility."
	},
	{
		"sourceQuestionNumber": 39,
		"id": "ccnp-encor-part8-q39",
		"type": "single",
		"prompt": "Which mechanism can provide delegated stateless REST authorization using scoped, self-contained access tokens?",
		"options": ["OAuth 2.0 tokens", "Cookie-based session authentication", "API keys", "SSL/TLS certificate encryption"],
		"answer": 0,
		"explanation": "OAuth 2.0 access tokens can represent delegated authorization and include scopes for permitted access."
	},
	{
		"sourceQuestionNumber": 40,
		"id": "ccnp-encor-part8-q40",
		"type": "single",
		"prompt": "An engineer must configure the device to run `show running-config` and terminate the session when user CCNP logs in. Which configuration change is required?",
		"exhibit": "aaa new-model\naaa authentication login default local-case enable\naaa authentication login ADMIN local-case\nusername CCNP secret Str0ngP@ssw0rd!\nline 0 4\n login authentication ADMIN",
		"exhibitLabel": "AAA and line configuration",
		"options": [
			"Add the `autocommand` keyword to the `aaa authentication` command.",
			"Add the `access-class` keyword to the `aaa authentication` command.",
			"Add the `access-class` keyword to the `username` command.",
			"Add the `autocommand` keyword to the `username` command."
		],
		"answer": 3,
		"explanation": "The `username` command's `autocommand` option runs a command at login and terminates the session when it completes."
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part8-q41",
		"type": "single",
		"prompt": "Which configuration must be added to enable remote access only through SSHv1 or SSHv2 to this router?",
		"exhibit": "hostname router\nip domain-name cisco.com\nline vty 0 15\n session-timeout 30\n exec-timeout 120 0\n login local",
		"exhibitLabel": "Router VTY configuration",
		"options": [
			"Option A\ncrypto key generate rsa modulus 2048\nip ssh version 2\nline vty 0 15\n transport input all",
			"Option B\ncrypto key generate rsa modulus 2048\nip ssh version 2\nline vty 0 15\n transport input ssh",
			"Option C\nip ssh version 2",
			"Option D\nline vty 0 15\n transport input ssh\n transport output ssh"
		],
		"answer": 1,
		"explanation": "The configuration generates RSA keys, selects SSHv2, and restricts VTY input to SSH."
	},
	{
		"sourceQuestionNumber": 42,
		"id": "ccnp-encor-part8-q42",
		"type": "single",
		"prompt": "Assuming the SSH connection and command execution succeed, what is the intended result of the parsing logic for the LLDP neighbor rows?",
		"exhibit": "Edge-3#show lldp neighbors\nCapability codes: (R) Router, (B) Bridge, (T) Telephone, (P) Repeater\nDevice ID           Local Intf  Hold-time  Capability  Port ID\nCore-SW.cisco.lab   Gi0/3       120        R           Gi0/3\nEdge-2.cisco.lab    Gi0/2       120                    Gi0/2\nEdge-1.cisco.lab    Gi0/1       120                    Gi0/1\nTotal entries displayed: 3\n\nu2 = []\nclient = paramiko.SSHClient()\nclient.load_system_host_keys()\nclient.set_missing_host_key_policy(paramiko.AutoAddPolicy())\nclient.connect(\"192.168.1.1\", port=22, username=\"cisco\", password=\"cisco\", allow_agent=False)\nstdin, stdout, stderr = client.exec_command(\"show lldp neighbors\\n\")\nfor line in stdout:\n    if \"Router\" not in line and \"Capability\" not in line and \"Repeater\" not in line:\n        if \"Device ID\" not in line and \"displayed\" not in line:\n            row = line.split()\n            if row:\n                u2.append(row)",
		"exhibitLabel": "LLDP output and Python parser",
		"options": [
			"It generates a list containing only the hostname of each LLDP neighbor.",
			"It generates a list of LLDP neighbor records and their available capability fields.",
			"It generates a list of routers with the Repeater capability.",
			"It generates a count of the LLDP neighbors."
		],
		"answer": 1,
		"explanation": "The loop filters the header and summary lines, splits each remaining row, and appends the fields to `u2`."
	},
	{
		"sourceQuestionNumber": 43,
		"id": "ccnp-encor-part8-q43",
		"type": "single",
		"prompt": "Which structured data-interchange format is commonly used for a network API request body?",
		"options": ["HTML", "Perl", "JSON", "Python"],
		"answer": 2,
		"explanation": "JSON is a lightweight structured data-interchange format commonly used in REST API request and response bodies."
	},
	{
		"sourceQuestionNumber": 44,
		"id": "ccnp-encor-part8-q44",
		"type": "single",
		"prompt": "An engineer must configure an EEM applet to shut down and bring an interface back up when the IP SLA has a problem. Which configuration should be used?",
		"exhibit": "ip sla 10\n icmp-echo 192.168.10.20\n timeout 500\n frequency 3\nip sla schedule 10 life forever start-time now\ntrack 10 ip sla 10 reachability",
		"exhibitLabel": "IP SLA and tracking configuration",
		"options": [
			"event manager applet EEM_IP_SLA\nevent track 10 state down",
			"event manager applet EEM_IP_SLA\nevent track 10 state unreachable",
			"event manager applet EEM_IP_SLA\nevent sla 10 state unreachable",
			"event manager applet EEM_IP_SLA\nevent sla 10 state down"
		],
		"answer": 0,
		"explanation": "The IP SLA operation is tracked, and an EEM applet can trigger when track object 10 enters the down state."
	},
	{
		"sourceQuestionNumber": 45,
		"id": "ccnp-encor-part8-q45",
		"type": "single",
		"prompt": "In a zero-trust architecture, which logical plane evaluates authorization policy and communicates access decisions to enforcement points?",
		"options": ["Management plane", "Plug-and-play", "Data plane", "Control plane"],
		"answer": 3,
		"explanation": "The control plane evaluates identity, policy, and context; enforcement points apply its decisions in the data plane."
	},
	{
		"sourceQuestionNumber": 46,
		"id": "ccnp-encor-part8-q46",
		"type": "single",
		"prompt": "Which line converts the JSON-formatted string returned by the command into a Python object?",
		"exhibit": "from cli import *\nimport json\ncmd = \"show ip int brief | json\"\njson_data = cli(cmd)\njson_final = json.import(json_data)\nprint(json_final[\"TABLE_intf\"][\"ROW_intf\"][0][\"prefix\"])",
		"exhibitLabel": "On-box Python JSON parsing",
		"options": [
			"json_final = json.loads(json_data)",
			"print(json_final[\"TABLE_intf\"][\"ROW_intf\"][0][\"prefix\"])",
			"from cli import json",
			"cmd1 = \"show ip int brief | json\""
		],
		"answer": 0,
		"explanation": "`json.loads` parses a JSON-formatted string into Python objects."
	},
	{
		"sourceQuestionNumber": 47,
		"id": "ccnp-encor-part8-q47",
		"type": "single",
		"prompt": "Which JSON structure represents the people as a named `Person` collection containing hobby arrays?",
		"exhibit": "Person 1: Johnny Table; hobbies: Running, Video games\nPerson 2: Billy Smith; hobbies: Napping, Reading",
		"exhibitLabel": "Source people and hobbies",
		"options": [
			"{[{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': 'Running', 'Hobbies': 'Video games'}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': 'Napping', 'Hobbies': 'Reading'}]}",
			"{'Person': [{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': 'Running', 'Video games'}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': 'Napping', 'Reading'}]}",
			"{'Person': [{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': ['Running', 'Video games']}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': ['Napping', 'Reading']}] }",
			"{[{'First Name': 'Johnny', 'Last Name': 'Table', 'Hobbies': ['Running', 'Video games']}, {'First Name': 'Billy', 'Last Name': 'Smith', 'Hobbies': ['Napping', 'Reading']}]}"
		],
		"answer": 2,
		"explanation": "Option C uses a named `Person` collection and represents each person's hobbies as an array."
	},
	{
		"sourceQuestionNumber": 48,
		"id": "ccnp-encor-part8-q48",
		"type": "single",
		"prompt": "Assuming the established NETCONF session `m` is connected to 192.168.1.10, what is the result of running the script?",
		"exhibit": "interface_filter = \"\"\"\n<filter>\n  <native xmlns=\"http://cisco.com/ns/yang/Cisco-IOS-XE-native\">\n    <interface>\n      <GigabitEthernet>\n        <name>1</name>\n      </GigabitEthernet>\n    </interface>\n  </native>\n</filter>\n\"\"\"\nresult = m.get_config(\"running\", interface_filter)\nprint(result)",
		"exhibitLabel": "NETCONF interface filter",
		"options": [
			"It prints the XML running-configuration data for GigabitEthernet1 on the device at 192.168.1.10.",
			"It configures the IP address 192.168.1.10 on GigabitEthernet1 and prints the new XML configuration.",
			"It opens interface configuration mode and prompts for further XML commands.",
			"It prints the XML output of `show running` on the device with IP address 192.168.1.0."
		],
		"answer": 0,
		"explanation": "The filter selects the GigabitEthernet1 subtree from the running configuration and prints the result."
	},
	{
		"sourceQuestionNumber": 49,
		"id": "ccnp-encor-part8-q49",
		"type": "multi",
		"prompt": "What are two capabilities of policy-based routing? (Choose two)",
		"options": [
			"Classifies traffic based on static tag mappings.",
			"Routes matched traffic using link-state routing.",
			"Routes matched traffic using distance vectors.",
			"Routes matched traffic to specific engineered paths.",
			"Classifies traffic based on the IP address, port, and protocol."
		],
		"answer": [3, 4],
		"explanation": "PBR can classify traffic using ACL and route-map criteria, then steer matching traffic to a selected next hop or interface."
	},
	{
		"sourceQuestionNumber": 50,
		"id": "ccnp-encor-part8-q50",
		"type": "single",
		"prompt": "Which result does the Python code achieve?",
		"exhibit": "psswd = (base64.b64decode(\"SzFwM001RzchCg==\").decode(\"utf-8\")).strip(\"/n\")\nd = datetime.date.today()\ndate = str(10000 * d.year + 100 * d.month + d.day)",
		"exhibitLabel": "Python date formatting code",
		"options": [
			"The code converts time to the yyyymmdd representation.",
			"The code encrypts a base64-decrypted password.",
			"The code converts time to the year/month/day format.",
			"The code converts time to the Linux Epoch format."
		],
		"answer": 0,
		"explanation": "The final expression combines the year, month, and day into a `yyyymmdd` integer string."
	}
];
