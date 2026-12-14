export const CCNP_ENCOR_PART6_QUESTIONS = [
	{
		"sourceQuestionNumber": 1,
		"id": "ccnp-encor-part6-q1",
		"type": "single",
		"prompt": "What role does a TLOC perform in OMP route advertisements in a Cisco Catalyst SD-WAN deployment?",
		"options": [
		"value that identifies a specific tunnel within the Cisco SD-WAN overlay",
		"identifier that represents a specific service offered by nodes within the Cisco SD-WAN overlay",
		"attribute that acts as a next hop for network prefixes",
		"component set by the administrator to differentiate similar nodes that offer a common service"
		],
		"answer": 2,
		"explanation": "TLOCs serve another important function besides data plane connectivity. In OMP terms (the routing protocol  used over the SD-WAN Fabric), the TLOC serves as a next-hop for route advertisements. OMP is very similar  to BGP in many ways, and just as the next-hop must be resolvable for BGP to install a route, the same is  true of OMP. Reference: https://carpe-dmvpn.com/2019/12/14/tlocs-cisco-sd-wan/"
	},
	{
		"sourceQuestionNumber": 2,
		"id": "ccnp-encor-part6-q2",
		"type": "multi",
		"prompt": "Which two benefits result from a network design that uses small and repeatable sections? (Choose two)",
		"options": [
		"low latency",
		"lower monitoring requirements",
		"scalability",
		"improved throughput",
		"quick failure isolation"
		],
		"answer": [2, 4],
		"explanation": "“Small and repeatable sections” refers to “modularity”. A modular network design separates the network into various functional network modules, each targeting a  specific place or purpose in the network. The modules represent areas that have different physical or logical  connectivity. They designate where different functions occur in the network. Using a modular approach has  several benefits, including: + Failures that occur within a module can be isolated from the remainder of the network, providing for  simpler problem detection and higher overall system availability. (-> Answer C is correct) + Network changes, upgrades, or the introduction of new services can be made in a controlled and staged  fashion, allowing greater flexibility in the maintenance and operation of the campus network. + When a specific module no longer has sufficient capacity or is missing a new function or service, it can be  updated or replaced by another module that has the same structural role in the overall hierarchical design. (-> Answer D is correct as scalability means “easier to expand without major architectural changes”) + Security can be implemented on a modular basis allowing for more granular security control. Reference: https://www.ciscopress.com/articles/article.asp?p=2202410&seqNum=5"
	},
	{
		"sourceQuestionNumber": 3,
		"id": "ccnp-encor-part6-q3",
		"type": "single",
		"prompt": "How does IGMP function with multicast routing and PIM?",
		"options": [
		"IGMP is enabled automatically when multicast routing and PIM are configured on a router",
		"IGMP is incompatible with PIM",
		"IGMP is incompatible with multicast routing",
		"IGMP must be enabled manually when multicast routing and PIM are configured on a router"
		],
		"answer": 0,
		"explanation": "When PIM is enabled on a Layer 3 interface (SVI or routed interface) then IGMP is automatically enabled at  the same time in most modern Cisco IOS versions."
	},
	{
		"sourceQuestionNumber": 4,
		"id": "ccnp-encor-part6-q4",
		"type": "single",
		"prompt": "An engineer attempts to connect to another device from Router1’s console port. Which configuration is needed to allow telnet connections?",
		"options": [
		"Router1(config)#access-list 100 permit tcp any any eq telnet; Router1(config)#line console 0; Router1(config)#access-class 100 in",
		"Router1(config)#line vty 0 15; Router1(config)#transport output telnet",
		"Router1(config)#line console 0; Router1(config)#transport output telnet",
		"Router1(config)#access-list 100 permit tcp any any eq telnet; Router1(config)#line vty; Router1(config)#access-class 100 out"
		],
		"answer": 2,
		"explanation": "Configure transport output telnet under line console 0 so the console session can originate Telnet connections."
	},
	{
		"sourceQuestionNumber": 5,
		"id": "ccnp-encor-part6-q5",
		"type": "single",
		"prompt": "Which message type is valid for IGMPv3?",
		"options": [
		"source-specific membership report",
		"hello",
		"graft",
		"leave group"
		],
		"answer": 0,
		"explanation": "IGMPv3 introduces source-specific multicast (SSM), allowing hosts to specify not only the multicast group  they want to join but also the specific source(s) they want to receive traffic from. The Source-Specific  Membership Report (SSMR) is a valid message type in IGMPv3 and is used for this purpose."
	},
	{
		"sourceQuestionNumber": 6,
		"id": "ccnp-encor-part6-q6",
		"type": "single",
		"prompt": "In a virtual environment, what is an OVA file?",
		"options": [
		"A zip file connecting a virtual machine configuration file and a virtual disk.",
		"A file containing information about snapshots of a virtual machine.",
		"A file containing a virtual machine disk drive.",
		"A configuration file containing settings for a virtual machine such as a guest OS."
		],
		"answer": 0,
		"explanation": "An OVA file is an Open Virtualization Appliance that contains a compressed, “installable” version of a virtual  machine. When you open an OVA file it extracts the VM and imports it into whatever virtualization software  you have installed on your computer."
	},
	{
		"sourceQuestionNumber": 7,
		"id": "ccnp-encor-part6-q7",
		"type": "single",
		"prompt": "A network engineer must be notified when a user switches to configuration mode. Which script should be applied to receive an SNMP trap and a critical-level log message?",
		"options": [
		"action 1.0 snmp-trap strdata “Configuration change alarm” action 1.1 syslog priority critical msg “Configuration change alarm”",
		"action 1.0 snmp-trap strdata “Configuration change alarm” action 1.0 syslog priority critical msg “Configuration change alarm”",
		"action 1.0 snmp-trap strdata “Configuration change critical alarm”",
		"action 1.0 snmp-trap strdata “Configuration change alarm” action 2.0 syslog msg “Configuration change alarm”"
		],
		"answer": 2,
		"explanation": "We need to create critical-level log so our action must include “priority critical”. Also we need to define two  different action (1.0 and 1.1)."
	},
	{
		"sourceQuestionNumber": 8,
		"id": "ccnp-encor-part6-q8",
		"type": "single",
		"prompt": "Which action does a LISP Map-Resolver perform when it receives a mapping lookup from an ingress tunnel router?",
		"options": [
		"accepting registration requests from ETRs",
		"finding EID-to-RLOC mappings",
		"accepting map-request messages from ITRs",
		"forwarding user data traffic"
		],
		"answer": 2,
		"explanation": "Map resolver (MR): The MR performs the following functions: + Receives MAP requests, which are encapsulated by ITRs. + Provides a service interface to the ALT router, de-encapsulates MAP requests, and forwards on the ALT  topology. + Sends negative MAP replies in response to MAP requests for non-LISP sites. Reference: https://www.ciscopress.com/articles/article.asp?p=2992605"
	},
	{
		"sourceQuestionNumber": 9,
		"id": "ccnp-encor-part6-q9",
		"type": "single",
		"prompt": "Which configuration enables a Cisco router to send information to a TACACS+ server for individual EXEC commands associated with privilege level 15?",
		"options": [
		"Router(config)# aaa accounting commands 15 default start-stop group tacacs+",
		"Router(config)# aaa authorization commands 15 default group tacacs+",
		"Router(config)# aaa authorization exec default group tacacs+",
		"Router(config)# aaa accounting exec default start-stop group tacacs+"
		],
		"answer": 0,
		"explanation": "Authorization–Provides fine-grained control over user capabilities for the duration of the user’s session,  including but not limited to setting autocommands, access control, session duration, or protocol support. You  can also enforce restrictions on what commands a user may execute with the TACACS+ authorization  feature. Accounting–Collects and sends information used for billing, auditing, and reporting to the TACACS+ daemon.  Network managers can use the accounting facility to track user activity for a security audit or to provide  information for user billing. Accounting records include user identities, start and stop times, executed  commands (such as PPP), number of packets, and number of bytes. Reference: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/sec_usr_tacacs/configuration/xe-16/sec-usr- tacacs-xe-16-book/sec-cfg-tacacs.html"
	},
	{
		"sourceQuestionNumber": 10,
		"id": "ccnp-encor-part6-q10",
		"type": "multi",
		"prompt": "Which two management and identity-policy components are needed for a full policy-enabled Cisco SD- Access fabric? (Choose two)",
		"options": [
		"Identity Service Engine",
		"Cisco Data Center Network Manager",
		"Cisco Catalyst Center (formerly DNA Center) application",
		"Cisco Prime Infrastructure",
		"Firepower Threat Defense"
		],
		"answer": [2, 0],
		"explanation": "The SD-Access solution is provided through a combination of Cisco Catalyst Center, the Cisco Identity  Services Engine (ISE), and wired and wireless device platforms that have fabric functionality. Reference: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html"
	},
	{
		"sourceQuestionNumber": 11,
		"id": "ccnp-encor-part6-q11",
		"type": "multi",
		"prompt": "In which two ways does PIM dense mode function in the network? (Choose two)",
		"options": [
		"It uses a push method, and fallback occurs when RP information is lost.",
		"It waits to forward multicast traffic until a downstream router requests the traffic.",
		"It received traffic from only one Reverse Path Forwarding interface.",
		"It forwards multicast traffic on all interfaces until a downstream router requests that forwarding stop.",
		"It utilizes the designated forwarder election to avoid multicast packet loops."
		],
		"answer": [3, 2],
		"explanation": "PIM-DM initially floods multicast traffic to all network segments, assuming all hosts want the multicast  stream. If a router doesn’t need the traffic, it sends a “prune” message to stop receiving it. PIM-DM relies on the Reverse Path Forwarding (RPF) check to ensure multicast traffic comes from the  expected source via the correct interface. This prevents loops and ensures efficient delivery."
	},
	{
		"sourceQuestionNumber": 12,
		"id": "ccnp-encor-part6-q12",
		"type": "single",
		"prompt": "Which type of API enables Cisco Catalyst Center (formerly DNA Center) to focus on outcome instead of the individual steps that are required to achieve the outcome?",
		"options": [
		"eastbound Events and Notifications",
		"westbound Integration",
		"southbound Multivendor Support",
		"northbound Intent"
		],
		"answer": 3,
		"explanation": "Cisco Catalyst Center (formerly DNA Center) provides intent-based networking, which means it focuses on  high-level business outcomes rather than low-level configurations. Northbound Intent APIs enable this by  allowing external applications to specify desired network states and behaviors without needing to define the  specific steps to achieve them."
	},
	{
		"sourceQuestionNumber": 13,
		"id": "ccnp-encor-part6-q13",
		"type": "single",
		"prompt": "What is one advantage of using a data modeling language to develop an API client application?",
		"options": [
		"lower resource requirements",
		"easier feature extensibility",
		"stronger security properties",
		"increase in compatibility"
		],
		"answer": 1,
		"explanation": "Data models help to manipulate configuration data, retrieve operational data, and perform actions. The data  models replace the process of manual configuration and are written in an industry-defined language.  Although configurations using CLIs are easier and human-readable, automating the configuration using data  models results in scalability. -> Answer A is the best choice Reference: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5xx/programability/63x/b-programmability- cg-63x-ncs5xx/cg_63_data_models_scope_need_and_benefits.pdf Note: Although compatibility can improve, but the main benefit is making future enhancements easier."
	},
	{
		"sourceQuestionNumber": 14,
		"id": "ccnp-encor-part6-q14",
		"type": "single",
		"prompt": "Which characteristics applies to Cisco SD-Access?",
		"options": [
		"It uses VXLAN for the control plane",
		"It uses dynamic routing to discover and provision the border and edge switches",
		"It uses PnP to discover and provision border and access switches",
		"It uses GRE tor the policy plane"
		],
		"answer": 2,
		"explanation": "Cisco SD-Access simplifies network automation and provisioning using Cisco DNA Center. One of its key  features is Plug and Play (PnP), which automates the discovery and provisioning of border, edge (access),  and control plane nodes in the fabric."
	},
	{
		"sourceQuestionNumber": 15,
		"id": "ccnp-encor-part6-q15",
		"type": "single",
		"prompt": "Which command set is required on router R1 to allow the network administrator to authenticate via RADIUS?",
		"options": [
		"aaa new-model aaa authentication login default group radius",
		"aaa new-model aaa authentication login console",
		"aaa new-model aaa authentication login default",
		"aaa new-model aaa authorization exec default group radius"
		],
		"answer": 1,
		"explanation": ""
	},
	{
		"sourceQuestionNumber": 16,
		"id": "ccnp-encor-part6-q16",
		"type": "drag_drop",
		"prompt": "Drag and drop the configuration management tools from the left onto the configuration styles they use on the right.",
		"items": ["Puppet", "SaltStack", "Chef"],
		"choices": ["Procedural", "Declarative"],
		"answer": [1, 1, 0],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true
	},
	{
		"sourceQuestionNumber": 17,
		"id": "ccnp-encor-part6-q17",
		"type": "single",
		"prompt": "Which next generation firewall feature supports separate security services for multiple departments?",
		"options": [
		"state sharing mode to .trade the user data sessions and replication to the neighbor firewall using a failover link",
		"Layer 3 mode with resource tracking capabilities and automatic configuration synchronization between the nodes and security zones",
		"multicontext mode with specific logical or physical interface allocation within each context and grouped into security zones",
		"virtual switch mode to provide traffic inspection capabilities for the flows entering the firewall and dropping packets based on policy configuration"
		],
		"answer": 2,
		"explanation": "Multicontext mode is a feature of next-generation firewalls (NGFWs) that allows a single physical firewall to  be partitioned into multiple virtual firewalls, each with its own: + Security policies + Routing instances + Administrative controls This capability is particularly useful for organizations with multiple departments that require separate security  services while sharing the same physical firewall."
	},
	{
		"sourceQuestionNumber": 18,
		"id": "ccnp-encor-part6-q18",
		"type": "single",
		"prompt": "A wireless administrator must create a new web authentication corporate SSID that will be using ISE as the external RADIUS server. The guest VLAN must be specified after the authentication completes. Which action must be performed to allow the ISE server to specify the guest VLAN?",
		"options": [
		"enable AAA Override",
		"enable NAC state",
		"set RADIUS Profiling",
		"set AAA Policy name"
		],
		"answer": 0,
		"explanation": "To allow an external RADIUS server like ISE to specify the VLAN after authentication, the AAA Override  option must be enabled on the WLAN configuration. This allows the RADIUS server to send VLAN attributes  that will override the locally configured VLAN on the WLAN."
	},
	{
		"sourceQuestionNumber": 19,
		"id": "ccnp-encor-part6-q19",
		"type": "single",
		"prompt": "Which data format can be used for an API request?",
		"options": [
		"JSON",
		"Python",
		"HTML",
		"PERL"
		],
		"answer": 0,
		"explanation": "An example of an API request uses JSON format is shown below: import requests url = \"https://api.digitaltut.com/users\" headers = {\"Content-Type\": \"application/json\"} data = {     \"name\": \"John Doe\",     \"email\": \"johndoe@example.com\",     \"age\": 30,     \"role\": \"admin\" } response = requests.post(url, json=data, headers=headers) print(response.json())  # Prints API response"
	},
	{
		"sourceQuestionNumber": 20,
		"id": "ccnp-encor-part6-q20",
		"type": "single",
		"prompt": "What is the intent API in Cisco Catalyst Center (formerly DNA Center)?",
		"options": [
		"interface between the controller and the network devices, which enables network discovery and configuration management",
		"southbound consumer-facing RESTful API. which enables network discovery and configuration management",
		"westbound interface, which allows the exchange of data such as ITSM. IPAM, and reporting information",
		"northbound consumer-facing RESTful API, which enables network discovery and configuration management"
		],
		"answer": 3,
		"explanation": "Cisco DNA Center APIs are grouped into four categories: northbound, southbound, eastbound and  westbound: + Northbound (Intent) APIs: enable developers to access Cisco DNA Center Automation and Assurance  workflows. For example: provision SSIDs, QoS policies, update software images running on the network  devices, and application health. …"
	},
	{
		"sourceQuestionNumber": 21,
		"id": "ccnp-encor-part6-q21",
		"type": "single",
		"prompt": "Which Cisco Catalyst SD-WAN component is responsible for distributing data plane traffic policies?",
		"options": [
		"WAN edge",
		"SD-WAN Validator",
		"SD-WAN Controller",
		"SD-WAN Manager"
		],
		"answer": 2,
		"explanation": "The SD-WAN Controller (formerly vSmart) is responsible for distributing data plane traffic policies, including: + Routing policies + Traffic engineering policies + Security policies + Application-aware routing"
	},
	{
		"sourceQuestionNumber": 22,
		"id": "ccnp-encor-part6-q22",
		"type": "single",
		"prompt": "What is one characteristic of Cisco SD-Access networks?",
		"options": [
		"Virtual networks are used for microsegmentation.",
		"Scalable group tags are used for macrosegmentation.",
		"All traffic is Layer 3 within the fabric.",
		"Devices are assigned to virtual networks based on their VLAN membership."
		],
		"answer": 2,
		"explanation": "Answer A is not correct as in SD-Access, devices are assigned to Virtual Networks (VNs), not based on VLANs  but on policy and intent. VLANs still exist but are not the primary mechanism for segmentation. Answer B is not correct as SGTs are used for microsegmentation, enforcing security policies within VNs, not  for macrosegmentation. Virtual Networks (VNs) provide macrosegmentation by creating isolated network segments, while SGTs  enable microsegmentation inside those VNs. Answer D is not correct as with VXLAN, the SD-Access fabric can support Layer 2 and Layer 3 virtual  topologies. Although none of the choices are correct but if we have to choose one then answer D is the best choice."
	},
	{
		"sourceQuestionNumber": 23,
		"id": "ccnp-encor-part6-q23",
		"type": "multi",
		"prompt": "Which two functions is a Cisco SD-Access edge node responsible for? (Choose two)",
		"options": [
		"provides the default exit point for fabric traffic",
		"maintains a local endpoint identifier database and registers endpoint locations",
		"provides a host database that maps endpoint IDs to a current location",
		"provides the default entry point for fabric traffic",
		"authenticates endpoints"
		],
		"answer": [1, 4],
		"explanation": "From below reference, we learn that answer D is not correct as the Control node (not Edge node) is a simple  Host Database that maps Endpoint IDs to a current Location, along with other attributes. Also from below reference, we can see the functions of Edge Node (page 34): Edge Node provides first-hop services for Users / Devices connected to a Fabric + Responsible for Identifying and Authenticating Endpoints (e.g. Static, 802.1X, Active Directory) -> Answer  E is correct + Register specific Endpoint ID info (e.g. /32 or /128) with the Control-Plane Node(s) + Provide an Anycast L3 Gateway for the connected Endpoints (same IP address on all Edge nodes) + Performs encapsulation / de-encapsulation of data traffic to and from all connected Endpoints Reference: https://www.ciscolive.com/c/dam/r/ciscolive/us/docs/2019/pdf/BRKCRS-2818.pdf Also from above reference, we also learn Border Node is the “default” exit if no entry is available in Control- Plane (“Gateway of Last Resort” for any unknown destinations) -> Answer B and answer C are not correct. The fabric edge node maintains the local Endpoint Identifier (EID) database. It learns endpoint locations and  registers them with the fabric control plane (LISP Map-Server) -> Answer A is correct."
	},
	{
		"sourceQuestionNumber": 24,
		"id": "ccnp-encor-part6-q24",
		"type": "single",
		"prompt": "In which forms can Cisco Catalyst SD-WAN routers be deployed at the perimeter of a site to provide SD-WAN services?",
		"options": [
		"hardware and virtualized instances",
		"virtualized instances",
		"hardware, virtualized, and cloud instances",
		"hardware, software, cloud, and virtualized instances"
		],
		"answer": 2,
		"explanation": "Cisco Catalyst SD-WAN routers can be deployed in various forms at a site’s perimeter to provide SD-WAN  services. The primary deployment models include: + Hardware Instances – Dedicated physical SD-WAN routers like Cisco ISR, ASR, and Catalyst 8000 Series  Edge Platforms. + Virtualized Instances – Software-based SD-WAN routers running on VMs or containers (e.g., Cisco CSR  1000v, vEdge Cloud). + Cloud Instances – SD-WAN routers deployed in public cloud environments such as AWS, Azure, and Google  Cloud."
	},
	{
		"sourceQuestionNumber": 25,
		"id": "ccnp-encor-part6-q25",
		"type": "drag_drop",
		"prompt": "Drag and drop the characteristics from the left onto the corresponding orchestration tool on the right.",
		"items": [
			"Managed hosts pull configuration from the main node",
			"Configuration files are procedural",
			"Uses SSH",
			"Requires an agent to be installed on hosts"
		],
		"choices": ["Puppet", "Ansible"],
		"answer": [0, 1, 1, 0],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true
	},
	{
		"sourceQuestionNumber": 26,
		"id": "ccnp-encor-part6-q26",
		"type": "single",
		"prompt": "What is achieved by this Python script?",
		"options": [
		"It reads the neighbor count from show lldp neighbors into a dictionary list.",
		"It reads the output from show lldp neighbors into an array object.",
		"It displays the Layer 3 neighbors from show lldp neighbors on the terminal screen.",
		"It displays the output from show lldp neighbors into a standard output."
		],
		"answer": 0,
		"explanation": "The script stores the LLDP neighbor rows and the final displayed neighbor count in the d1 dictionary."
	},
	{
		"sourceQuestionNumber": 27,
		"id": "ccnp-encor-part6-q27",
		"type": "single",
		"prompt": "Which language can be used to model configuration and state data?",
		"options": [
		"XML",
		"XDR",
		"YANG",
		"JSON"
		],
		"answer": 2,
		"explanation": "YANG is a data modeling language used to model configuration and state data manipulated by a NETCONF  agent. Reference: https://developer.cisco.com/docs/nso-guides-6.3/the-yang-data-modeling-language/"
	},
	{
		"sourceQuestionNumber": 28,
		"id": "ccnp-encor-part6-q28",
		"type": "single",
		"prompt": "In a Cisco SD-Access network architecture, which access layer cabling design is optimal for the underlay network?",
		"options": [
		"Switches are connected to each upstream distribution and core device",
		"Switches are cross-linked to devices at the same layer and at the upstream and downstream devices",
		"Switches are cross-linked at the same layer and have a single connection to each upstream distribution device",
		"Switches are connected to each upstream distribution device"
		],
		"answer": 3,
		"explanation": "In a Cisco SD-Access architecture, the underlay network provides IP connectivity between network devices.  The optimal access-layer cabling design connects each access switch to each upstream distribution device,  providing redundant paths while maintaining a simple, hierarchical topology. Answer A and answer D are not correct as cross-linking switches at the same layer adds unnecessary  complexity and is not the optimal design Answer B is not correct as we cannot connect switches in access layer directly to core layer while ignoring  distribution layer."
	},
	{
		"sourceQuestionNumber": 29,
		"id": "ccnp-encor-part6-q29",
		"type": "drag_drop",
		"prompt": "Drag and drop the automation characteristics from the left to the corresponding tools on the right.",
		"items": [
			"Uses playbooks and plays",
			"Uses modules and manifests",
			"Uses cookbooks and recipes",
			"Does not require an admin account on the client"
		],
		"choices": ["Ansible", "Chef", "Puppet"],
		"answer": [0, 2, 1, 0],
		"dragDropMode": "items-to-choices",
		"dragDropAllowChoiceReuse": true
	},
	{
		"sourceQuestionNumber": 30,
		"id": "ccnp-encor-part6-q30",
		"type": "single",
		"prompt": "Which action controls the maximum cell size in a high-density wireless environment?",
		"options": [
		"Statically set TX power on access points to max.",
		"Disable low data rates.",
		"Set mandatory data rates.",
		"Decrease TX power on access points."
		],
		"answer": 3,
		"explanation": "In a high-density wireless environment, controlling the maximum cell size is important to: + Prevent excessive co-channel interference + Encourage client roaming to better access points + Optimize airtime utilization By decreasing the transmit (TX) power on access points, we reduce the coverage area (cell size), which helps  manage interference and improve overall network performance."
	},
	{
		"sourceQuestionNumber": 31,
		"id": "ccnp-encor-part6-q31",
		"type": "single",
		"prompt": "Which statement explains why Type 1 hypervisor is considered more efficient than Type 2 hypervisor?",
		"options": [
		"Type 1 hypervisor runs directly on the physical hardware of the host machine without relying on the underlying OS",
		"Type 1 hypervisor is the only type of hypervisor that supports hardware acceleration techniques",
		"Type 1 hypervisor enables other operating systems to run on it",
		"Type 1 hypervisor relies on the existing OS of the host machine to access CPU, memory, storage, and network resources"
		],
		"answer": 0,
		"explanation": "There are two types of hypervisors: type 1 and type 2 hypervisor. In type 1 hypervisor (or native hypervisor), the hypervisor is installed directly on the physical server. Then  instances of an operating system (OS) are installed on the hypervisor. Type 1 hypervisor has direct access to  the hardware resources. Therefore they are more efficient than hosted architectures. Some examples of type  1 hypervisor are VMware vSphere/ESXi, Oracle VM Server, KVM and Microsoft Hyper-V. In contrast to type 1 hypervisor, a type 2 hypervisor (or hosted hypervisor) runs on top of an operating  system and not the physical hardware directly. A big advantage of Type 2 hypervisors is that management  console software is not required. Examples of type 2 hypervisor are VMware Workstation (which can run on  Windows, Mac and Linux) or Microsoft Virtual PC (only runs on Windows)."
	},
	{
		"sourceQuestionNumber": 32,
		"id": "ccnp-encor-part6-q32",
		"type": "multi",
		"prompt": "Authentication for users must first use RADIUS, and fall back to the local database on the router if the RADIUS server is unavailable. Which two configuration sets are needed to achieve this result? (Choose two)",
		"options": [
		"aaa authentication login group2 radius local",
		"aaa authentication login group2 radius enable",
		"line vty 0 4 login authentication group2",
		"aaa authentication login group2 group radius none"
		],
		"answer": [2, 0],
		"explanation": ""
	},
	{
		"sourceQuestionNumber": 33,
		"id": "ccnp-encor-part6-q33",
		"type": "single",
		"prompt": "An engineer must create a script that appends the output of the show process cpu sorted command to a file. Which action completes the configuration?",
		"exhibit": "event snmp oid 1.3.6.1.4.1.9.9.109.1.1.1.1.3 get-type next entry-op gt entry-val 80 poll-interval 5\n!\naction 1.0 cli command \"enable\"\naction 2.0 syslog msg \"high cpu\"\naction 3.0 cli command \"term length 0\"",
		"exhibitLabel": "EEM configuration",
		"options": [
			"action 4.0 publish-event \"show process cpu sorted | append flash:high-cpu-file\"",
			"action 4.0 syslog command \"show process cpu sorted | append flash:high-cpu-file\"",
			"action 4.0 cli command \"show process cpu sorted | append flash:high-cpu-file\"",
			"action 4.0 ens-event \"show process cpu sorted | append flash:high-cpu-file\""
		],
		"answer": 2,
		"explanation": "Use an EEM cli action to run the command and append its output to flash."
	},
	{
		"sourceQuestionNumber": 34,
		"id": "ccnp-encor-part6-q34",
		"type": "single",
		"prompt": "Which tool functions in a push model, supports languages like Python or Ruby, and does not require an agent to be installed per host?",
		"options": [
		"Saltstack",
		"Puppet",
		"Ansible",
		"Chef"
		],
		"answer": 2,
		"explanation": "Ansible uses an agentless architecture to manage network devices. Agentless means that the managed  device does not need any code (agent) to be installed on it. Therefore Ansible uses SSH (NETCONF over SSH  in particular) to “push” changes and extract information to managed devices. Use YAML, Python for device  configuration."
	},
	{
		"sourceQuestionNumber": 35,
		"id": "ccnp-encor-part6-q35",
		"type": "single",
		"prompt": "Which new security enhancement is introduced by deploying a next-generation firewall at the data center in addition to the Internet edge?",
		"options": [
		"DDoS protection",
		"firewall protection of the south-north traffic at the data center",
		"virtual private network for remote access",
		"firewall protection of the east-west traffic at the data center"
		],
		"answer": 3,
		"explanation": "Traditional firewalls focus on north-south traffic (traffic entering or leaving the network). Next-generation  firewall (NGFWs) at the data center help inspect and secure internal traffic, preventing threats from  spreading laterally between servers (east-west traffic)."
	},
	{
		"sourceQuestionNumber": 36,
		"id": "ccnp-encor-part6-q36",
		"type": "single",
		"prompt": "Which feature provides data-plane security for Cisco Catalyst SD-WAN networks?",
		"options": [
		"TLS/DTLS",
		"SSH",
		"IPsec",
		"IPS"
		],
		"answer": 2,
		"explanation": "In SD-WAN, IPsec (Internet Protocol Security) is the primary feature used to secure the data plane. It  ensures that all data traffic passing between SD-WAN devices (such as vEdge routers) is encrypted and  protected."
	},
	{
		"sourceQuestionNumber": 37,
		"id": "ccnp-encor-part6-q37",
		"type": "single",
		"prompt": "Which AP mode allows administrators to generate pcap files to use for troubleshooting?",
		"options": [
		"Sniffer",
		"H-REAP",
		"Local",
		"Monitor"
		],
		"answer": 0,
		"explanation": "Sniffer mode: run as a sniffer and captures and forwards all the packets on a particular channel to a remote  machine where you can use protocol analysis tool (Wireshark, Airopeek, etc) to review the packets and  diagnose issues. Strictly used for troubleshooting purposes."
	},
	{
		"sourceQuestionNumber": 38,
		"id": "ccnp-encor-part6-q38",
		"type": "single",
		"prompt": "At which plane does SD-WAN Validator operate in Cisco SD-WAN solutions?",
		"options": [
		"orchestration plane",
		"management plane",
		"control plane",
		"data plane"
		],
		"answer": 0,
		"explanation": "Orchestration plane (SD-WAN Validator, formerly vBond) assists in securely onboarding the SD-WAN WAN  Edge routers into the SD-WAN overlay. The vBond controller, or orchestrator, authenticates and authorizes  the SD-WAN components onto the network. The vBond orchestrator takes an added responsibility to  distribute the list of vSmart and vManage controller information to the WAN Edge routers. vBond is the only  device in SD-WAN that requires a public IP address as it is the first point of contact and authentication for all  SD-WAN components to join the SD-WAN fabric. All other components need to know the vBond IP or DNS  information."
	},
	{
		"sourceQuestionNumber": 39,
		"id": "ccnp-encor-part6-q39",
		"type": "multi",
		"prompt": "What are two characteristics of Cisco Catalyst SD-WAN? (Choose two)",
		"options": [
		"control plane operates over DTLS/TLS authenticated and secured tunnels",
		"time-consuming configuration and maintenance",
		"unified data plane and control plane",
		"distributed control plane",
		"centralized reachability, security, and application policies"
		],
		"answer": [0, 4],
		"explanation": "Control plane (SD-WAN Controller, formerly vSmart) builds and maintains the network topology and make  decisions on the traffic flows. The Controller disseminates control plane information between WAN Edge  devices, implements control plane policies and distributes data plane policies to network devices for  enforcement. The SD-WAN Controllers communicate to each other and WAN Edge via DTLS Tunnels."
	},
	{
		"sourceQuestionNumber": 40,
		"id": "ccnp-encor-part6-q40",
		"type": "single",
		"prompt": "Which technology is the Cisco SD-Access control plane based on?",
		"options": [
		"IS-IS",
		"Cisco TrustSec",
		"LISP",
		"VXLAN"
		],
		"answer": 2,
		"explanation": "In Cisco SD-Access, the control plane is based on LISP (Locator/ID Separation Protocol). LISP is responsible  for: + Mapping endpoints to locations (network devices) + Enabling mobility within the fabric network + Providing scalable control-plane communication"
	},
	{
		"sourceQuestionNumber": 41,
		"id": "ccnp-encor-part6-q41",
		"type": "single",
		"prompt": "Which characteristic applies to Cisco SD-Access?",
		"options": [
		"It uses VXLAN for the data plane",
		"It uses dynamic routing the discover and provision access switches.",
		"It uses dynamic routing to discover and provision border switches",
		"It uses VXLAN for the control plane"
		],
		"answer": 0,
		"explanation": "In Cisco SD-Access the control plane is based on LISP (Locator/ID Separation Protocol), the data plane is  based on VXLAN (Virtual Extensible LAN) Reference: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html"
	},
	{
		"sourceQuestionNumber": 42,
		"id": "ccnp-encor-part6-q42",
		"type": "single",
		"prompt": "What is the function of the statement “import actions” in this script?",
		"options": [
		"It imports the functions of a third-party module.",
		"It imports the functions that are not available natively in Python.",
		"It imports a Python module",
		"It imports an external reference."
		],
		"answer": 2,
		"explanation": "In Python, use the import keyword to make code in one module available in another."
	},
	{
		"sourceQuestionNumber": 43,
		"id": "ccnp-encor-part6-q43",
		"type": "drag_drop",
		"prompt": "Drag and drop the characteristics of PIM Sparse Mode from the left to the right. Not all options are used.",
		"items": ["Blank 1", "Blank 2", "Blank 3"],
		"choices": [
			"Builds source-based distribution trees",
			"Uses a push model to distribute multicast traffic",
			"Uses a pull model to distribute multicast traffic",
			"Uses prune mechanisms to stop unwanted multicast traffic",
			"Builds shared distribution trees",
			"Requires a rendezvous point to deliver multicast traffic"
		],
		"answer": [2, 4, 5]
	},
	{
		"sourceQuestionNumber": 44,
		"id": "ccnp-encor-part6-q44",
		"type": "single",
		"prompt": "POSTMAN is showing an attempt to retrieve network device information from Cisco Catalyst Center (formerly DNA Center) API. What is the issue?",
		"options": [
		"The JSON payload contains the incorrect UUID",
		"The URI string is incorrect",
		"Authentication has failed",
		"The token has expired"
		],
		"answer": 1,
		"explanation": "We tested with Postman successfully with URI https://sandboxdnac.cisco.com/dna/intent/api/v1/network- device But when changing URI to https://sandboxdnac.cisco.com/dna/intent/api/v1/network-devices (appending the  last letter “s” in “network-devices”) we could reproduce the error in this question: Therefore we can conclude the incorrect URI is the cause of this error. If you want to check by yourself, this is a good tutorial for your reference https://garzum.net/cisco-dna- center-rest-api-calls-with-postman/"
	},
	{
		"sourceQuestionNumber": 45,
		"id": "ccnp-encor-part6-q45",
		"type": "single",
		"prompt": "Which threat is directly addressed by known-malware signature inspection on a next-generation firewall deployed at the data center?",
		"options": [
		"DDoS",
		"DMZ web server vulnerabilities",
		"signature-based malware",
		"zero-day attacks"
		],
		"answer": 2,
		"explanation": "Signature-based malware detection identifies malicious files, programs, or network activity by comparing  them against a database of known malware signatures collected from previously analyzed threats. Reference: https://www.manageengine.com/malware-protection/articles/signature-based-detection.html"
	},
	{
		"sourceQuestionNumber": 46,
		"id": "ccnp-encor-part6-q46",
		"type": "single",
		"prompt": "A network administrator prepares to deploy a new software-defined fabric across campuses. What is needed to ensure success for the overall design?",
		"options": [
		"A point-to-point Layer 3 underlay network with jumbo frames enabled.",
		"A fully meshed Layer 2 topology.",
		"A fully meshed Layer 3 topology.",
		"A point-to-point Layer 2 network with LACP between devices for redundancy."
		],
		"answer": 2,
		"explanation": ""
	},
	{
		"sourceQuestionNumber": 47,
		"id": "ccnp-encor-part6-q47",
		"type": "single",
		"prompt": "Which identifier is required for a VXLAN tunnel endpoint to distinguish a VXLAN segment during encapsulation?",
		"options": [
		"a VXLAN tunnel endpoint identifier",
		"at least one IP for the transit network and one IP for endpoint connectivity",
		"at least one Layer 2 interface and one Layer 3 interface",
		"a VXLAN network identifier"
		],
		"answer": 3,
		"explanation": "A VXLAN Tunnel Endpoint (VTEP) is responsible for encapsulating and de-encapsulating VXLAN traffic. For it  to operate, it requires a VXLAN Network Identifier (VNI), which is used to segment Layer 2 networks over a  Layer 3 infrastructure. Answer A is not correct as VXLAN does not require a specific “identifier” for the tunnel endpoint; it uses IP  addresses for VTEP communication. Answer B is not correct as a VXLAN tunnel can operate entirely over a Layer 3 interface. Answer C is not correct as each VTEP function has two interfaces: One is a switch interface on the local LAN  segment to support local endpoint communication through bridging, and the other is an IP interface to the  transport IP network. -> VTEP only needs one IP address. Reference: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/sw/nx-os/vxlan/configuration/ guide/b_NX-OS_VXLAN_Configuration_Guide/overview.pdf"
	},
	{
		"sourceQuestionNumber": 48,
		"id": "ccnp-encor-part6-q48",
		"type": "single",
		"prompt": "Which protocol is used by SD-WAN Manager to push centralized policies to SD-WAN Controllers?",
		"options": [
		"OMP",
		"TLS",
		"NETCONF",
		"STUN"
		],
		"answer": 2,
		"explanation": "Cisco SD-WAN policies are used to control the packet flow across the overlay fabric. We create policies on  vManage and are pushed via NETCONF either to vSmart (centralized policies) or to vEdges (localized  policies). Note: The vManage name has been changed to SD-WAN Manager, the vSmart name has been changed to  SD-WAN Controller"
	},
	{
		"sourceQuestionNumber": 49,
		"id": "ccnp-encor-part6-q49",
		"type": "single",
		"prompt": "What is a characteristics of a type 1 hypervisor?",
		"options": [
		"It has greater latency than a Type 2 hypervisor.",
		"It runs on top of the host operating system.",
		"It is preferred for supporting nonproduction workloads.",
		"It runs on top of bare metal servers."
		],
		"answer": 3,
		"explanation": "In type 1 hypervisor (or native hypervisor), the hypervisor is installed directly on the physical server (bare  metal). Then instances of an operating system (OS) are installed on the hypervisor. Type 1 hypervisor has  direct access to the hardware resources. Therefore they are more efficient than hosted architectures. Some  examples of type 1 hypervisor are VMware vSphere/ESXi, Oracle VM Server, KVM and Microsoft Hyper-V."
	},
	{
		"sourceQuestionNumber": 50,
		"id": "ccnp-encor-part6-q50",
		"type": "single",
		"prompt": "In a wireless network environment, which measurement compares the received signal to the background noise?",
		"options": [
		"SNR",
		"link power budget",
		"fading",
		"free space path loss"
		],
		"answer": 0,
		"explanation": "SNR is the ratio of received signal power (at wireless client) to the noise power, and its unit of expression is  typically decibels (dB). If your signal power and noise power are already in decibel form, then you can  subtract the noise power from the signal power: SNR = S – N. This is because when you subtract logarithms,  it is the equivalent of dividing normal numbers."
	},
	{
		"sourceQuestionNumber": 51,
		"id": "ccnp-encor-part6-q51",
		"type": "multi",
		"prompt": "What are two of benefits of using VXLAN? (Choose two)",
		"options": [
		"It uses a MAC in IP/TCP encapsulation technique.",
		"It allows multi-tenanted segmentation.",
		"It allows for an unlimited number of segments.",
		"It uses all available Layer 3 paths in the underlying network.",
		"It has fewer devices to manage."
		],
		"answer": [1, 3],
		"explanation": "By using VXLAN, data centers can achieve virtual machine migration, multi-tenant isolation, inter-data centre  connectivity, and enhanced support for cloud service providers. Answer A is not correct as VXLAN significantly expands the number of available segments compared to  traditional VLANs (from 4,096 VLANs to 16 million VNIDs using a 24-bit identifier), but it is not “unlimited.” Answer C is not correct as it is not related to VXLAN. Answer D is not correct as VXLAN uses MAC-in-IP/UDP encapsulation, not TCP. This encapsulation allows  Layer 2 traffic to traverse a Layer 3 network, providing flexibility for extended LANs. Answer E is correct as VXLAN leverages Equal-Cost Multi-Path (ECMP) routing in the underlying Layer 3  network, enabling better load balancing and efficient utilization of all available network paths. This improves  scalability and resilience."
	},
	{
		"sourceQuestionNumber": 52,
		"id": "ccnp-encor-part6-q52",
		"type": "single",
		"prompt": "Which wireless Layer 2 security mode uses SAE between a client device and an AP before a four-way handshake occurs?",
		"options": [
		"WPA3-Personal",
		"WPA3-Enterprise",
		"WPA2-Enterprise",
		"WPA2-Personal"
		],
		"answer": 0,
		"explanation": "Simultaneous Authentication of Equals (SAE) is a key exchange protocol used in WPA3-Personal to replace  Pre-Shared Key (PSK) authentication used in WPA2-Personal."
	},
	{
		"sourceQuestionNumber": 53,
		"id": "ccnp-encor-part6-q53",
		"type": "single",
		"prompt": "A POST/discovery request spawns an asynchronous task. After querying for more information about the task, the Cisco Catalyst Center platform returns the REST API response. What is the status of the discovery task?",
		"options": [
		"restarted",
		"stopped",
		"successful",
		"failed"
		],
		"answer": 2,
		"explanation": "From the first line “Status Code: 202” we can say the request was successful. Note: HTTP status code of 2xx means “Success”, which indicates that the client’s request was accepted  successfully."
	},
	{
		"sourceQuestionNumber": 54,
		"id": "ccnp-encor-part6-q54",
		"type": "single",
		"prompt": "What is the structure of a JSON web token?",
		"options": [
		"three parts separated by dots header payload, and signature",
		"header and payload",
		"payload and signature",
		"three parts separated by dots version header and signature"
		],
		"answer": 0,
		"explanation": "JSON Web Token (JWT) is an open standard (RFC 7519) that defines a compact and self-contained way for  securely transmitting information between parties as a JSON object. This information can be verified and  trusted because it is digitally signed. JWTs can be signed using a secret (with the HMAC algorithm) or a  public/private key pair using RSA or ECDSA. JSON Web Tokens are composed of three parts, separated by a dot (.): Header, Payload, Signature.  Therefore, a JWT typically looks like the following: xxxxx.yyyyy.zzzzz The header typically consists of two parts: the type of the token, which is JWT, and the signing algorithm  being used, such as HMAC SHA256 or RSA. The second part of the token is the payload, which contains the claims. Claims are statements about an  entity (typically, the user) and additional data. To create the signature part you have to take the encoded header, the encoded payload, a secret, the  algorithm specified in the header, and sign that. Reference: https://jwt.io/introduction/"
	},
	{
		"sourceQuestionNumber": 55,
		"id": "ccnp-encor-part6-q55",
		"type": "single",
		"prompt": "Which tunneling technique is used when designing a Cisco SD-Access fabric data plane?",
		"options": [
		"LISP",
		"VRF",
		"VRF Lite",
		"VXLAN"
		],
		"answer": 3,
		"explanation": "The tunneling technology used for the fabric data plane is based on Virtual Extensible LAN (VXLAN). VXLAN  encapsulation is UDP based, meaning that it can be forwarded by any IP-based network (legacy or third  party) and creates the overlay network for the SD-Access fabric. Although LISP is the control plane for the  SD-Access fabric, it does not use LISP data encapsulation for the data plane; instead, it uses VXLAN  encapsulation because it is capable of encapsulating the original Ethernet header to perform MAC-in-IP  encapsulation, while LISP does not. Using VXLAN allows the SD-Access fabric to support Layer 2 and Layer 3  virtual topologies (overlays) and the ability to operate over any IP-based network with built-in network  segmentation (VRF instance/VN) and built-in group-based policy. Reference: CCNP and CCIE Enterprise Core ENCOR 350-401 Official Cert Guide"
	},
	{
		"sourceQuestionNumber": 56,
		"id": "ccnp-encor-part6-q56",
		"type": "single",
		"prompt": "Which feature does the Cisco Catalyst Center (formerly DNA Center) User-Defined Network workflow provide?",
		"options": [
		"automatic segmentation of IoT devices",
		"automatic provisioning of AP devices",
		"interface for AP configuration",
		"replacement of malfunctioning devices"
		],
		"answer": 0,
		"explanation": "The User-Defined Network service provides the following solution: + Easy and secure onboarding of client devices. + Automatic segmentation of client devices that belong to a particular user. + Ability to invite other users to share their devices. Client devices here include home, consumer, and IoT devices on the network, such as printers, speakers,  Apple TV, Google Chromecast, ring doorbells, smart bulbs, and so on. -> Answer B is correct."
	},
	{
		"sourceQuestionNumber": 57,
		"id": "ccnp-encor-part6-q57",
		"type": "single",
		"prompt": "What is the value of the variable list after the code is run?",
		"options": [
		"[1, 2, 10]",
		"[1, 2, 10, 4]",
		"[1, 10, 10, 10]",
		"[1, 2, 3, 10]"
		],
		"answer": 3,
		"explanation": "The first element of an array is at index 0 so list[3] gets the fourth element of the array."
	},
	{
		"sourceQuestionNumber": 58,
		"id": "ccnp-encor-part6-q58",
		"type": "single",
		"prompt": "Which method does Cisco Catalyst Center (formerly Cisco DNA Center) use to discover devices by recursively following neighbor relationships from an initial device?",
		"options": [
		"using CDP with a seed IP address",
		"using SNMP",
		"using ICMP",
		"through a DHCP server"
		],
		"answer": 0,
		"explanation": "The Discovery feature scans the devices in your network and sends the list of discovered devices to  inventory. The Discovery feature also works with the Device Controllability feature to configure the required network  settings on devices, if these settings are not already present on the devices. There are three ways for you to discover devices: + Use Cisco Discovery Protocol (CDP) and provide a seed IP address. + Specify a range of IP addresses. (A maximum range of 4096 devices is supported.) + Use Link Layer Discovery Protocol (LLDP) and provide a seed IP address. Reference: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and- management/dna-center/2-3-3/user_guide/b_cisco_dna_center_ug_2_3_3/ b_cisco_dna_center_ug_2_3_3_chapter_010.html"
	},
	{
		"sourceQuestionNumber": 59,
		"id": "ccnp-encor-part6-q59",
		"type": "single",
		"prompt": "Which task is mandatory when provisioning a device through a site-based plug-and-play workflow in Cisco Catalyst Center?",
		"options": [
		"golden image upgrade",
		"slack serial number assignment",
		"template configuration application",
		"site assignment"
		],
		"answer": 3,
		"explanation": "Plug and Play provisioning provides a way to automatically and remotely provision and onboard new network  devices with minimal network administrator and field personnel involvement. Using Plug and Play provisioning, you can do the following: – Provision devices by assigning a site, deploying site settings, installing a device software image, and  applying a custom onboarding configuration. … Reference: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and- management/dna-center/2-3-5/user_guide/b_cisco_dna_center_ug_2_3_5/m_onboard-and-provision- devices-with-plug-and-play.html"
	},
	{
		"sourceQuestionNumber": 60,
		"id": "ccnp-encor-part6-q60",
		"type": "single",
		"prompt": "With IGMPv2, which multicast group address does the IGMP querier use to send query messages to all hosts on the LAN?",
		"options": [
		"239.0.0.1",
		"224.0.0.2",
		"239.0.0.2",
		"224.0.0.1"
		],
		"answer": 3,
		"explanation": "Query messages are used to elect the IGMP querier as follows: 1. When IGMPv2 devices start, they each multicast a general query message to the all-systems group  address of 224.0.0.1 with their interface address in the source IP address field of the message. 2. When an IGMPv2 device receives a general query message, the device compares the source IP address in  the message with its own interface address. The device with the lowest IP address on the subnet is elected  the IGMP querier. 3. All devices (excluding the querier) start the query timer, which is reset whenever a general query message  is received from the IGMP querier. If the query timer expires, it is assumed that the IGMP querier has gone  down, and the election process is performed again to elect a new IGMP querier. Reference: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst3750x_3560x/software/release/15- 2_2_e/multicast/configuration_guide/b_mc_1522e_3750x_3560x_cg/ b_ipmc_3750x_3560x_chapter_01000.html"
	},
	{
		"sourceQuestionNumber": 61,
		"id": "ccnp-encor-part6-q61",
		"type": "multi",
		"prompt": "Which two namespaces does the LISP network architecture and protocol use? (Choose two)",
		"options": [
		"VTEP",
		"EID",
		"TLOC",
		"DNS",
		"RLOC"
		],
		"answer": [4, 1],
		"explanation": "Locator ID Separation Protocol (LISP) is a network architecture and protocol that implements the use of two  namespaces instead of a single IP address: + Endpoint identifiers (EIDs)—assigned to end hosts. + Routing locators (RLOCs)—assigned to devices (primarily routers) that make up the global routing system. Reference: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_lisp/configuration/xe-3s/irl-xe-3s- book/irl-overview.html"
	},
	{
		"sourceQuestionNumber": 62,
		"id": "ccnp-encor-part6-q62",
		"type": "drag_drop",
		"prompt": "Drag and drop the Cisco Catalyst Center (formerly DNA Center) southbound API characteristics from the left to the right. Not all options are used.",
		"items": ["Blank 1", "Blank 2", "Blank 3"],
		"choices": [
			"Uses XML exclusively",
			"Multivendor focus",
			"Uses JSON exclusively",
			"Referred to as Intent API",
			"Supports NETCONF, SSH, SNMP, and others",
			"Extendable by device packages"
		],
		"answer": [1, 4, 5]
	},
	{
		"sourceQuestionNumber": 63,
		"id": "ccnp-encor-part6-q63",
		"type": "single",
		"prompt": "What is the function of an intermediate node in a Cisco SD-Access fabric?",
		"options": [
		"to encapsulate and de-encapsulate packets with a VXLAN header",
		"to provide an entry and exit point between the fabric and external resources",
		"to provide reachability between fabric clients and nonfabric clients on the same subnet",
		"to route packets within the fabric based on the Layer 3 information in the header"
		],
		"answer": 3,
		"explanation": "In an SD-Access fabric, intermediate nodes are part of the Layer 3 network (underlay) that facilitates  connectivity between border and edge nodes, routing IP traffic within the fabric without VXLAN encapsulation  or decapsulation. Note: The SD-Access fabric is composed of four types of nodes: the border node; the edge node; the control plane  node; and the intermediate nodes. The border node and control plane nodes are the equivalents of the core; the intermediate nodes are the  equivalent of the distribution layer; and the edge nodes are the equivalent to the access layer."
	},
	{
		"sourceQuestionNumber": 64,
		"id": "ccnp-encor-part6-q64",
		"type": "single",
		"prompt": "Which feature allows HSRP to failover from the active route processor to the standby route processor without loss of data or path change?",
		"options": [
		"HSRP tracking",
		"stateful switchover",
		"IP SLA tracking",
		"preemption"
		],
		"answer": 1,
		"explanation": "Stateful Switchover (SSO) ensures that when a failover occurs between route processors, the transition  happens seamlessly without loss of data or a change in the forwarding path. In HSRP, SSO works with  Nonstop Forwarding (NSF) to keep the control plane and forwarding plane synchronized."
	},
	{
		"sourceQuestionNumber": 65,
		"id": "ccnp-encor-part6-q65",
		"type": "single",
		"prompt": "Which design principle states that a user has no access by default to any resource, and unless a resource is explicitly granted, it should be denied?",
		"options": [
		"least privilege",
		"economy of mechanism",
		"fail-safe defaults",
		"complete mediation"
		],
		"answer": 2,
		"explanation": "The Principle of Fail-Safe Defaults states that, unless a subject is given explicit access to an object, it should  be denied access to that object. Note: By the principle of least privilege, that administrator should only be able to access the subjects and  objects involved in mail queueing and delivery. As we saw, this minimizes the threats if that administrator’s  account is compromised. The mail system can be damaged or destroyed, but nothing else can be. Reference: https://us-cert.cisa.gov/bsi/articles/knowledge/principles/failing-securely"
	},
	{
		"sourceQuestionNumber": 66,
		"id": "ccnp-encor-part6-q66",
		"type": "single",
		"prompt": "What is a benefit of implementing stateful switchover?",
		"options": [
		"modularity",
		"flexibility",
		"scalability",
		"resiliency"
		],
		"answer": 3,
		"explanation": "Stateful switchover (SSO) establishes one of the supervisor engines as active while the other supervisor  engine is designated as standby, and then SSO synchronizes information between them. A switchover from  the active to the redundant supervisor engine occurs when the active supervisor engine fails, or is removed  from the switch, or is manually shut down for maintenance. SSO is a high-availability feature used in Cisco networking devices to provide resiliency by ensuring seamless  failover between redundant supervisor engines or controllers."
	},
	{
		"sourceQuestionNumber": 67,
		"id": "ccnp-encor-part6-q67",
		"type": "single",
		"prompt": "Which framework is used for third-party authorization?",
		"options": [
		"custom tokens",
		"API keys",
		"SOAP",
		"OAuth"
		],
		"answer": 3,
		"explanation": "OAuth (Open Authorization) is a widely used framework for third-party authorization. It allows users to grant  applications limited access to their resources without sharing credentials. Answer A is not correct as API keys are used for authentication, but not a full framework for third-party  authorization. Answer B is not correct as some applications implement their own token systems, but they are not a  framework. Answer D is not correct as SOAP is a protocol for web services, not an authorization framework."
	},
	{
		"sourceQuestionNumber": 68,
		"id": "ccnp-encor-part6-q68",
		"type": "single",
		"prompt": "Which characteristic applies to the endpoint security aspect of the Cisco Threat Defense architecture?",
		"options": [
		"outbound URL analysis and data transfer controls",
		"cloud-based analysis of threats",
		"user context analysis",
		"detect and block ransomware in email attachments"
		],
		"answer": 0,
		"explanation": "The goal of the Cyber Threat Defense solution is to introduce a design and architecture that can help  facilitate the discovery, containment, and remediation of threats once they have penetrated into the network  interior. Cisco Cyber Threat Defense version 2.0 makes use of several solutions to accomplish its objectives: .. * Content Security Appliances and Services – Cisco Web Security Appliance (WSA) and Cloud Web Security (CWS) – Dynamic threat control for web traffic – Outbound URL analysis and data transfer controls -> Answer A is correct. – Detection of suspicious web activity – Cisco Email Security Appliance (ESA) – Dynamic threat control for email traffic – Detection of suspicious email activity * Cisco Identity Services Engine (ISE) – User and device identity integration with Lancope StealthWatch – Remediation policy actions using pxGrid Reference: https://www.cisco.com/c/dam/en/us/td/docs/security/network_security/ctd/ctd2-0/ design_guides/ctd_2-0_cvd_guide_jul15.pdf Note: There is another version of this question with two correct answers but if we have to choose one then  answer A is the best choice."
	},
	{
		"sourceQuestionNumber": 69,
		"id": "ccnp-encor-part6-q69",
		"type": "single",
		"prompt": "Which technology is the Cisco SD-Access control plane based on?",
		"options": [
		"CTS",
		"VRF",
		"LISP",
		"SGT"
		],
		"answer": 2,
		"explanation": "In Cisco SD-Access, the control plane is based on LISP (Locator/ID Separation Protocol). LISP is responsible  for: + Mapping endpoints to locations (network devices) + Enabling mobility within the fabric network + Providing scalable control-plane communication"
	},
	{
		"sourceQuestionNumber": 70,
		"id": "ccnp-encor-part6-q70",
		"type": "single",
		"prompt": "In a three-tier hierarchical campus network design, which action is a design best-practice for the core layer?",
		"options": [
		"provide advanced network security features such as 802. IX, DHCP snooping, VACLs, and port security",
		"provide redundant Layer 3 point-to-point links between the core devices for more predictable and faster convergence",
		"provide redundant aggregation for access layer devices and first-hop redundancy protocols such as VRRP",
		"provide QoS prioritization services such as marking, queueing, and classification for critical network traffic"
		],
		"answer": 1,
		"explanation": "The core should be highly available and redundant. The core aggregates the traffic from all the distribution  layer devices, so it must be capable of forwarding large amounts of data quickly. Considerations at the core layer include – Providing high-speed switching (i.e., fast transport) – Providing reliability and fault tolerance – Scaling by using faster, and not more, equipment – Avoiding CPU-intensive packet manipulation caused by security, inspection, quality of service (QoS)  classification, or other processes Reference: https://www.ciscopress.com/articles/article.asp?p=2202410&seqNum=4"
	},
	{
		"sourceQuestionNumber": 71,
		"id": "ccnp-encor-part6-q71",
		"type": "single",
		"prompt": "In a Cisco SD-Access wireless architecture, which device manages endpoint ID to Edge Node bindings?",
		"options": [
		"fabric wireless controller",
		"fabric border node",
		"fabric control plane node",
		"fabric edge node"
		],
		"answer": 2,
		"explanation": "SD-Access Wireless Architecture Control Plane Node –A Closer Look Fabric Control-Plane Node is based on a LISP Map Server / Resolver Runs the LISP Endpoint ID Database to provide overlay reachability information + A simple Host Database, that tracks Endpoint ID to Edge Node bindings (RLOCs) + Host Database supports multiple types of Endpoint ID (EID), such as IPv4 /32, IPv6 /128* or MAC/48 + Receives prefix registrations from Edge Nodes for wired clients, and from Fabric mode WLCs for wireless  clients + Resolves lookup requests from FE to locate Endpoints + Updates Fabric Edge nodes, Border nodes with wireless client mobility and RLOC information Reference: https://www.ciscolive.com/c/dam/r/ciscolive/latam/docs/2018/pdf/BRKEWN-2020.pdf"
	},
	{
		"sourceQuestionNumber": 72,
		"id": "ccnp-encor-part6-q72",
		"type": "multi",
		"prompt": "An engineer must adjust the configuration so that Router A becomes the active router. Which commands should be applied to router A? (Choose two)",
		"options": [
		"vrrp 1 timers advertise 1",
		"vrrp 1 ip 10.1.0.11",
		"ip address 10.1.0.11 255.0.0.0",
		"vrrp 1 priority 120",
		"vrrp 1 priority 90"
		],
		"answer": [1, 3],
		"explanation": "Router A must use Router B's virtual IP address and a higher VRRP priority so Router A becomes active."
	},
	{
		"sourceQuestionNumber": 73,
		"id": "ccnp-encor-part6-q73",
		"type": "multi",
		"prompt": "Which two nodes comprise a collapsed core in a two-tier Cisco SD-Access design? (Choose two)",
		"options": [
		"edge nodes",
		"border nodes",
		"core nodes",
		"distribution nodes",
		"extended nodes"
		],
		"answer": [1, 0],
		"explanation": "The physical network is usually a two-tier collapsed core/distribution with an access layer servicing several  wiring closets. Rather than colocating all roles in one device, the Very Small Site Reference Model provides  added resiliency and redundancy along with a larger number of endpoints by separating the edge node role  onto dedicated devices in the access layer. The border and control plane node are colocated in the collapsed  core layer. -> Answer A is correct. Reference: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html But there are no “control plane node” answer in this question, so maybe “edge nodes” is the best choice left. Note: Border nodes handle traffic entering and exiting the fabric. They connect the SD-Access fabric to external  networks or services (e.g., the Internet, data center, or WAN). Edge nodes connect end-user devices (such as PCs, phones, and IoT devices) to the SD-Access fabric."
	},
	{
		"sourceQuestionNumber": 74,
		"id": "ccnp-encor-part6-q74",
		"type": "single",
		"prompt": "How is a data modeling language used?",
		"options": [
		"To represent finite and well-defined network elements that cannot be changed",
		"To model the flows of unstructured data within the infrastructure",
		"To enable data to be easily structured, grouped validated, and replicated",
		"To provide human readability to scripting languages"
		],
		"answer": 2,
		"explanation": "Customer needs are fast evolving. Typically, a network center is a heterogenous mix of various devices at  multiple layers of the network. Bulk and automatic configurations need to be accomplished. CLI scraping is  not flexible and optimal. Re-writing scripts many times, even for small configuration changes is cumbersome.  Bulk configuration changes through CLIs are error-prone and may cause system issues. The solution lies in  using data models-a programmatic and standards-based way of writing configurations to any network device,  replacing the process of manual configuration. Data models are written in a standard, industry-defined  language. Although configurations using CLIs are easier (more human-friendly), automating the configuration  using data models results in scalability."
	},
	{
		"sourceQuestionNumber": 75,
		"id": "ccnp-encor-part6-q75",
		"type": "multi",
		"prompt": "Which two characteristics apply to Type 1 hypervisors? (Choose two)",
		"options": [
		"They provide a platform for running guest operating systems.",
		"They are widely available to license for free.",
		"They provide a platform for running bare metal operating systems.",
		"They can be used to create and manage virtual storage",
		"They are a software layer that runs on top of a virtual server."
		],
		"answer": [3, 0],
		"explanation": "Answer A is not correct as although some Type 1 hypervisors are open-source and free, enterprise-grade  Type 1 hypervisors like VMware ESXi and Microsoft Hyper-V require licensing. Answer B is not correct as there is no concept of “bare metal operating systems”. Answer C is correct as Type 1 hypervisors support and manage virtual storage, allowing VMs to access  storage resources efficiently. Answer D is not correct as Type 1 hypervisor is a software layer that runs on top of a physical server (bare  metal), not “on top of a virtual server”. A Type 1 hypervisor, or bare-metal hypervisor, can create VMs, which can run guest OSes. -> Answer E is  correct."
	},
	{
		"sourceQuestionNumber": 76,
		"id": "ccnp-encor-part6-q76",
		"type": "single",
		"prompt": "What does the statement print(format(0.08, ‘.0%’)) display?",
		"options": [
		"80%",
		"8.8%",
		"08%",
		"8%"
		],
		"answer": 3,
		"explanation": "The % format specifier converts a number into a percentage by multiplying it by 100 and appending a %  symbol. The .0 part indicates no decimal places should be shown. + The value 0.08 is multiplied by 100 to convert it into a percentage: 0.08 * 100 = 8 + Since .0 specifies no decimal places, it rounds the result to an integer: 8 + Finally, a % sign is appended."
	},
	{
		"sourceQuestionNumber": 77,
		"id": "ccnp-encor-part6-q77",
		"type": "drag_drop",
		"prompt": "Drag and drop the snippets into the RESTCONF request to form the request that returns this response. Not all options are used.",
		"exhibit": "{\n  \"Cisco-IOS-XE-native:GigabitEthernet\": {\n    \"name\": \"1\",\n    \"vrf\": { \"forwarding\": \"MANAGEMENT\" },\n    \"ip\": { \"address\": { \"primary\": { \"address\": \"10.0.0.151\", \"mask\": \"255.255.255.0\" } } },\n    \"mop\": { \"enabled\": false },\n    \"Cisco-IOS-XE-ethernet:negotiation\": { \"auto\": true }\n  }\n}",
		"exhibitLabel": "RESTCONF response",
		"items": ["URL path", "HTTP verb", "Accept header"],
		"choices": ["POST", "PUT", "Accept", "GET", "Cisco-IOS-XE", "interface/GigabitEthernet/1/"],
		"answer": [5, 3, 2]
	},
	{
		"sourceQuestionNumber": 78,
		"id": "ccnp-encor-part6-q78",
		"type": "single",
		"prompt": "What is the primary responsibility of the SD-WAN Validator?",
		"options": [
		"to facilitate start-up by performing authentication and authorization of all elements into the network",
		"to provide centralized management and provisioning of all elements into the network",
		"to configure NAT communication on WAN Edge routers",
		"to provide configuration synchronization of an WAN Edge devices"
		],
		"answer": 0,
		"explanation": "In the Cisco SD-WAN architecture, the SD-WAN Validator (formerly vBond Orchestrator) is responsible for: + Authenticating and authorizing all SD-WAN components (vSmart, vManage, and WAN Edge routers). + Establishing secure control connections between devices. + Facilitating NAT traversal for WAN Edge devices behind NAT."
	}
];
