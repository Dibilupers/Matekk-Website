export const CCNP_ENCOR_PART7_QUESTIONS = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part7-q1",
		"type": "single",
		"prompt": "Which code snippet completes the script and converts the Python data structure into a JSON-formatted string and prints it to the console?",
		"options": [
		"json_string = json.loads(str(vlan_config)) print(jsons_string)",
		"print(json.loads(vlan_config))",
		"json_string = json.dump(vlan_config) print(json_string)",
		"print(json.dumps(vlan_config))"
		],
		"answer": 2,
		"explanation": "A VMDK file (Virtual Machine Disk) is a virtual disk file format used primarily by VMware. It acts as a  container for the contents of a virtual machine’s hard drive. Essentially, it’s a virtual representation of a  physical hard disk, storing everything from the guest OS, applications, files, and system settings."
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part7-q2",
		"type": "single",
		"prompt": "What is the primary purpose of Cisco NGWFs in network security design?",
		"options": [
		"to securing network access by controlling user authentication",
		"to provide high availability and redundancy for critical enterprise applications",
		"to provide advanced security features related to application awareness and control intelligence",
		"to scan and detect vulnerabilities within network devices"
		],
		"answer": 1,
		"explanation": "BFD provides a consistent failure detection method for network administrators, in addition to fast forwarding  path failure detection. … Prerequisites for Bidirectional Forwarding Detection + Cisco Express Forwarding and IP routing must be enabled on all participating routers. Reference: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irb-bi- fwd-det-0-1.html"
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part7-q3",
		"type": "single",
		"prompt": "What results from sending a PATCH REST API call that contains a malformed JSON body to a server?",
		"options": [
		"The server strips the malformed JSON body and executes the call without it.",
		"The server attempts to execute the call and crash.",
		"The server attempts to correct the malformed JSON body and execute the call.",
		"The server responds with a 4xx response code without executing the call."
		],
		"answer": 1,
		"explanation": "Importing a module (“ncclient” in this case) does not automatically import submodules/functions (“manager”  in this case) so the above script causes error. Answer B is not correct as we cannot directly import “manager” as it is a function in “ncclient”. Answer D is not correct as it is missing a dot “.” (it should be “import ncclient.manager). We tested both answer ‘from ncclient import *’ and answer ‘from ncclient import manager’ in Python and  both of them worked well. But answer C is the best choice as it imports “manager” directly without other  unused submodules."
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part7-q4",
		"type": "text",
		"prompt": "Drag and drop the command snippets from the bottom onto the boxes to configure an EEM applet to only allow important traffic on interface GigabitEthernet1/0 when rxload exceeds 70%.",
		"exhibitImage": "/images/encor-part7/redrawn/q4.svg",
		"answer": "D",
		"explanation": "Answer A is not correct as the response does not have an ‘id’ key (KeyError: ‘id’) inside because the request  was not successful. Answer B is not correct as the second query (requests for IP 10.0.0.200 at line 8) returned HTTP code of 404  (Not Found) so it is not an authentication problem (with code 401 – Unauthorized) Answer C is not correct as a HTTP code was returned successfully so the syntax was correct. Answer D is correct as the first query was successful (with returned code 200) which means the Cisco  Catalyst Center is managing the device 10.0.0.100. Note: + HTTP status code of 2xx means “Success”, which indicates that the client’s request was accepted  successfully. + The 404 (Not Found) error status code indicates that the REST API can’t map the client’s URI to a resource  but may be available in the future."
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part7-q5",
		"type": "single",
		"prompt": "Which technology is the Cisco SD-Access fabric control plane based on?",
		"options": [
		"LISP",
		"Cisco TrustSec",
		"VXLAN",
		"IS-IS"
		],
		"answer": 1,
		"explanation": "For the command “for u in stdout:”, Python will not loop through each character of stdout as a normal string  but it loops through each line of the output. The reason is “stdout” returned by  paramiko.SSHClient.exec_command() is a file-like object. Therefore Python will read it line by line, not  character by character. Next: if 'Router' not in u and 'Capability' not in u and 'Repeater' not in u:    if 'Device ID' not in u and 'displayed' not in u: -> Lines contain these words will be filtered out. Then u.split() splits the line into words like: ['Edge-2.cisco.lab', 'Gi0/2', '120', 'Gi0/2'] Finally, u2.append(u101) adds that list to the final result. To simulate stdout as a file-like object that supports line-by-line iteration (no need to SSH), we can use  Python’s built-in io.StringIO module: You can see the result of “print(u2)” at the bottom of the figure above. It contains the hostnames of the LLDP  neighbors and also the capabilities of each neighbor -> Answer B is correct and it is better than answer A."
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part7-q6",
		"type": "single",
		"prompt": "What does the script output if the device at 209.165.201.1 is configured with the loopback configuration as shown?",
		"options": [
		"Lo1: 192.0.2.1/255.255.255.0; Lo2: 2001:db8:2::1/64; Lo3: 198.51.100.3/255.255.255.255",
		"Lo1: 192.0.2.1/255.255.255.0; Lo1: 192.0.2.2/255.255.255.0; Lo2: None/None; Lo3: 198.51.100.3/255.255.255.255",
		"Lo1: 192.0.2.1/255.255.255.0; Lo2: None/None; Lo3: 198.51.100.3/255.255.255.255",
		"Lo1: 192.0.2.1/255.255.255.0; Lo3: 198.51.100.3/255.255.255.255"
		],
		"answer": 2,
		"explanation": "The script reads Loopback interface entries and omits IPv6 and secondary IPv4 values that the loopback dictionary does not expose."
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part7-q7",
		"type": "single",
		"prompt": "R2 is configured as an NTP master sourcing NTP packets from its locally connected interface of 10.1.1.1. Which additional configuration is needed to complete the configuration?",
		"options": [
		"NTP server 10.1.1.1 key NTP-p455w0rd",
		"NTP trusted-key NTP-p455w0rd",
		"NTP trusted-key 1",
		"NTP server 10.1.1.1 key 1"
		],
		"answer": 2,
		"explanation": "As described in [RFC7950], a module is the basic unit of definition in YANG. A YANG module defines a single  YANG data model and is typically stored in a file (one module per file). Reference: https://1.ieee802.org/yangsters/yangsters-guidelines/yangsters-repository-guidelines/"
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part7-q8",
		"type": "multi",
		"prompt": "What are two considerations when using SSO as a network redundancy feature? (Choose two)",
		"options": [
		"both supervisors must be configured separately",
		"must be combined with NSF to support uninterrupted Layer 2 operations",
		"must be combined with NSF to support uninterrupted Layer 3 operations",
		"the multicast state is preserved during switchover",
		"requires synchronization between supervisors in order to guarantee continuous connectivity"
		],
		"answer": [0],
		"explanation": "To improve Layer 2 stability in an enterprise campus network design, it is important to minimize the Layer 2  fault domain. Extending only the VLANs that are absolutely required helps: + Limit the scope of broadcast and STP domains + Reduce the risk of Layer 2 loops and convergence delays + Simplify troubleshooting and fault isolation + Enhance security and containment of misconfigurations"
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part7-q9",
		"type": "text",
		"prompt": "Drag and drop the characteristics from the left onto the configuration models on the right.",
		"exhibitImage": "/images/encor-part7/redrawn/q9.svg",
		"answer": "From top to bottom:",
		"explanation": "+ event manager applet Enable_Loopback0: Defines the applet and gives it a name. + event syslog pattern …: Specifies the syslog message to match. This acts as the event trigger. + action {x.x} cli command …: Steps the applet will take when the event is triggered."
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part7-q10",
		"type": "single",
		"prompt": "What is a concern when implementing virtual switching in a hypervisor?",
		"options": [
		"packet forwarding across multiple virtual collision domains",
		"incorrect duplex, speed, and negotiation configuration for virtual interfaces",
		"virtual CPU data bus bandwidth limitations",
		"broadcast domain isolation meeting corporate security policies"
		],
		"answer": 2,
		"explanation": "NSF (Non-Stop Forwarding) works with SSO (Stateful Switchover) to continue forwarding packets during a  route processor failure. While SSO maintains stateful information for the control plane, NSF ensures the data  plane keeps forwarding using the last known forwarding information until the routing protocol sessions are  fully recovered."
	},
	{
		"sourceQuestionNumber": 11,
		"id": "ccnp-encor-part7-q11",
		"type": "single",
		"prompt": "What is a characteristic of a virtual machine?",
		"options": [
		"It is more resource efficient than a container.",
		"It is more lightweight than a container.",
		"It shares the host OS kernel, binaries, and libraries.",
		"It provides an environment completely isolated from the host OS."
		],
		"answer": 1,
		"explanation": "A zero-trust approach relies on verifying every access attempt, regardless of the user’s location or device.  The control plane facilitates this by acting as a central point for authentication and authorization. In other  words, the control plane ensures that all elements of the network fabric, including devices, users, and  applications, are authenticated and authorized before gaining access to the network. This prevents  unauthorized access and enhances overall security."
	},
	{
		"sourceQuestionNumber": 12,
		"id": "ccnp-encor-part7-q12",
		"type": "single",
		"prompt": "What does this code achieve?",
		"options": [
		"It generates a count of the LLDP neighbors.",
		"It generates a list of routers with the Repeater capability.",
		"It generates a list of the LLDP neighbors and their capabilities.",
		"It generates a list containing only the hostname of the LLDP neighbor."
		],
		"answer": 1,
		"explanation": "The role of a Map Server is to receive and store EID-to-RLOC mappings from ETRs: For more information about LISP, please read our LISP tutorial. Answer A is not correct as Map resolvers respond to EID-to-RLOC queries, not the map server. Answer B is not correct as ITRs send requests; the map resolver handles them. Answer C is not correct as LISP map server does not transmit mappings, it stores them."
	},
	{
		"sourceQuestionNumber": 13,
		"id": "ccnp-encor-part7-q13",
		"type": "single",
		"prompt": "What does a Layer 2 VXLAN network identifier identify?",
		"options": [
		"broadcast domain",
		"network tunnel interface",
		"IP subnet",
		"virtual tunnel endpoint"
		],
		"answer": 3,
		"explanation": "A data modeling language, such as YANG (Yet Another Next Generation) in networking, is used to: + Define the structure, hierarchy, and types of data being exchanged between systems + Specify how configuration and operational data is represented + Enable machine-readable and human-understandable models for APIs like NETCONF or RESTCONF"
	},
	{
		"sourceQuestionNumber": 14,
		"id": "ccnp-encor-part7-q14",
		"type": "single",
		"prompt": "In a fabric-enabled wireless network, which device is responsible for maintaining the endpoint ID database?",
		"options": [
		"fabric wireless controller",
		"control plane node",
		"fabric edge node",
		"fabric border node"
		],
		"answer": 1,
		"explanation": "The absolute-timeout command terminates the connection after the specified time period has elapsed,  regardless of whether the connection is being used at the time of termination. Syntax: absolute-timeout  minutes Therefore we must use absolute-timeout 120 to terminate all EXEC sessions after 120 minutes."
	},
	{
		"sourceQuestionNumber": 15,
		"id": "ccnp-encor-part7-q15",
		"type": "single",
		"prompt": "Which characteristic applies to the Cisco SD-Access solution?",
		"options": [
		"The data plane is based on VXLAN.",
		"Dynamic routing is used to discover and provision border and edge switches.",
		"The control plane is based on VXLAN.",
		"GRE is used as the policy plane."
		],
		"answer": 3,
		"explanation": "Let’s check the result of each answer to understand all of them: for device in device_ip.values(): print(device) Result: 10.10.1.11 10.10.1.12 10.10.1.13 -> In this answer, only the values are printed out -> Answer A is not correct. for device in device_ip: print(device) Result: site1-cedge01 site2-cedge01 site3-cedge01 -> In this answer, only the keys are printed out. The reason is when iterating over a dictionary directly  (without .keys(), .values(), or .items()), it defaults to iterating over the keys. -> Answer B is not correct. for device, value in device_ip.items(): print(device) Result: site1-cedge01 site2-cedge01 site3-cedge01 -> device_ip.items() returns key-value pairs from the dictionary as tuples. The for loop unpacks each tuple  into two variables: device (the key) and value (the IP address). Then print(device) prints only the key part of  each pair -> Answer C is not correct. for device in device_ip.items(): print(device) Result: ('site1-cedge01', '10.10.1.11') ('site2-cedge01', '10.10.1.12') ('site3-cedge01', '10.10.1.13') -> device_ip.items() returns a view of the dictionary’s key-value pairs, as tuples -> Answer D is the correct  answer. We also tested all of them and here is the result of the correct answer:"
	},
	{
		"sourceQuestionNumber": 16,
		"id": "ccnp-encor-part7-q16",
		"type": "single",
		"prompt": "Assume the traffic rates per class remain identical to those displayed. What is the expected behavior of the QoS policy if a new flow of traffic egressed this interface at 64 kbps marked with a value of DSCP24?",
		"options": [
		"DSCP24 traffic above 48 kbps would be dropped",
		"All DSCP24 traffic would be transmitted without drops",
		"DSCP24 traffic would be assigned to the default queue and transmitted without drops or queuing.",
		"DSCP24 traffic above 48 kbps and exceeding a queue depth of 64 would be dropped."
		],
		"answer": 1,
		"explanation": "Topology uses Link Layer Discovery Protocol (LLDP) to determine the neighbor devices when network devices  are not configured with Cisco Discovery Protocol (CDP) in Catalyst Center. Reference: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and- management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/ b_cisco_dna_center_ug_2_3_7_chapter_0101.html"
	},
	{
		"sourceQuestionNumber": 17,
		"id": "ccnp-encor-part7-q17",
		"type": "single",
		"prompt": "What is a benefit of data modeling languages like YANG?",
		"options": [
		"They provide a standardized data structure, which results in configuration scalability and consistency.",
		"They make the CLI simpler and more efficient.",
		"They enable programmers to change or write their own application within the device operating system.",
		"They create more secure and efficient SNMP OIDs."
		],
		"answer": 0,
		"explanation": "The fabric control-plane node is based on a LISP map server/resolver and runs the Fabric Endpoint ID  Database to provide overlay reachability information. Reference: https://www.cisco.com/c/dam/en/us/td/docs/cloud-systems-management/network-automation- and-management/dna-center/deploy-guide/cisco-dna-center-sd-access-wl-dg.pdf"
	},
	{
		"sourceQuestionNumber": 18,
		"id": "ccnp-encor-part7-q18",
		"type": "single",
		"prompt": "What is the purpose of a data modeling language?",
		"options": [
		"to specify the rules for transcoding between text and binary data encodings",
		"to establish a framework to process data by using an object-oriented programming approach",
		"to describe the structure and meaning of exchanged data",
		"to standardize the procedures that are executed when parsing sent and received data"
		],
		"answer": 2,
		"explanation": "First Hop Redundancy Protocols (FHRPs) such as HSRP, VRRP, or GLBP are used to provide default gateway  redundancy for hosts on a LAN. If the active gateway/router fails, another one takes over – ensuring  continuous connectivity. This involves multiple devices. Stateful Switchover (SSO) is a high availability feature within a single device (usually a router or switch with  dual supervisor engines or route processors). It allows one processor to take over without dropping  connections if the other fails. This is failover within one device, not across multiple devices."
	},
	{
		"sourceQuestionNumber": 19,
		"id": "ccnp-encor-part7-q19",
		"type": "single",
		"prompt": "In a LISP topology, which component does the ITR send a resolution request to when it does not know the path to a specific EID?",
		"options": [
		"Proxy ingress tunnel router",
		"Proxy egress tunnel router",
		"Map resolver",
		"Routing locator"
		],
		"answer": 1,
		"explanation": "A virtual machine (VM) is a software emulation of a physical server with an operating system and it provides  an environment completely isolated from the host OS. A container is more lightweight and more resource efficient than a VM."
	},
	{
		"sourceQuestionNumber": 20,
		"id": "ccnp-encor-part7-q20",
		"type": "multi",
		"prompt": "What are two device roles in the Cisco SD-Access fabric? (Choose two)",
		"options": [
		"access switch",
		"vBond controller",
		"edge node",
		"border node",
		"core switch"
		],
		"answer": [3],
		"explanation": "From the exhibit, we see the virtual MAC address is 0000.0c07.ac0a -> this pair of routers are running  HSRPv1 with MAC address of 0000.0c07.acXX where XX is the HSRP group number. But both routers are in state “Active” which is unusual. Maybe this is the result of an authentication  mismatch as the “key-string” in R1 is “Cisco123!” (“C” in capital) while in R2 it is “cisco123!” (“c” in lower- case)."
	},
	{
		"sourceQuestionNumber": 21,
		"id": "ccnp-encor-part7-q21",
		"type": "single",
		"prompt": "In Cisco Catalyst Center (formerly DNA Center), what is the Intent API?",
		"options": [
		"northbound REST API",
		"southbound REST API",
		"westbound API integration",
		"eastbound API integration"
		],
		"answer": 0,
		"explanation": "In Cisco SD-Access the control plane is based on LISP (Locator/ID Separation Protocol), the data plane is  based on VXLAN (Virtual Extensible LAN), the policy plane is based on Cisco TrustSec, and the management  plane is enabled and powered by Cisco Catalyst Center. Reference: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html"
	},
	{
		"sourceQuestionNumber": 22,
		"id": "ccnp-encor-part7-q22",
		"type": "single",
		"prompt": "An engineer must configure IP SLA to measure the network performance and record statistics hop-by-hop. Which command or command set must be applied?",
		"options": [
		"ip sla responder udp-echo 10.1.1.1. 5000",
		"ip sla 1 icmp-echo 10.1.1.1",
		"ip sla 1 path-echo 10.1.1.1",
		"ip sla responder tcp-connect 10.1.1.1 5000"
		],
		"answer": 2,
		"explanation": "The hop-by-hop path-echo operation measures the network path through each hop."
	},
	{
		"sourceQuestionNumber": 23,
		"id": "ccnp-encor-part7-q23",
		"type": "single",
		"prompt": "Which security mechanism is offered on a next-generation firewall but not on a traditional firewall?",
		"options": [
		"NAT",
		"integrated IPS",
		"stateful firewall policies",
		"SSL VPN"
		],
		"answer": 0,
		"explanation": "The primary method for encrypting data in transit over REST APIs is to use Hypertext Transfer Protocol  Secure (HTTPS). This protocol leverages Transport Layer Security (TLS), which encrypts the communication  channel between the client and the server. This ensures that any data exchanged, including request bodies,  response bodies, and headers, is protected from eavesdropping and tampering during transmission. ==================== New Questions (added on 2nd-May-2026)  ===================="
	},
	{
		"sourceQuestionNumber": 24,
		"id": "ccnp-encor-part7-q24",
		"type": "single",
		"prompt": "When an endpoint moves in a LISP-enabled topology, which part of the distributed mapping database record stays the same?",
		"options": [
		"Map-Resolver",
		"RLOC",
		"EID",
		"map server"
		],
		"answer": 0,
		"explanation": "On Cisco Nexus switches, Python is integrated with the underlying Cisco NX-OS network interfaces. An  interactive Python interpreter is available just by typing python at the CLI prompt: n9k-sw-1# python Python 2.7.5 (default, Oct 8 2013, 23:59:43) [GCC 4.6.3] on linux2 Type \"help\", \"copyright\", \"credits\" or \"license\" for more information. >>> Reference: https://developer.cisco.com/docs/nx-os/interactive-programmability-with-python/ + The command cmd = 'show ip int brief | json' tells NX-OS to return the output in JSON format instead of  plain text. + The command json_reply = cli (cmd) executes the CLI command and stores the result as a JSON string. + The command json_object = json.loads (json_reply) converts the JSON string into a Python dictionary and  allows programmatic access (e.g., iterate interfaces, check status, extract IPs). This is an example of the JSON object returned by the “show ip int brief | json” command: {   \"TABLE_intf\": {     \"ROW_intf\": [       {         \"intf-name\": \"Lo0\",         \"vrf-name-out\": \"default\",         \"admin-state\": \"up\",         \"state\": \"up\",         \"prefix\": \"10.0.0.1\",         \"prefix-len\": \"32\"       },       {         \"intf-name\": \"Eth1/1\",         \"vrf-name-out\": \"default\",         \"admin-state\": \"up\",         \"state\": \"up\",         \"prefix\": \"unassigned\",         \"prefix-len\": \"0\"       }     ]   } } As “ROW_intf” key is an array, we need to access to its elements via number/index. “VLAN 100” is the first  interface so it can be accessed via index 0. Next we get the value of the “prefix” key -> Answer D is correct. Note: json.dumps() takes in a JSON object (dictionary type or other types) and returns a string."
	},
	{
		"sourceQuestionNumber": 25,
		"id": "ccnp-encor-part7-q25",
		"type": "single",
		"prompt": "Router Y is configured to form an OSPF neighborship with Router A and Router B. Router A and Router B must learn the network between Router C and Router Y as an OSPF intra-area route type. Which configuration must be applied to Router Y?",
		"options": [
		"router ospf 100 passive-interface default",
		"router ospf 100 network 10.223.2.2 0.0.0.255 area 1",
		"router ospf 100 network 0.0.0.0 0.0.0.0 area 0",
		"router ospf 100 passive-interface G0/1"
		],
		"exhibitImage": "/images/encor-part7/redrawn/q25.svg",
		"answer": 3,
		"explanation": "The Cisco SD-WAN control plane has been designed with network and device security in mind. The  foundation of the control plane is one of two security protocols derived from SSL (Secure Sockets Layer)—the  Datagram Transport Layer Security (DTLS) protocol and the Transport Layer Security (TLS) protocol. Reference: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/vedge/security- book/security-overview.html"
	},
	{
		"sourceQuestionNumber": 26,
		"id": "ccnp-encor-part7-q26",
		"type": "single",
		"prompt": "Why does Bidirectional PIM require a rendezvous point?",
		"options": [
		"It only works with Dense mode.",
		"It relies exclusively on source trees to distribute multicast traffic.",
		"It relies exclusively on shared trees to distribute multicast traffic.",
		"It only works with Phantom mode."
		],
		"answer": 0,
		"explanation": "The “policy-map set-dscp-63” will match traffic with DSCP 1 (from class dscp-1) and then re-marked with  DSCP 63. Other DSCPs remain unchanged."
	},
	{
		"sourceQuestionNumber": 27,
		"id": "ccnp-encor-part7-q27",
		"type": "text",
		"prompt": "Drag and drop the command snippets from the right onto the boxes to create an EEM applet that will enable interface Loopback0 when the logging message “Interface Loopback0, changed state to administratively down” is received. Not all commands are used and some commands are used more than once.",
		"exhibitImage": "/images/encor-part7/redrawn/q27.svg",
		"answer": "D",
		"explanation": "Note: We cannot assign a number smaller than 100 to an extended access-list so the command “ip access- list extended 10” is not correct."
	},
	{
		"sourceQuestionNumber": 28,
		"id": "ccnp-encor-part7-q28",
		"type": "single",
		"prompt": "The existing configuration must be updated to terminate all EXEC sessions after 120 minutes regardless of activity. Which command set should be applied?",
		"options": [
		"line vty 0 15 session-timeout 120",
		"line vty 0 15 absolute-timeout 120",
		"line vty 0 15 session-limit 120",
		"line vty 0 15 exec-timeout 120"
		],
		"answer": 3,
		"explanation": ""
	},
	{
		"sourceQuestionNumber": 29,
		"id": "ccnp-encor-part7-q29",
		"type": "text",
		"prompt": "Drag and drop the command snippets from the bottom onto the boxes to configure an EEM applet to enable a previously shutdown interface and send an alert to alert@cisco.com.",
		"exhibitImage": "/images/encor-part7/redrawn/q29.svg",
		"answer": "B D",
		"explanation": "Server virtualization and the use of virtual machines is profoundly changing data center dynamics. Most  organizations are struggling with the cost and complexity of hosting multiple physical servers in their data  centers. The expansion of the data center, a result of both scale-out server architectures and traditional “one  application, one server” sprawl, has created problems in housing, powering, and cooling large numbers of  underutilized servers. In addition, IT organizations continue to deal with the traditional cost and operational  challenges of matching server resources to organizational needs that seem fickle and ever changing. Virtual machines can significantly mitigate many of these challenges by enabling multiple application and  operating system environments to be hosted on a single physical server while maintaining complete isolation  between the guest operating systems and their respective applications. Hence, server virtualization facilitates  server consolidation by enabling organizations to exchange a number of underutilized servers for a single  highly utilized server running multiple virtual machines. By consolidating multiple physical servers, organizations can gain several benefits: + Underutilized servers can be retired or redeployed. + Rack space can be reclaimed. + Power and cooling loads can be reduced. + New virtual servers can be rapidly deployed. + CapEx (higher utilization means fewer servers need to be purchased) and OpEx (few servers means a  simpler environment and lower maintenance costs) can be reduced. Reference: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/ net_implementation_white_paper0900aecd806a9c05.html"
	},
	{
		"sourceQuestionNumber": 30,
		"id": "ccnp-encor-part7-q30",
		"type": "text",
		"prompt": "An engineer must implement HSRP between two WAN routers. In the event R1 fails and then regains operational status, it must allow 100 seconds for the routing protocol to converge before preemption takes effect. Which configuration is required?",
		"exhibitImage": "/images/encor-part7/redrawn/q30.svg",
		"answer": "Option C",
		"explanation": "There are two types of hypervisors: type 1 and type 2 hypervisor. In type 1 hypervisor (or native hypervisor), the hypervisor is installed directly on the physical server. Then  instances of an operating system (OS) are installed on the hypervisor. Type 1 hypervisor has direct access to  the hardware resources. Therefore they are more efficient than hosted architectures. Some examples of type  1 hypervisor are VMware vSphere/ESXi, Oracle VM Server, KVM and Microsoft Hyper-V. In contrast to type 1 hypervisor, a type 2 hypervisor (or hosted hypervisor) runs on top of an operating  system and not the physical hardware directly. A big advantage of Type 2 hypervisors is that management  console software is not required. Examples of type 2 hypervisor are VMware Workstation (which can run on  Windows, Mac and Linux) or Microsoft Virtual PC (only runs on Windows)."
	},
	{
		"sourceQuestionNumber": 31,
		"id": "ccnp-encor-part7-q31",
		"type": "single",
		"prompt": "What is the function of a LISP PITR?",
		"options": [
		"It is responsible for publishing the site EID-to-RLOC mappings.",
		"It encapsulates IP packets from non-LISP sites with a LISP header.",
		"It accepts registration requests and aggregates successfully registered EID prefixes to client ITRs.",
		"It forwards encapsulated messages to the MS to the authoritative ITR for the EID."
		],
		"answer": 3,
		"explanation": "JSON syntax structure: + uses curly braces {} to hold objects and square brackets [] to hold arrays + JSON data is written as key/value pairs + A key/value pair consists of a key (must be a string in double quotation marks \"\"), followed by a colon :,  followed by a value. For example: “name”:”John” + Each key must be unique + Values must be of type string, number, object, array, boolean or null + Multiple key/value within an object are separated by commas , JSON can use arrays. Arrays are used to store multiple values in a single variable. For example: { \"name\":\"John\", \"age\":30, \"cars\":[ \"Ford\", \"BMW\", \"Fiat\"] } In the above example, “cars” is an array which contains three values “Ford”, “BMW” and “Fiat”."
	},
	{
		"sourceQuestionNumber": 32,
		"id": "ccnp-encor-part7-q32",
		"type": "single",
		"prompt": "What is the base unit of definition in YANG?",
		"options": [
		"include statement",
		"node",
		"stanza",
		"module"
		],
		"answer": 0,
		"explanation": "SSO HSRP alters the behavior of HSRP when a device with redundant Route Processors (RPs) is configured  for stateful switchover (SSO) redundancy mode. When an RP is active and the other RP is standby, SSO  enables the standby RP to take over if the active RP fails. The SSO HSRP feature enables the Cisco IOS HSRP subsystem software to detect that a standby RP is  installed and the system is configured in SSO redundancy mode. Further, if the active RP fails, no change  occurs to the HSRP group itself and traffic continues to be forwarded through the current active gateway  device. Reference: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipapp_fhrp/configuration/15-s/fhp-15-s- book/fhp-hsrp-sso.html"
	},
	{
		"sourceQuestionNumber": 33,
		"id": "ccnp-encor-part7-q33",
		"type": "single",
		"prompt": "An engineer is installing a new pair of routers in a redundant configuration. Which protocol ensures that traffic is not disrupted in the event of a hardware failure?",
		"options": [
		"HSRPv2",
		"VRRP",
		"HSRPv1",
		"GLBP"
		],
		"answer": 0,
		"explanation": "In Cisco SD-Access the control plane is based on LISP (Locator/ID Separation Protocol), the data plane is  based on VXLAN (Virtual Extensible LAN) Reference: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html"
	},
	{
		"sourceQuestionNumber": 34,
		"id": "ccnp-encor-part7-q34",
		"type": "single",
		"prompt": "VRRP is running between R1 and R2. R1 is tracking the WAN link to the ISP and should decrement its priority by 10 when the link fails. R1 is configured with a priority of 100 and R2 is configured with a priority of 95. Which configuration enables R2 to become active if the wan link on R1 fails?",
		"options": [
		"R2 (config)# interface Gig0/0 R2 (config-if)# vrrp 1 timers learn",
		"R2 (config)# interface Gig0/0 R2 (config-if)# vrrp 1 preempt",
		"R2 (config)# interface Gig0/0 R2 (config-if)# no vrrp 1 preempt",
		"No additional configuration is required. R2 will preempt by default."
		],
		"exhibitImage": "/images/encor-part7/redrawn/q34.svg",
		"answer": 3,
		"explanation": "Ingress Tunnel Router (ITR) is the device (or function) that is responsible for finding EID-to-RLOC mappings  for all traffic destined for LISP-capable sites. After the encapsulation, the original packet become a LISP  packet."
	},
	{
		"sourceQuestionNumber": 35,
		"id": "ccnp-encor-part7-q35",
		"type": "single",
		"prompt": "An engineer receives an error when applying low latency queuing on a new switch. What is causing this policy to fail?",
		"options": [
		"Traffic marking should be completed on a different policy",
		"There is no bandwidth rate applied for the priority queue.",
		"Low latency queuing needs to be applied inbound",
		"There is no action after the set statement."
		],
		"answer": 2,
		"explanation": "A virtual machine (VM) is a software emulation of a physical server with an operating system. From an  application’s point of view, the VM provides the look and feel of a real physical server, including all its components, such as CPU, memory, and network interface  cards (NICs). The virtualization software that creates VMs and performs the hardware abstraction that allows multiple VMs  to run concurrently is known as a hypervisor. There are two types of hypervisors: type 1 and type 2 hypervisor. In type 1 hypervisor (or native hypervisor), the hypervisor is installed directly on the physical server. Then  instances of an operating system (OS) are installed on the hypervisor. Type 1 hypervisor has direct access to  the hardware resources. Therefore they are more efficient than hosted architectures. Some examples of type  1 hypervisor are VMware vSphere/ESXi, Oracle VM Server, KVM and Microsoft Hyper-V. In contrast to type 1 hypervisor, a type 2 hypervisor (or hosted hypervisor) runs on top of an operating  system and not the physical hardware directly. A big advantage of Type 2 hypervisors is that management  console software is not required. Examples of type 2 hypervisor are VMware Workstation (which can run on  Windows, Mac and Linux) or Microsoft Virtual PC (only runs on Windows)."
	},
	{
		"sourceQuestionNumber": 36,
		"id": "ccnp-encor-part7-q36",
		"type": "single",
		"prompt": "What role does Auto-RP serve in a PIM network?",
		"options": [
		"Performs the rendezvous point election",
		"Distributes IGMP traffic between sparse- and dense-mode PIM networks",
		"Automates the distribution of group-to-RP mappings",
		"Automates the configuration of leaf routers"
		],
		"answer": 3,
		"explanation": "Cisco TrustSec-enabled devices support the enforcement of policies on packets based on a pair of SGTs. SGTs  are propagated hop-by-hop, between neighboring peers. While not strictly mandatory (static/manual  assignment is possible), it is typically required in real deployments. -> Answer D is correct. Reference: https://www.cisco.com/c/en/us/td/docs/switches/lan/trustsec/configuration/guide/trustsec/ command_sum.html IEEE 802.1X is commonly used to assign SGTs dynamically -> Answer B is not correct. TrustSec is about segmentation and policy, not encryption -> Answer C is not correct. This answer is only  correct for MACsec. TrustSec replaces traditional ACLs with SGACLs (Security Group ACLs), but policies still exist -> Answer D is  not correct."
	},
	{
		"sourceQuestionNumber": 37,
		"id": "ccnp-encor-part7-q37",
		"type": "single",
		"prompt": "Running the script causes the output in the exhibit. What should be the first line of the script?",
		"options": [
		"import ncclient manager",
		"import manager",
		"from ncclient import manager",
		"from ncclient import *"
		],
		"exhibitImage": "/images/encor-part7/redrawn/q37.svg",
		"answer": 2,
		"explanation": "Chef and Ansible encourage a procedural style where you write code that specifies, step-by-step, how to  achieve some desired end state. Terraform, SaltStack, and Puppet all encourage a more declarative style  where you write code that specifies your desired end state, and the IAC tool itself is responsible for figuring  out how to achieve that state."
	},
	{
		"sourceQuestionNumber": 38,
		"id": "ccnp-encor-part7-q38",
		"type": "multi",
		"prompt": "Which two configuration snippets achieve this goal? (Choose two)",
		"options": [
		"PE-Router(config-flow-exporter)# transport TCP 9999",
		"PE-Router(config-flow-exporter)# source 192.168.4.100",
		"PE-Router(config-flow-exporter)# export-protocol netflow-v9",
		"PE-Router(config-flow-exporter)# source 192.168.4.4",
		"PE-Router(config-flow-exporter)# destination 192.168.4.100"
		],
		"answer": [2],
		"explanation": "The 404 (Not Found) error status code indicates that the REST API can’t map the client’s URI to a resource  but may be available in the future. Subsequent requests by the client are permissible. Reference: https://restfulapi.net/http-status-codes/"
	},
	{
		"sourceQuestionNumber": 39,
		"id": "ccnp-encor-part7-q39",
		"type": "single",
		"prompt": "Users cannot reach the web server at 192.168.100.1. What is the root cause for the failure?",
		"options": [
		"The server is attempting to load balance between links 10.100.100.1 and 10.100.200.1.",
		"The server is out of service.",
		"There is a loop in the path to the server.",
		"The gateway cannot translate the server domain name."
		],
		"answer": 0,
		"explanation": "Note: We cannot assign a number smaller than 100 to an extended access-list so the command “ip access- list extended 10” is not correct."
	},
	{
		"sourceQuestionNumber": 40,
		"id": "ccnp-encor-part7-q40",
		"type": "text",
		"prompt": "Drag and drop the YANG nodes from the left onto the corresponding definitions on the right.",
		"answer": "B",
		"explanation": "There are five basic device roles in the fabric overlay: + Control plane node: This node contains the settings, protocols, and mapping tables to provide the  endpoint-to-location (EID-to-RLOC) mapping system for the fabric overlay. + Fabric border node: This fabric device (for example, core layer device) connects external Layer 3 networks  to the SDA fabric. + Fabric edge node: This fabric device (for example, access or distribution layer device) connects wired  endpoints to the SDA fabric. + Fabric WLAN controller (WLC): This fabric device connects APs and wireless endpoints to the SDA fabric. + Intermediate nodes: These are intermediate routers or extended switches that do not provide any sort of  SD-Access fabric role other than underlay services. Reference: CCNP and CCIE Enterprise Core ENCOR 350-401 Official Cert Guide"
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part7-q41",
		"type": "single",
		"prompt": "What is the result of running the Python NETCONF script?",
		"options": [
		"It opens interface configuration mode on the router and prompts for further XML commands from the user.",
		"It configures the IP address 192.168.1.10 on the GigabitEthernet 1 interface and prints the new XML configuration.",
		"It prints the XML output of show running on the device with IP address 192.168.1.0.",
		"It prints the XML output of show running interface GigabitEthernet 1 on the device with IP address 192.168.1.10."
		],
		"answer": 2,
		"explanation": "Next-generation firewalls (NGFWs) are deep-packet inspection firewalls that move beyond port/protocol  inspection and blocking to add application-level inspection, intrusion prevention (IPS), and bringing  intelligence from outside the firewall. Reference: https://www.gartner.com/en/information-technology/glossary/next-generation-firewalls-ngfws"
	},
	{
		"sourceQuestionNumber": 42,
		"id": "ccnp-encor-part7-q42",
		"type": "single",
		"prompt": "What is a benefit of Cisco TrustSec in a multilayered LAN network design?",
		"options": [
		"Application flows between hosts on the LAN to remote destinations can be encrypted.",
		"Policy can be applied on a hop-by-hop basis.",
		"Policy or ACLs are not required.",
		"There is no requirement to run IEEE 802.1X when TrustSec is enabled on a switch port"
		],
		"answer": 2,
		"explanation": "Edge Node Provides First Hop Services for Endpoints + Responsible for Authenticating and Authorizing endpoints (e.g. 802.1X, MAB, static) in concert with ISE. + Register Endpoint IDs (IPv4, IPv6, MAC) with the Control Plane Nodes. + Provide an Anycast Gateway for the connected wired and wireless endpoints. + Performs VXLAN encapsulation and decapsulation of traffic to and from all connected wired endpoints. Reference: https://www.ciscolive.com/c/dam/r/ciscolive/global-event/docs/2025/pdf/BRKENS-2810.pdf"
	},
	{
		"sourceQuestionNumber": 43,
		"id": "ccnp-encor-part7-q43",
		"type": "single",
		"prompt": "What is the JSON syntax that is formed from the data?",
		"options": [
		"(“Make”:[ “Gocar”, “Model”: “Zoom”], Features”: [“Power Windows”, “Manual Drive”, “Auto AC”]}",
		"Make”:’Gocar, “Model’: “Zoom”, “Features”: [“Power Windows”, “Manual Drive”, “Auto AC”]}",
		"{“Make”: “Gocar”, “Model”: “Zoom”, “Features”: [“Power Windows”, “Manual Drive”, “Auto AC”]}",
		"{“Make”: Gocar, “Model”: Zoom, “Features”: Power Windows, Manual Drive, Auto AC}"
		],
		"answer": 3,
		"explanation": "In SD-WAN architecture, there are three main planes: + Data plane: responsible for forwarding user traffic (payload) between sites across the fabric. + Control plane: handles routing information exchange and path decisions. + Management plane: used for configuration, monitoring, and orchestration."
	},
	{
		"sourceQuestionNumber": 44,
		"id": "ccnp-encor-part7-q44",
		"type": "text",
		"prompt": "An engineer applies an ERSPAN configuration to CR1 and captures data. Which configuration did the engineer apply?",
		"exhibitImage": "/images/encor-part7/redrawn/q44.svg",
		"answer": "Option C",
		"explanation": "SD-Access Extended nodes – Switch operating in Layer2 mode connected to a Fabric Edge device Reference: https://www.ciscolive.com/c/dam/r/ciscolive/us/docs/2018/pdf/BRKCRS-2817.pdf"
	},
	{
		"sourceQuestionNumber": 45,
		"id": "ccnp-encor-part7-q45",
		"type": "single",
		"prompt": "Which feature is offered by the Cisco Secure Endpoint (formerly Advanced Malware Protection for Endpoints) solution?",
		"options": [
		"NetFlow",
		"TrustSec",
		"DNS Protection",
		"File Sandboxing"
		],
		"answer": 2,
		"explanation": "Because the SSO feature maintains stateful feature information, user session information is maintained  during a switchover, and line cards continue to forward network traffic with no loss of sessions (-> Answer A  is correct), providing improved network availability. SSO provides a faster switchover than RPR by fully  initializing and fully configuring the standby RP (-> Answer C is correct), and by synchronizing state  information, which can reduce the time required for routing protocols to converge. SSO establishes one of the RPs as the active processor while the other RP is designated as the standby  processor. SSO fully initializes the standby RP (-> again Answer C is correct), and then synchronizes critical  state information between the active and standby RP. Reference: https://content.cisco.com/chapter.sjs? uri=%2Fsearchable%2Fchapter%2Fwww.cisco.com%2Fcontent%2Fen%2Fus%2Ftd%2Fdocs%2Fswitches%2 Flan%2Fcatalyst6500%2Fios%2F15- 4SY%2Fconfig_guide%2Fsup2T%2F15_4_sy_swcg_2T%2Fstateful_switchover.html.xml#74473"
	},
	{
		"sourceQuestionNumber": 46,
		"id": "ccnp-encor-part7-q46",
		"type": "single",
		"prompt": "How does Cisco Catalyst SD-WAN facilitate multicloud IaaS access to cloud providers such as Microsoft Azure, AWS, and Google Cloud?",
		"options": [
		"by extension of the SD-WAN fabric into the cloud providers",
		"by creation of IPsec connectivity to cloud colocations",
		"by use of NBAR for automation of best path selection into the cloud providers",
		"by creation of BGP peerings to individual cloud providers"
		],
		"answer": 1,
		"explanation": "The “ntp authentication-key …” defines the authentication keys. The device does not synchronize to a time  source unless the source has one of these authentication keys and the key number is specified by the ntp  trusted-key number command -> Answer D is correct. Note: The ntp authenticate command is used to enable the NTP authentication feature (NTP authentication is  disabled by default)."
	},
	{
		"sourceQuestionNumber": 47,
		"id": "ccnp-encor-part7-q47",
		"type": "text",
		"prompt": "Drag and drop the snippets onto the blanks within the code to construct a script that brings up the failover Ethernet port if the primary port goes down and also shuts down the failover port when the primary returns to service. Not all options are used.",
		"exhibitImage": "/images/encor-part7/redrawn/q47.svg",
		"answer": "D",
		"explanation": "The tunneling technology used for the fabric data plane is based on Virtual Extensible LAN (VXLAN). VXLAN  encapsulation is UDP based, meaning that it can be forwarded by any IP-based network (legacy or third  party) and creates the overlay network for the SD-Access fabric. Although LISP is the control plane for the  SD-Access fabric, it does not use LISP data encapsulation for the data plane; instead, it uses VXLAN  encapsulation because it is capable of encapsulating the original Ethernet header to perform MAC-in-IP  encapsulation, while LISP does not. Using VXLAN allows the SD-Access fabric to support Layer 2 and Layer 3  virtual topologies (overlays) and the ability to operate over any IP-based network with built-in network  segmentation (VRF instance/VN) and built-in group-based policy. Reference: CCNP and CCIE Enterprise Core ENCOR 350-401 Official Cert Guide"
	},
	{
		"sourceQuestionNumber": 48,
		"id": "ccnp-encor-part7-q48",
		"type": "single",
		"prompt": "What is the default behavior of a router in PIM sparse mode?",
		"options": [
		"The router assumes RFC-5015 operation mode.",
		"The router automatically becomes an Auto-RP.",
		"The router assumes that other routers do not want to forward multicast packets.",
		"The router assumes that all other routers want to forward multicast packets."
		],
		"answer": 2,
		"explanation": "Data policy operates on the data plane in the Cisco SD-WAN overlay network and affects how data traffic is  sent among Cisco SD-WAN devices in the network. The Cisco SD-WAN architecture defines two types of data  policy, centralized data policy, which controls the flow of data traffic based on the IP header fields in the data  packets and based on network segmentation, and localized data policy, which controls the flow of data traffic  into and out of interfaces and interface queues on the devices. Reference: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and- management/dna-center/tech_notes/sda_fabric_troubleshooting/ b_cisco_sda_fabric_troubleshooting_guide.html"
	},
	{
		"sourceQuestionNumber": 49,
		"id": "ccnp-encor-part7-q49",
		"type": "multi",
		"prompt": "What are two benefits of virtualizing the server with the use of VMs in data center environment? (Choose two)",
		"options": [
		"reduced rack space, power, and cooling requirements",
		"smaller Layer 2 domain",
		"reduced IP and MAC address requirements",
		"speedy deployment",
		"increased security"
		],
		"answer": [1],
		"explanation": "The example below shows the usage of lock command: def demo(host, user, names):     with manager.connect(host=host, port=22, username=user) as m:         with m.locked(target=’running’):             for n in names:                 m.edit_config(target=’running’, config=template % n) the command “m.locked(target=’running’)” causes a lock to be acquired on the running datastore. Note: “Requests exclusive access” is simply another way of describing the purpose of acquiring a datastore  lock. It does not imply a different operation such as freeze()."
	},
	{
		"sourceQuestionNumber": 50,
		"id": "ccnp-encor-part7-q50",
		"type": "single",
		"prompt": "Which plane transports traffic between sites across the SD-WAN fabric?",
		"options": [
		"Data",
		"Management",
		"IPsec",
		"Control"
		],
		"answer": 3,
		"explanation": "Yet Another Next Generation (YANG) is a language which is only used to describe data models (structure). It  is not XML or JSON."
	},
	{
		"sourceQuestionNumber": 51,
		"id": "ccnp-encor-part7-q51",
		"type": "single",
		"prompt": "In a virtual environment, what is a VMDK file?",
		"options": [
		"A configuration file containing settings for a virtual machine such as a guest OS.",
		"A file containing information about snapshots of a virtual machine.",
		"A file containing a virtual machine disk drive.",
		"A zip file connecting a virtual machine configuration file and a virtual disk."
		],
		"answer": 0,
		"explanation": "Proxy ingress tunnel router (PITR): A PITR is an infrastructure LISP network entity that receives packets from  non-LISP sites and encapsulates the packets to LISP sites or natively forwards them to non-LISP sites. Reference: https://www.ciscopress.com/articles/article.asp?p=2992605 ==================== New Questions (added on 9th-May-2026)  ===================="
	},
	{
		"sourceQuestionNumber": 52,
		"id": "ccnp-encor-part7-q52",
		"type": "single",
		"prompt": "What is the data policy in a Cisco SD-WAN deployment?",
		"options": [
		"Set of statements that defines how data is forwarded based on IP packet information and specific VPNs",
		"list of ordered statements that define node configurations and authentication used within the SD-WAN overlay",
		"group of services tested to guarantee devices and links liveliness within the SD-WAN overlay",
		"detailed database mapping several kinds of addresses with their corresponding location"
		],
		"answer": 0,
		"explanation": "When using the C9800 WLC as an internal DHCP server make sure you use the management IP address here  of the C9800. (means in the “DHCP Server IP Address” field). Reference: https://wifininjas.net/2019/08/06/wn-blog-007-c9800-wlc-internal-dhcp-server-config/ Note: Although ENCOR v1.2 removed Wireless topic but this question still appears so please learn it to be on  the safe side!"
	},
	{
		"sourceQuestionNumber": 53,
		"id": "ccnp-encor-part7-q53",
		"type": "single",
		"prompt": "What can be determined from the NTP association information from R1?",
		"options": [
		"R1 is an NTP master and is using its internal clock as a time source.",
		"R1 is an NTP client and peers with an NTP master of 127.127.1.1",
		"R1 is an NTP client and peers with an NTP master set to Stratum 0.",
		"R1 is an NTP master set to Stratum 0."
		],
		"answer": 0,
		"explanation": "If the DF bit is set, routers cannot fragment packets. From the output below, we learn that the maximum  MTU of R2 is 1492 bytes while we sent ping with 1500 bytes. Therefore these ICMP packets were dropped. Note: Record option displays the address(es) of the hops (up to nine) the packet goes through."
	},
	{
		"sourceQuestionNumber": 54,
		"id": "ccnp-encor-part7-q54",
		"type": "single",
		"prompt": "Which architectural component enables a zero-trust security model?",
		"options": [
		"data plane",
		"management plane",
		"control plane",
		"plug-and-play"
		],
		"answer": 1,
		"explanation": "Transit control plane nodes provide the following functions: + Site aggregate prefix registration: Border nodes (with external border functionality) connected to the SD- Access transit use LISP map-register messages to inform the transit control plane nodes of the aggregate  prefixes associated with the fabric site. This creates an aggregate HTDB for all fabric sites connected to the  transit. Rather than a host route being associated with a routing locator (EID-to-RLOC binding), which is  what occurs in a site-local control plane node, the transit control plane node associates the aggregate prefix  with a border node’s RLOC. + Control plane signaling: Once aggregate prefixes are registered for each fabric site, control plane signaling  is used to direct traffic between the sites… Reference: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html"
	},
	{
		"sourceQuestionNumber": 55,
		"id": "ccnp-encor-part7-q55",
		"type": "multi",
		"prompt": "Which two components are part of the Cisco Catalyst SD-WAN solution? (Choose two)",
		"options": [
		"border node",
		"fabric edge node",
		"cEdge",
		"vBond",
		"Cisco Prime"
		],
		"answer": [0, 0],
		"explanation": "Cisco IOS Nonstop Forwarding(NSF) always runs with stateful switchover (SSO) and provides redundancy for  Layer 3 traffic. Reference: https://www.cisco.com/en/US/docs/switches/lan/catalyst3850/software/release/3se/ consolidated_guide/b_consolidated_3850_3se_cg_chapter_01101110.pdf"
	},
	{
		"sourceQuestionNumber": 56,
		"id": "ccnp-encor-part7-q56",
		"type": "single",
		"prompt": "A network engineer issues the debug command while troubleshooting a network issue. What does the output confirm?",
		"options": [
		"ACL100 is tracking ICMP traffic from 1.1.1.1 destined for 10.1.1.1.",
		"ACL100 is tracking all traffic from 10.1.1.1 destined for 1.1.1.1.",
		"ACL 100 is tracking ICMP traffic from 10.1.1.1 destined for 1.1.1.1.",
		"ACL100 is tracking ICMP traffic from Serial1/0 destined for Serial3/0."
		],
		"answer": 0,
		"explanation": "Bidirectional PIM is related to Sparse Mode concepts, not Dense Mode or Phantom mode -> Answer B and  answer D are not correct. In Bidirectional PIM only Shared Trees (*, G) are used, no Source Tree (S, G) entry is needed -> Answer C is  not correct. BIDIR-PIM builds bidirectional RPT. This RPT connects multicast sources and multicast receivers. Each router  along the Bidirectional RPT needs to maintain only one Shared Tree (*, G). Here, multicast groups are carried  across the network on Bidirectional Shared Trees- > Answer A is correct. Note: Bidirectional PIM is basically an enhancement to Protocol Independent Multicast. With this  enhancement an efficient communication is provided in PIM domain. Basically, traffic flow can be in both  directions in Bidirectional PIM. All sources are also receivers potentially."
	},
	{
		"sourceQuestionNumber": 57,
		"id": "ccnp-encor-part7-q57",
		"type": "single",
		"prompt": "Which command must be added to permit SSH access?",
		"options": [
		"username cisco privilege 15 common-criteria-policy Secure password Cisco@1!!",
		"username cisco privilege 15 password CiscO@123",
		"username cisco privilege 15 common-criteria-policy Secure password CiscO@123!",
		"username cisco privilege 15 password Cisco@123"
		],
		"answer": 2,
		"explanation": "Preemption is enabled by default with VRRP."
	},
	{
		"sourceQuestionNumber": 58,
		"id": "ccnp-encor-part7-q58",
		"type": "single",
		"prompt": "In a Cisco SD-Access solution, which component offers the Anycast Gateway service?",
		"options": [
		"fabric edge node",
		"fabric border node",
		"control plane node",
		"intermediate node"
		],
		"answer": 3,
		"explanation": "Egress Tunnel Router (ETR) is the device (or function) that connects a site to the LISP-capable part of a core  network (such as the Internet), publishes EID-to-RLOC mappings for the site, responds to Map-Request  messages, and decapsulates and delivers LISP-encapsulated user data to end systems at the site. During  operation, an ETR sends periodic Map-Register messages to all its configured map servers."
	},
	{
		"sourceQuestionNumber": 59,
		"id": "ccnp-encor-part7-q59",
		"type": "single",
		"prompt": "An engineer configures a 9800 WLC to act as a local DHCP server for all wireless clients but the clients cannot obtain an IP address from the server. Which action resolves the issue?",
		"options": [
		"Set the Management SVI as the DHCP server IP address.",
		"Set the reserved IP address as the DHCP server IP address.",
		"Set the broadcast IP address as the DHCP server IP address.",
		"Set the SVI for the client VLAN as the DHCP server IP address."
		],
		"exhibitImage": "/images/encor-part7/redrawn/q59.svg",
		"answer": 2,
		"explanation": "New traffic marked with DSCP 24 will enter the SIGNALING queue because of the line “Match: ip dscp cs3  (24)”. This class includes: + bandwidth 48 kbps: 48 kbps is the minimum bandwidth guarantee. Excess traffic can still use available  bandwidth if the interface is not congested. + queue limit 64 packets: If congestion occurs and the queue fills beyond 64 packets, packets are dropped  due to tail drop. Reference: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos- conavd-time-wred.html"
	},
	{
		"sourceQuestionNumber": 60,
		"id": "ccnp-encor-part7-q60",
		"type": "single",
		"prompt": "The key value pairs must be extracted by iterating through a list of tuples. Which statement completes the snippet and prints each key value pair as a tuple?",
		"options": [
		"for device, value in device_ip.items(): print(device)",
		"for device in device_ip.values(): print(device)",
		"for device in device_ip: print(device)",
		"for device in device_ip.items(): print(device)"
		],
		"exhibitImage": "/images/encor-part7/redrawn/q60.svg",
		"answer": 3,
		"explanation": "+ event manager applet Enable_OSPF_Debug: Defines the applet and gives it a name. + event syslog pattern …: Specifies the syslog message to match. This acts as the event trigger. + action {x.x} cli command …: Steps the applet will take when the event is triggered."
	},
	{
		"sourceQuestionNumber": 61,
		"id": "ccnp-encor-part7-q61",
		"type": "single",
		"prompt": "What is the role of a LISP map server?",
		"options": [
		"It responds to requests for EID-to-RLOC resolution",
		"It transmits information from ETRs that map EIDs to RLOCs",
		"It transmits requests for EID-to-RLOC resolution",
		"It receives information from ETRs that map EIDs to RLOCs"
		],
		"answer": 3,
		"explanation": "If R1 was set as an NTP master (without specifying a stratum level), it will operate at Stratum 1 which is the  highest stratum level. Note: Stratum 1-15 are valid levels and used on Cisco routers. 1 is the most reliable, and 15 is the worst NTP  source."
	},
	{
		"sourceQuestionNumber": 62,
		"id": "ccnp-encor-part7-q62",
		"type": "text",
		"prompt": "An engineer must enable IPsec encryption between subnet 172.16.10/24 and 172.16.2.0/24 via an ISP. Which command set is needed on R1 to finalize this configuration?",
		"exhibitImage": "/images/encor-part7/redrawn/q62.svg",
		"answer": "Option D",
		"explanation": "Zero Trust architecture uses Cisco Secure Network Analysis to perform continuous monitoring and analysis  which leads to the “Continuously Trust concept”in the Zero Trust architecture by analyzing the netflow data  exported and forwared by network devices to detect any malicious activity such as data hoarding, data  exfiltration or any connection to CnC server from a compromised host. Reference: https://community.cisco.com/t5/security-blogs/cisco-zero-trust-and-the-role-of-cisco-secure- network-analytics/ba-p/5016398 Note: Zero trust is a security model used to secure an organization based on the idea that no person or  device should be trusted by default. Zero Trust security is a cybersecurity model that requires continuous  verification of every user, device, and application before granting access-regardless of network location. It  follows the principle: “never trust, always verify”."
	},
	{
		"sourceQuestionNumber": 63,
		"id": "ccnp-encor-part7-q63",
		"type": "multi",
		"prompt": "A network engineer is configuring QoS on router R1 to prioritize voice and video traffic with different DSCP values. What are two results of the configuration? (Choose two)",
		"options": [
		"Scheduling will be applied on egress when the bandwidth reaches 50 percent.",
		"The DSCP1 marking will be changed to DSCP63 for packets entering interface Fa7/0/2.",
		"The DSCP marking remains unchanged for packets entering interface Fa7/0/2.",
		"Classification is done on DSCP63-marked traffic when the bandwidth reaches 50 percent.",
		"Queuing will be applied on egress when the bandwidth reaches 50 percent."
		],
		"answer": [0],
		"explanation": "Media Access Control Security (MACsec) is an IEEE standard (802.1AE) that provides Layer 2 encryption,  integrity protection, and authentication for Ethernet links. It secures traffic between directly connected  devices such as switches, routers, servers, or endpoints over Ethernet networks. Conceptually, MACsec turns each Ethernet link into a private, secure tunnel. Instead of assuming the local  network is trusted, it assumes the wire itself could be hostile and protects traffic the moment it leaves a  device. This makes MACsec especially valuable for securing data center links, campus networks, and any  environment where physical or internal network access cannot be fully trusted."
	},
	{
		"sourceQuestionNumber": 64,
		"id": "ccnp-encor-part7-q64",
		"type": "single",
		"prompt": "In a Cisco SD-Access solution, what is the role of a fabric edge node?",
		"options": [
		"to connect the fusion router to the SD-Access fabric",
		"to connect external Layer 3 networks to the SD-Access fabric",
		"to advertise fabric IP address space to external networks",
		"to connect wired endpoints to the SD-Access fabric"
		],
		"answer": 0,
		"explanation": "+ Orchestration plane (SD-WAN Validator, formerly vBond) assists in securely onboarding the SD-WAN WAN  Edge routers into the SD-WAN overlay. The SD-WAN Validator, or orchestrator, authenticates and authorizes  the SD-WAN components onto the network. The SD-WAN Validator takes an added responsibility to distribute  the list of SD-WAN Controller and SD-WAN Manager information to the WAN Edge routers. SD-WAN Validator  is the only device in SD-WAN that requires a public IP address as it is the first point of contact and  authentication for all SD-WAN components to join the SD-WAN fabric. All other components need to know the  SD-WAN Validator IP or DNS information."
	},
	{
		"sourceQuestionNumber": 65,
		"id": "ccnp-encor-part7-q65",
		"type": "single",
		"prompt": "On which protocol or technology is the fabric data plane based in Cisco SD-Access fabric?",
		"options": [
		"Cisco TrustSec",
		"VXLAN",
		"LISP",
		"IS-IS"
		],
		"answer": 0,
		"explanation": "In PIM Sparse Mode (PIM-SM), multicast traffic is forwarded only when receivers explicitly request it using  join messages toward the Rendezvous Point (RP)."
	},
	{
		"sourceQuestionNumber": 66,
		"id": "ccnp-encor-part7-q66",
		"type": "single",
		"prompt": "A network administrator is preparing a Python script to configure a Cisco IOS XE device. Which operation of the ncclient manager requests exclusive access to the running datastore during the operation?",
		"options": [
		"m.lock(config=’running’)",
		"m.freeze(target=’running’)",
		"m.freeze(config=’running’)",
		"m.lock(target=’running’)"
		],
		"answer": 1,
		"explanation": "There are five basic device roles in the fabric overlay: + Control plane node: This node contains the settings, protocols, and mapping tables to provide the  endpoint-to-location (EID-to-RLOC) mapping system for the fabric overlay. + Fabric border node: This fabric device (for example, core layer device) connects external Layer 3 networks  to the SDA fabric. + Fabric edge node: This fabric device (for example, access or distribution layer device) connects wired  endpoints to the SDA fabric. + Fabric WLAN controller (WLC): This fabric device connects APs and wireless endpoints to the SDA fabric. + Intermediate nodes: These are intermediate routers or extended switches that do not provide any sort of  SD-Access fabric role other than underlay services. Reference: CCNP and CCIE Enterprise Core ENCOR 350-401 Official Cert Guide"
	},
	{
		"sourceQuestionNumber": 67,
		"id": "ccnp-encor-part7-q67",
		"type": "single",
		"prompt": "Which outbound access list, applied to the WAN interface of a router, permits all traffic except for HTTP traffic sourced from the workstation with IP address 10.10.10.1?",
		"options": [
		"ip access-list extended 200 deny tcp host 10.10.10.1 eq 80 any permit ip any any",
		"ip access-list extended 100 deny tcp host 10.10.10.1 any eq 80 permit ip any any",
		"ip access-list extended 10 deny tcp host 10.10.10.1 any eq 80 permit ip any any",
		"ip access-list extended NO_HTTP deny tcp host 10.10.10.1 any eq 80"
		],
		"answer": 0,
		"explanation": "Four components are needed when implementing SD-Access: 1. Cisco Catalyst Center (formerly DNA Center) Cisco DNA Center (also called Cisco Digital Network Architecture) is a powerful SDN controller and network  management dashboard that allows you to control your network, optimize your network, and secure your  remote workforce. It is an appliance that provides a centralized graphical interface to design your network,  add and configure devices, monitor your network and devices, and troubleshoot your network. 2. Cisco Identity Service Engine (ISE) Cisco ISE creates and enforces security and access policies for endpoint devices connected to the  organization’s router. ISE helps Cisco DNA Center to learn about connected devices and authenticate users. 3. Cisco Network Data Platform (NDP) NDP is an analytical engine that collects information about networks via NETFLOW, HTTPS, and logging. It  also supports artificial intelligence and machine learning to identify and troubleshoot problems. 4. Network Infrastructure It is commonly known as Fabric in Intent-Based Networking principles. It composes the network devices we  commonly see on an enterprise network like routers, switches, firewalls, access points, and wireless LAN  controllers. Reference: https://study-ccna.com/cisco-sda-sd-access/"
	},
	{
		"sourceQuestionNumber": 68,
		"id": "ccnp-encor-part7-q68",
		"type": "single",
		"prompt": "What is the result of sending a GET REST API call that does not contain the necessary authentication data to a server?",
		"options": [
		"The server responds with a 4xx response code without executing the call.",
		"The server executes the call with guest privileges.",
		"The server authenticates the client using its IP address and executes the call accordingly.",
		"The server keeps the session open and waits for the client to supply the authentication data, then executes the call accordingly."
		],
		"answer": 3,
		"explanation": "A next-generation firewall (NGFW) is a network security device that provides capabilities beyond a  traditional, stateful firewall. While a traditional firewall typically provides stateful inspection of incoming and  outgoing network traffic, a next-generation firewall includes additional features like application awareness  and control, integrated intrusion prevention, and cloud-delivered threat intelligence. Reference: https://www.cisco.com/site/us/en/learn/topics/security/what-is-a-next-generation-firewall.html"
	},
	{
		"sourceQuestionNumber": 69,
		"id": "ccnp-encor-part7-q69",
		"type": "single",
		"prompt": "What is a common capability of a zero-trust network?",
		"options": [
		"Honeypot",
		"insecure managed devices",
		"Macrosegmentation",
		"flow analytic"
		],
		"answer": 3,
		"explanation": "As JSON format is expected in all POST and PATCH requests, you will get this error response when your JSON  body is malformed. For example, this is a malformed JSON (a comma is missing): {    \"code\": \"myproduct\"    \"family\": \"myfamily\" } Sending malformed data results in a 400 Bad Request response. For example: HTTP/1.1 400 Bad Request     {         \"code\": 400,         \"message\": \"Invalid json message received\"     } Reference: https://api.akeneo.com/documentation/responses.html ==================== New Questions (added on 3rd-Jul-2026)  ===================="
	},
	{
		"sourceQuestionNumber": 70,
		"id": "ccnp-encor-part7-q70",
		"type": "single",
		"prompt": "Which feature works with SSO to continue forwarding packets after a route processor failure until the control plane recovers?",
		"options": [
		"NSF",
		"RSVP",
		"HSRP",
		"ECMP"
		],
		"answer": 2,
		"explanation": "A next-generation firewall (NGFW) provides advanced security features beyond traditional packet filtering.  One of its primary functions is application awareness and control, allowing it to identify, inspect, and block  malicious or risky applications regardless of the port or protocol they use."
	},
	{
		"sourceQuestionNumber": 71,
		"id": "ccnp-encor-part7-q71",
		"type": "multi",
		"prompt": "Which two conditions occur when the primary route processor fails on a switch that is using dual route processors with stateful switchover? (Choose two)",
		"options": [
		"User sessions are immediately recreated on the new active route processor.",
		"Data forwarding can continue along known paths until routing protocol information is restored.",
		"The standby route processor initialization is started when the primary router processor fails.",
		"Data forwarding is stopped until the routing protocols reconverge after the switchover.",
		"The standby route processor is fully initialized and state information is maintained."
		],
		"answer": [1, 4],
		"explanation": "The main entry of above EEM is: “event tag 1 interface name FastEthernet1/0 parameter rxload entry-op gt entry-val 127 entry-type value  poll-interval 30” so let’s analyze it: + event tag 1: assigns the identification label 1 to this specific rule. We can use this tag later to combine  multiple network conditions before triggering an action. + interface name FastEthernet1/0: targets interface FastEthernet1/0 for monitoring. + parameter rxload: focuses specifically on the receive load (incoming traffic). Cisco measures load on a  scale from 1 to 255, where 255 represents 100% bandwidth saturation. + entry-op gt: sets the mathematical trigger operator to Greater Than (gt). + entry-val 127: sets the numeric trigger threshold to 127. Because 127 is roughly half of 255, this  translates to a 50% traffic load. + entry-type value: tells the router that the number 127 is a raw, absolute interface load metric integer, not  a percentage calculation. + poll-interval 30: check the interface stats every 30 seconds. Note: We can see that in fact above command will apply the ACL when rxload exceeds 50% (entry-val 127),  not 70%. It is a mistake of this question."
	},
	{
		"sourceQuestionNumber": 72,
		"id": "ccnp-encor-part7-q72",
		"type": "single",
		"prompt": "If R1 was configured as an NTP master, at which stratum level would it be set?",
		"options": [
		"Stratum 0",
		"Stratum 2",
		"Stratum 3",
		"Stratum 1"
		],
		"answer": 0,
		"explanation": "And when R1 asks information to reach R2, R3 works as a Map-resolver (MR) to receive and process the EID- to-RLOC mapping lookup queries and provides the mappings to requester. You can read our full LISP tutorial at https://www.digitaltut.com/lisp-tutorial"
	},
	{
		"sourceQuestionNumber": 73,
		"id": "ccnp-encor-part7-q73",
		"type": "text",
		"prompt": "An engineer is monitoring the ToS field on Gi0/0, Gi0/1, and Gi0/2 on router. Which additional command set must be applied?",
		"answer": "Option B",
		"explanation": "From the lines: FastEthernet7/0/2 Service-policy input: set-dscp-63 Class-map: dscp-1   Match: ip dscp 1     QoS Set       dscp 63 -> We learn that this policy was applied inbound for incoming traffic for interface Fa7/0/2. When traffic  arriving with DSCP 1, it will match class-map dscp-1 and be rematched to DSCP 63 -> Answer A is correct. The line “bandwidth percent 50” means the scheduler reserves 50% of the interface bandwidth for that class  -> Answer E is correct. Note: Queuing policy (type queueing) is supported only in egress."
	},
	{
		"sourceQuestionNumber": 74,
		"id": "ccnp-encor-part7-q74",
		"type": "single",
		"prompt": "Which function does a Cisco SD-Access extended node perform?",
		"options": [
		"performs tunneling between fabric and nonfabric devices to route traffic over unknown networks",
		"used to extend the fabric connecting to downstream nonfabric enabled Layer 2 switches",
		"in charge of establishing Layer 3 adjacencies with nonfabric unmanaged node",
		"provides fabric extension to nonfabric devices through remote registration and configuration"
		],
		"answer": 2,
		"explanation": "REST APIs are stateless, meaning every request must contain all the information needed for the server to  process it, including any required authentication credentials (such as a bearer token, API key, or Basic  Authentication header). Therefore in this question, authentication fails because the credentials are missing  and the server will respond with a 4xx response code without executing the call."
	},
	{
		"sourceQuestionNumber": 75,
		"id": "ccnp-encor-part7-q75",
		"type": "multi",
		"prompt": "Which two Cisco SD-Access components represent the physical and logical network layers managed by the controller? (Choose two)",
		"options": [
		"fabric overlay",
		"network data platform",
		"network control platform",
		"partner ecosystem",
		"network underlay"
		],
		"answer": [0, 4],
		"explanation": ""
	},
	{
		"sourceQuestionNumber": 76,
		"id": "ccnp-encor-part7-q76",
		"type": "single",
		"prompt": "Which common type of attack does a data center next-generation firewall protect against?",
		"options": [
		"Unauthorized analyzers",
		"Rogue APs",
		"Malicious or risky applications",
		"DDoS protection"
		],
		"answer": 3,
		"explanation": "Sometimes we are only interested in a very particular part of the config. NETCONF accommodates this with  the ability to specify a filter. In below script, we will specify a filter that only shows the information for  interface GigabitEthernet1. The get_config also accepts a filter parameter (documentation). So in below  script, we will simply pass that filter to the get_config method and see what happens. Note: There is something wrong with this question as the IP address 192.168.1.10 does not exist anywhere."
	},
	{
		"sourceQuestionNumber": 77,
		"id": "ccnp-encor-part7-q77",
		"type": "single",
		"prompt": "What is MACsec?",
		"options": [
		"technology that makes wired networks at least as secure as wireless networks",
		"technology that allows guest access to wireless networks without using a PSK",
		"open-source link encryption technology",
		"Layer 4 security protocol"
		],
		"answer": 0,
		"explanation": "YANG node type definitions + Leaf node: Holds a single, typed value (for example, an integer, string, or IP address). + Leaf-list node: Contains a list of multiple leaf values, all of the same type (such as a series of IP  addresses). + List node: Stores an ordered sequence of entries, each uniquely identified by one or more key leaves—for  example, a set of interface configurations, where each entry represents a network interface. + Container node: Groups related nodes together (including any of the above node types) into a logical  structure, such as general interface settings. Reference: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/programmability/b-programmability- configuration-guide-cisco8000/m-programmability-introduction.html Reference: https://www.ciscolive.com/c/dam/r/ciscolive/global-event/docs/2025/pdf/DEVNET-1882.pdf"
	},
	{
		"sourceQuestionNumber": 78,
		"id": "ccnp-encor-part7-q78",
		"type": "single",
		"prompt": "Which line of code completes the code snippet and extracts the IP address value?",
		"options": [
		"dictionary[“interface”][“ipv4”][“address”][“ip”]",
		"dictionary[“ipv4”][“address”][“ip”]",
		"dictionary[“interface”][“address”][1][“ip”]",
		"dictionary[“interface”][“ipv4”][“address”][0][“ip”]"
		],
		"exhibitImage": "/images/encor-part7/redrawn/q78.svg",
		"answer": 1,
		"explanation": "Auto-RP automates the distribution of group-to-rendezvous point (RP) mappings in a PIM network. To make  Auto-RP work, a device must be designated as an RP mapping agent, which receives the RP announcement  messages from the RPs and arbitrates conflicts. The RP mapping agent then sends the consistent group-to- RP mappings to all other devices by way of dense mode flooding. Thus, all routers automatically discover which RP to use for the groups they support. The Internet Assigned  Numbers Authority (IANA) has assigned two group addresses, 224.0.1.39 and 224.0.1.40, for Auto-RP. The mapping agent receives announcements of intention to become the RP from Candidate-RPs. The  mapping agent then announces the winner of the RP election. This announcement is made independently of  the decisions by the other mapping agents. Reference: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipmulti_pim/configuration/imc-pim-xe-3e/ imc_autorp.pdf ==================== New Questions (added on 25th-Jul-2026)  ===================="
	},
	{
		"sourceQuestionNumber": 79,
		"id": "ccnp-encor-part7-q79",
		"type": "single",
		"prompt": "Which LISP device is responsible for registering locally attached EIDs?",
		"options": [
		"ETR",
		"Map Resolver",
		"Map Server",
		"ITR"
		],
		"answer": 2,
		"explanation": "AMP for Endpoints blocks malware and helps strengthen endpoints from attack: … File Sandboxing – A built-in sandbox automatically analyzes unknown files against over 700 behavioral  indicators to detect malicious files and automatically block and quarantine them. Reference: https://blogs.cisco.com/security/prevent-detect-and-respond-with-cisco-amp-for-endpoints"
	},
	{
		"sourceQuestionNumber": 80,
		"id": "ccnp-encor-part7-q80",
		"type": "single",
		"prompt": "Which role does SD-WAN Validator (formerly vBond) perform in the Cisco Catalyst SD-WAN solution?",
		"options": [
		"It is responsible for enforcing policies.",
		"It exchanges the routing table with the vSmart controller.",
		"It distributes data plane traffic policies.",
		"It onboards devices into the Cisco Catalyst SD-WAN fabric during first-time boot-up."
		],
		"answer": 0,
		"explanation": "The JSON response has the following structure: {   \"jsonrpc\": \"2.0\",   \"result\": {     \"body\": {       \"simple_time\": \"10:42:36.111 UTC Mon Jan 1 2024\"     }   } } To access simple_time, follow the nested keys: 1. response[‘result’] -> 2. [‘body’] -> 3. [‘simple_time’] So the correct statement is: print(response[‘result’][‘body’][‘simple_time’])"
	},
	{
		"sourceQuestionNumber": 81,
		"id": "ccnp-encor-part7-q81",
		"type": "single",
		"prompt": "Which network design principle should be followed to improve Layer 2 stability in an enterprise campus design?",
		"options": [
		"Extend only required user VLANs throughout the access layer",
		"Extend only required user VLANs throughout the aggregation layer",
		"Extend all user VLANs throughout the core layer",
		"Extend all user VLANs throughout the access layer"
		],
		"answer": 0,
		"explanation": "There are five basic device roles in the fabric overlay: + Control plane node: This node contains the settings, protocols, and mapping tables to provide the  endpoint-to-location (EID-to-RLOC) mapping system for the fabric overlay. + Fabric border node: This fabric device (for example, core layer device) connects external Layer 3 networks  to the SDA fabric. + Fabric edge node: This fabric device (for example, access or distribution layer device) connects wired  endpoints to the SDA fabric. + Fabric WLAN controller (WLC): This fabric device connects APs and wireless endpoints to the SDA fabric. + Intermediate nodes: These are intermediate routers or extended switches that do not provide any sort of  SD-Access fabric role other than underlay services. In an SD-Access fabric, intermediate nodes are part of  the Layer 3 network (underlay) that facilitates connectivity between border and edge nodes, routing IP traffic  within the fabric without VXLAN encapsulation or decapsulation."
	},
	{
		"sourceQuestionNumber": 82,
		"id": "ccnp-encor-part7-q82",
		"type": "single",
		"prompt": "ENCOR Part 7 question 82",
		"options": [
		"R2 and R3 do not have an OSPF adjacency",
		"The DF bit has been set",
		"R3 is missing a return route to 10.99.69.0/30",
		"The maximum packet size accepted by the command is 1476 bytes"
		],
		"exhibitImage": "/images/encor-part7/redrawn/q82.svg",
		"answer": 1,
		"explanation": "The script loops through each Loopback interface: for Iface in Response.json()['Cisco-IOS-XE-native:Loopback']: For each interface, it attempts to read only the primary IPv4 address: IP = Iface['ip']['address']['primary']['address'] Mask = Iface['ip']['address']['primary']['mask'] If no primary IPv4 address exists, a KeyError is raised, and the script sets: IP = \"None\" Mask = \"None\" Finally, it prints: print(f”Lo{Num}: {IP}/{Mask}”) Therefore: with Loopback 1: interface Loopback1 ip address 192.0.2.1 255.255.255.0 ip address 192.0.2.2 255.255.255.0  secondary ipv6 address 2001:db8:1::1/64 Primary IPv4: 192.0.2.1/255.255.255.0 Secondary IPv4 is ignored. IPv6 is ignored. -> Output: Lo1: 192.0.2.1/255.255.255.0 with Loopback2: interface Loopback2 ipv6 address 2001:db8:2::1/64 No primary IPv4 exists. Iface[‘ip’] is absent, causing a KeyError. Output: Lo2: None/None ============================== with Loopback3: interface Loopback3 ip address 198.51.100.3 255.255.255.255 Output: Lo3:  198.51.100.3/255.255.255.255 Final output: Lo1: 192.0.2.1/255.255.255.0 Lo2: None/None Lo3: 198.51.100.3/255.255.255.255 ->Option C is correct."
	},
	{
		"sourceQuestionNumber": 83,
		"id": "ccnp-encor-part7-q83",
		"type": "single",
		"prompt": "Which configuration completes the collection of flexible NetFlow statistics toward 192.168.0.254 when received on interface Gig0/0?",
		"options": [
		"flow exporter NetFlow-Exporter destination ip 192.168.0.254",
		"flow monitor NetFlow-Monitor record NetFlow-Record",
		"flow record NetFlow-Record match transport all",
		"interface GigabitEthernet0/0 ip flow monitor NetFlow-Monitor output"
		],
		"answer": 2,
		"explanation": "Only VRRPv3 supports both IPv4 and IPv6."
	},
	{
		"sourceQuestionNumber": 84,
		"id": "ccnp-encor-part7-q84",
		"type": "single",
		"prompt": "Which device is responsible for finding EID-to-RLOC mappings when traffic is sent to a LISP-capable site?",
		"options": [
		"map resolver",
		"ingress tunnel router",
		"egress tunnel router",
		"map server"
		],
		"answer": 1,
		"explanation": "The Intent APIs are northbound REST APIs that expose specific capabilities of Cisco Catalyst Center platform.  The Intent APIs provide policy-based abstraction of business intent, allowing you to focus on an outcome to  achieve instead of struggling with the mechanisms that implement that outcome. ==================== New Questions (added on 22nd-Aug-2026)  ===================="
	},
	{
		"sourceQuestionNumber": 85,
		"id": "ccnp-encor-part7-q85",
		"type": "single",
		"prompt": "Which function do transit control plane nodes have in a SD-Access network?",
		"options": [
		"site aggregate prefix registration",
		"layer 2 border handoff",
		"IP-based transit peer network",
		"site-local control-plane signaling"
		],
		"answer": 2,
		"explanation": "The correct leaf name in the ietf-ip model is “netmask”: “255.255.255.0”, not “subnetmask”."
	},
	{
		"sourceQuestionNumber": 86,
		"id": "ccnp-encor-part7-q86",
		"type": "text",
		"prompt": "An engineer wants a router to periodically check the reachability of several IP addresses that are stored in a text file named “server_list.txt” on the local flash of the device. If the ping fails, a message must be logged. Drag and drop the command snippets from the right onto the boxes to complete the applet.",
		"exhibitImage": "/images/encor-part7/redrawn/q86.svg",
		"answer": "B",
		"explanation": "Notice that “address” contains a list, indicated by […] so we have to use index [0] for [“address”][o]."
	},
	{
		"sourceQuestionNumber": 87,
		"id": "ccnp-encor-part7-q87",
		"type": "single",
		"prompt": "What is determined from the output?",
		"options": [
		"The URL for the second query is syntactically incorrect.",
		"10.0.0.200 is known to Catalyst Center, but its ID is an empty string.",
		"10.0.0.100 is managed by Cisco Catalyst Center (formerly DNA Center).",
		"The authentication for the second query fails."
		],
		"answer": 3,
		"explanation": "The json.dumps() function takes any object (dictionary type or other types) and returns a string so it is the  correct answer. Note: + json.loads() converts a JSON string into a Python dictionary type. + The json.dump() function is similar to json.dumps(), but instead of converting the Python object to a JSON  string, it writes the JSON data directly to a file. Quick summary Method Usage json.loads( ) Take a JSON string and convert to a Python  dictionary json.load() Read a JSON file and parse it into a dictionary directly json.dump s() Take any object and returns a JSON string json.dump () Take any object and write directly to a file"
	},
	{
		"sourceQuestionNumber": 88,
		"id": "ccnp-encor-part7-q88",
		"type": "single",
		"prompt": "Which protocol is implemented to establish secure control plane adjacencies between Cisco SD-WAN nodes?",
		"options": [
		"ESP",
		"IKE",
		"IPsec",
		"DTLS"
		],
		"answer": 0,
		"explanation": "This is an example of the returned output of the VRF in the Response above: VRF = {     \"name\": \"RED\",     \"rd\": \"65000:1\",     \"address-family\": {         \"ipv6\": {}     } } Only Option A is correct as it safely checks if “address-family” exists in the dictionary VRF first. If “address- family” is absent, Python stops evaluating the second condition, preventing a “KeyError”, and correctly falls  into the “else” block."
	},
	{
		"sourceQuestionNumber": 89,
		"id": "ccnp-encor-part7-q89",
		"type": "multi",
		"prompt": "Which two methods are used to interconnect two Cisco SD-Access Fabric sites? (Choose two)",
		"options": [
		"SD-Access transit",
		"fabric interconnect",
		"IP-based transit",
		"wireless transit",
		"SAN transit"
		],
		"answer": [1],
		"explanation": "The common criteria policy requires at least 8 characters, 2 numeric characters, 2 uppercase letters, and 2  special characters. Only the password “CiscO@123!” satisfies all these requirements. Note: If there is an option “username cisco privilege 15 password CiscO\\@123!”, it may create a local  username/password, but it does not explicitly apply the Secure common-criteria policy."
	},
	{
		"sourceQuestionNumber": 90,
		"id": "ccnp-encor-part7-q90",
		"type": "text",
		"prompt": "The administrator is writing a script to fetch the configuration of all VRFs on a device and report whether the IPv6 address family is enabled. Which variant of the IPv6Status() function accomplishes this goal without raising an exception?",
		"answer": "Option A",
		"explanation": "Policy-based routing supports only unicast traffic. Multicast traffic is not supported. Reference: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/9-x/unicast/ configuration/guide/l3_cli_nxos/l3pbr.html Policy Based Routing is an ingress-only feature. Reference: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device- config/720/management-center-device-config-72/routing-policy-based.html"
	},
	{
		"sourceQuestionNumber": 91,
		"id": "ccnp-encor-part7-q91",
		"type": "single",
		"prompt": "How does policy-based routing function?",
		"options": [
		"It schedules traffic using classification.",
		"It is applied to all ingress unicast traffic received on an interface.",
		"It controls traffic using embedded event detectors.",
		"It is applied to all egress unicast traffic on an interface."
		],
		"answer": 0,
		"explanation": "path-echo is specifically designed to measure hop-by-hop network performance. It sends ICMP echo requests  to the destination and collects statistics for each hop along the path."
	},
	{
		"sourceQuestionNumber": 92,
		"id": "ccnp-encor-part7-q92",
		"type": "single",
		"prompt": "How do FHRPs differ from SSO?",
		"options": [
		"FHRPs influence bandwidth allocation, and SSO influences routing decisions.",
		"FHRPs maintain state information within a single device, and SSO manages state information across multiple devices.",
		"FHRPs provide gateway redundancy, and SSO provides failover within a single device",
		"FHRPs use OTV for redundancy, and SSO uses VXLAN for state synchronization."
		],
		"answer": 1,
		"explanation": "Cisco Catalyst SD-WAN Cloud OnRamp for Multicloud extends enterprise WAN to public clouds. This  multicloud solution helps to integrate public cloud infrastructure into the Cisco Catalyst SD-WAN fabric. Cisco  Catalyst SD-WAN Cloud OnRamp for Multicloud allows SD-WAN to establish connectivity between branch  sites/data centers and cloud workloads while using the SD-WAN fabric and centralized policy."
	},
	{
		"sourceQuestionNumber": 93,
		"id": "ccnp-encor-part7-q93",
		"type": "single",
		"prompt": "An engineer is configuring VLAN 100 with an IP address using a JSON body format in a REST call using Postman. The authentication is working with successful GET requests. Which line of code allows this PUT call to succeed?",
		"options": [
		"“name”: “Interface Vlan100”,",
		"“ip address”: “192.168.0.1”,",
		"Remove the below line: “ietf-ip:ipv6”: {}",
		"“netmask”: “255.255.255.0”"
		],
		"answer": 2,
		"explanation": "Cisco SD-WAN orchestrator (formerly vBond), responsible for initial device authentication, NAT traversal, and  control-plane connectivity -> Answer A is correct. Answer B and answer D are not correct as they are components of SD-Access solution. Answer C is not correct as Cisco Prime is a legacy network management platform, not a Catalyst SD-WAN  component. Answer E is correct as cEdge is a type of SD-WAN edge device (Cisco IOS XE), which is similar to vEdge."
	},
	{
		"sourceQuestionNumber": 94,
		"id": "ccnp-encor-part7-q94",
		"type": "single",
		"prompt": "What is the outcome of applying the service policy set-dscp-63 to switch port Gig0/0/0?",
		"options": [
		"DSCP 1 marked traffic will be re-marked to 63 and all other DSCP values will be honored.",
		"DSCP 1 marked traffic will be ignored and DSCP 63 marked traffic will be honored.",
		"DSCP 1 marked traffic will be re-marked to 63 and all other DSCP values will be ignored.",
		"None. The service-policy configuration must be applied in the outbound direction."
		],
		"answer": 1,
		"explanation": "In the Internet nowadays, the IPv4 or IPv6 address of a device represents both its identity and location.  When a host moves from one location to another location, it is assigned a different IPv4 or IPv6 address,  which overloads the location/identity semantic. We can say routing in the Internet today is like putting  direction signs about every city in the world at every crossing. Locator ID Separation Protocol (LISP) solves this issue by separating the location and identity of a device  through the Routing locator (RLOC) and Endpoint identifier (EID): + Endpoint identifiers (EIDs) – assigned to end hosts. + Routing locators (RLOCs) – assigned to devices (primarily routers) that make up the global routing system. With LISP, the change in location of a device does not result in a change in its identity. In other words, when  the device moves from one location to another, it still keeps its IPv4 or IPv6 address, which is the EID part.  Only the RLOC (which represents the IP address of the connected router) changes. In order to do so, LISP  provides the distributed architecture EID-to-RLOC mapping that maps EIDs to RLOCs. Splitting ID and RLOC functions yields several advantages including improved routing system scalability, and  improved multihoming efficiency and ingress traffic engineering."
	},
	{
		"sourceQuestionNumber": 95,
		"id": "ccnp-encor-part7-q95",
		"type": "single",
		"prompt": "Which FHRP should be chosen if vendor interoperability and support for IPv6 are required?",
		"options": [
		"GLBP",
		"VRRP v3",
		"HSRP",
		"VRRP v2"
		],
		"answer": 1,
		"explanation": "1. event timer watchdog time 300: runs automatically every 300 seconds via a watchdog timer. 2. action 4.0 foreach ip “$ip_address”: loops through every IP address extracted. 3. action 4.2 regexp “Success rate is 0 percent” “$_cli_result” match result: uses regular expressions to  search the “Success rate is 0 percent” string inside the previous CLI command (ping $ip) in the system  variable $_cli_result. Then store the result of the search in a new custom variable result. 4. action 4.4 syslog msg “Ping to IP address $ip failed”: generates a log message and sends it to syslog  system. Note: “$_cli_result”: This is a built-in, predefined system variable in Cisco EEM. This variable automatically  holds the text returned by the last executed cli command (in this case, the output from ping $ip). Note: There is an issue about this question: In action 4.2, the matched regex result is saved to a variable named result (match result). However, action  4.3 checks the built-in variable $_result instead of $result. Therefore it should be: action 4.3 if $_cli_result  eq “Success rate is 0 percent”."
	},
	{
		"sourceQuestionNumber": 96,
		"id": "ccnp-encor-part7-q96",
		"type": "single",
		"prompt": "Which statement describes IP and MAC address requirements for virtual machines communicating on the same Layer 2 segment and IP subnet on a Type 1 hypervisor?",
		"options": [
		"Each virtual machine requires a unique MAC address but shares the IP address with the physical server",
		"Each virtual machine requires a unique IP address but shares the MAC address with the physical server",
		"Each virtual machines requires a unique IP address but shares the MAC address with the address of the physical server",
		"Each virtual machine requires a unique IP and MAC addresses to be able to reach to other nodes"
		],
		"answer": 3,
		"explanation": "A virtual switch in a hypervisor lets VMs on the same physical host talk to each other without that traffic ever  reaching the physical network. That means the usual security controls (VLAN segmentation, ACLs, firewalls,  monitoring on physical switches) may never see it. So the main concern is making sure the virtual switch  keeps broadcast domains separate, usually with VLANs or port groups, in a way that still meets the  organization’s security policies -> Answer C is correct. Answer A is not correct as virtual CPU data bus bandwidth is governed by host system hardware and memory  architecture, not virtual switching design. Answer B is not correct as virtual interfaces generally don’t have physical duplex/speed/auto-negotiation  issues. Answer D is not correct as modern switched networks, virtual or physical, don’t have shared collision  domains. Every switch port is its own collision domain, and forwarding between them is just normal  switching."
	},
	{
		"sourceQuestionNumber": 97,
		"id": "ccnp-encor-part7-q97",
		"type": "single",
		"prompt": "Which consideration must be made when using BFD in a network design?",
		"options": [
		"Cisco Express forwarding and IP routing must be enabled on all participating routers.",
		"BFD can be deployed without any IP routing protocols being configured.",
		"NSF and graceful restart must be enabled on all participating routers.",
		"BFD requires a FHRP in order to provide sub second host failover."
		],
		"answer": 3,
		"explanation": "The existing flow record already has “match ipv4 tos” so it is already matching the IPv4 ToS field  (DSCP/ToS). But we should add “match interface input” and “match interface output”  to allow the router to  record and distinguish the associated interface along with the ToS field."
	},
	{
		"sourceQuestionNumber": 98,
		"id": "ccnp-encor-part7-q98",
		"type": "single",
		"prompt": "Which mechanism is used to protect the confidentiality of sensitive information exchanged over REST APIs?",
		"options": [
		"SSH",
		"802.1X",
		"TLS",
		"IPsec"
		],
		"answer": 2,
		"explanation": "For Low Latency Queuing (LLQ), the priority command must specify a bandwidth value or percentage, for  example: “priority percent 20” or “priority 1000”. -> Answer A is correct. Although this LLQ will not work after applying because “Low latency queuing needs to be applied inbound”  (with command “service-policy output pmap”) but it will not create an error as mentioned in this question ->  Answer D is not correct."
	},
	{
		"sourceQuestionNumber": 99,
		"id": "ccnp-encor-part7-q99",
		"type": "single",
		"prompt": "Which protocol does Cisco Catalyst Center (formerly DNA Center) SDK use to discover the topology of non-Cisco devices in a network?",
		"options": [
		"LLDP",
		"SSH",
		"Telnet",
		"CDP"
		],
		"answer": 2,
		"explanation": "Prerequisites for NetFlow BGP Next Hop Support … + Configure NetFlow v9 (Version 9) data export (if only Version 5 is configured, then BGP next hop data is  visible in the caches, but is not exported) -> Answer B is correct. Reference: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_pi/configuration/15-s/nf-15-s-book/ cfg-nf-bgp-next-hop.html Changes the collector destination to the new management platform 192.168.4.100 -> Answer C is correct."
	},
	{
		"sourceQuestionNumber": 100,
		"id": "ccnp-encor-part7-q100",
		"type": "single",
		"prompt": "An engineer must pull the interface detail from multiple devices in the network and print out the management IP for the devices based on the JSON responses. VLAN 100 is present on all switches and is used for management. Which line of code must be applied?",
		"options": [
		"print(json.dumps[\\",
		"print(json_object[\\",
		"print(json_object[\\",
		"print(json.dumps[\\"
		],
		"answer": 0,
		"explanation": "The ref clock column defines the remote server time source. If set to .LOCL. then local hardware clock on the  remote server is referenced. If set to .INIT. then initialization has not yet succeeded. The address 127.127.1.1 is a virtual address similar to a loopback (except it is self generated). 127.127.1.1  is automatically generated when you configure the router as master. -> Answer D is correct."
	},
	{
		"sourceQuestionNumber": 101,
		"id": "ccnp-encor-part7-q101",
		"type": "single",
		"prompt": "In a Cisco SD-Access solution, which device connects wired endpoints to the fabric?",
		"options": [
		"control plane node",
		"fabric edge node",
		"intermediate node",
		"fabric border node"
		],
		"answer": 3,
		"explanation": "From the exhibit, we see router Y belongs to OSPF area 0 so Router A and B must belong to this area to learn  the network between Router C & Y as an OSPF intra-area -> We must use the “network … area 0” command. Note: The “network 0.0.0.0 0.0.0.0 area 0” means turn on OSPF area 0 on all active interfaces of this router.  “0.0.0.0 0.0.0.0” here means “any”."
	},
	{
		"sourceQuestionNumber": 102,
		"id": "ccnp-encor-part7-q102",
		"type": "single",
		"prompt": "Why is a Type 1 hypervisor more efficient than a Type 2 hypervisor?",
		"options": [
		"Type 1 hypervisor runs directly on the physical hardware of the host machine without relying on the underlying OS",
		"Type 1 hypervisor enables other operating systems to run on it",
		"Type 1 hypervisor is the only type of hypervisor that supports hardware acceleration techniques",
		"Type 1 hypervisor relies on the existing OS of the host machine to access CPU, memory, storage, and network resources"
		],
		"answer": 1,
		"explanation": "From the output of Wireshark, we see the source of the captured packet is 172.30.120.2 and the destination  is 172.30.130.2. Therefore we can deduce the engineer has configured under “destination” part: + ip address: the IP of destination host (traffic analyzer in this question): 172.30.130.2. + Origin IP address: is used as the source for the GRE tunnel: 172.30.120.2 -> Only Option D is correct. Note: This question only asked what the engineer configured, not about the correct config."
	},
	{
		"sourceQuestionNumber": 103,
		"id": "ccnp-encor-part7-q103",
		"type": "single",
		"prompt": "How does SSO work with HSRP to minimize network disruptions?",
		"options": [
		"It ensures fast failover in the case of link failure",
		"It enables HSRP to elect another switch in the group as the active HSRP switch",
		"It enables data forwarding along known routes following a switchover, while the routing protocol reconverges",
		"It enables HSRP to failover to the standby RP on the same device"
		],
		"answer": 0,
		"explanation": "In NetFlow version 9, The Flow Monitor must includes both Flow Record and Flow Exporter."
	},
	{
		"sourceQuestionNumber": 104,
		"id": "ccnp-encor-part7-q104",
		"type": "single",
		"prompt": "Which outbound access list, applied to the WAN interface of a router, permits all traffic except for HTTP traffic sourced from the workstation with IP address 10.10.10.1?",
		"options": [
		"ip access-list extended NO_HTTP deny tcp host 10.10.10.1 any eq 80",
		"ip access-list extended 10 deny tcp host 10.10.10.1 any eq 80 permit ip any any",
		"ip access-list extended 100 deny tcp host 10.10.10.1 any eq 80 permit ip any any",
		"ip access-list extended 200 deny tcp host 10.10.10.1 eq 80 any permit ip any any"
		],
		"answer": 0,
		"explanation": ""
	},
	{
		"sourceQuestionNumber": 105,
		"id": "ccnp-encor-part7-q105",
		"type": "text",
		"prompt": "Drag and drop the command snippets from the bottom onto the boxes to create an EEM script to enable OSPF debugging in the event the OSPF neighborship goes down. Options may be used more than once.",
		"exhibitImage": "/images/encor-part7/redrawn/q105.svg",
		"answer": "C",
		"explanation": "standby [group-number] preempt [delay {minimum | reload | sync} seconds]: Configures the delay period  before the initialization of HSRP groups. Reference: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipapp_fhrp/configuration/xe-16/fhp-xe-16- book/fhp-hsrp.html"
	},
	{
		"sourceQuestionNumber": 106,
		"id": "ccnp-encor-part7-q106",
		"type": "single",
		"prompt": "Which Python statement parses the response and prints “10:42:36.111 UTC Mon Jan 1 2024”?",
		"options": [
		"print(response[‘jsonrpc’][‘body’][‘simple_time’])",
		"print(response[‘body’][‘simple_time’])",
		"print(response[‘result’][‘body’][‘simple_time’])",
		"print(response[‘result][0][‘simple_time’])"
		],
		"answer": 1,
		"explanation": "From all the output, we only see packets sent from one source 1.1.1.1 (s=1.1.1.1) to one destination  10.1.1.1 (d=10.1.1.1) so ACL 100 is only tracking ICMP from 1.1.1.1 to 10.1.1.1. Note: Serial1/0 is the incoming interface, while Serial3/0 is the outgoing interface. Both are R1’s interfaces:  1.1.1.1 -> (Serial1/0)Router(Serial3/0) -> 10.1.1.1"
	},
	{
		"sourceQuestionNumber": 107,
		"id": "ccnp-encor-part7-q107",
		"type": "single",
		"prompt": "A response code of 404 is received while using the REST API on Cisco Catalyst Center to POST to this URL",
		"options": [
		"The request accepted for processing, but the processing was not completed",
		"The client made a request a resource that does not exist",
		"The server has not implemented the functionality that is needed to fulfill the request",
		"The POST/PUT request was fulfilled and a new resource was created, information about the resource is in the response body"
		],
		"answer": 0,
		"explanation": "Multiple Fabric sites in a single Fabric domain will be interconnected using a Transit. The SD-Access transit consists of Control plane nodes which helps interconnect multiple fabric sites. There are two types of Transits: + SD-Access Transit – Enables a native SD-Access (LISP,VXLAN,CTS) fabric, with a domain-wide Control  Plane node for inter-site communication. + IP- Based Transit – Leverages a traditional IP-based (VRF-LITE, MPLS) network, which requires remapping  of VRFs and SGTs between sites. Reference: https://community.cisco.com/t5/networking-knowledge-base/cisco-sd-access-for-distributed- campus-with-ip-as-a-transit/ta-p/3837284"
	},
	{
		"sourceQuestionNumber": 108,
		"id": "ccnp-encor-part7-q108",
		"type": "single",
		"prompt": "Which two components function together in a Cisco SD-Access solution?",
		"options": [
		"Cisco ISE and Cisco Catalyst Center (formerly DNA Center)",
		"Cisco SD-WAN Controller (formerly vSmart controller) and Cisco Catalyst Center (formerly DNA Center)",
		"Cisco campus fabric and Cisco SD-WAN Manager (formerly vManage)",
		"Cisco SD-WAN Validator (formerly vBond orchestrator) and Cisco Catalyst Center (formerly DNA Center)"
		],
		"answer": 0,
		"explanation": "From the output, we see there is a loop between 10.100.100.1 and 10.100.200.1."
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part7-q41",
		"type": "text",
		"prompt": "What is a concern when implementing virtual switching in a hypervisor?",
		"answer": "A",
		"explanation": "Next-generation firewalls (NGFWs) are deep-packet inspection firewalls that move beyond port/protocol  inspection and blocking to add application-level inspection, intrusion prevention (IPS), and bringing  intelligence from outside the firewall. Reference: https://www.gartner.com/en/information-technology/glossary/next-generation-firewalls-ngfws"
	}
];
