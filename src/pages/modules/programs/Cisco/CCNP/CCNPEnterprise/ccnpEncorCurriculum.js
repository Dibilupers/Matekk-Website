export const CCNP_ENCOR_CURRICULUM = [
	{
		number: "1.0",
		title: "Architecture",
		description: "Explore enterprise design principles, SD-WAN architecture, and the role of control and data planes.",
		tutorials: [
			{ number: "1.2", title: "SD-WAN Architecture Overview", source: "certprepare.com", summary: "Review the components and architecture of Cisco SD-WAN.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/sd-wan-architecture-overview" },
		],
	},
	{
		number: "2.0",
		title: "Virtualization",
		description: "Understand overlay networks, tunneling, and virtualization technologies used in enterprise networks.",
		tutorials: [
			{ number: "2.1", title: "GRE Tunnel Tutorial", summary: "Learn how Generic Routing Encapsulation carries network traffic through an IP network.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/gre-tunnel-tutorial" },
			{ number: "2.2", title: "LISP Tutorial", summary: "Explore the Locator/ID Separation Protocol and its mapping system.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/lisp-tutorial" },
			{ number: "2.3", title: "VXLAN Tutorial", summary: "Understand VXLAN overlays and Layer 2 extension across a Layer 3 fabric.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/vxlan-tutorial" },
			{ number: "2.4", title: "Hypervisor Type 1 and 2 Tutorial", summary: "Compare bare-metal and hosted hypervisors and their networking roles.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/hypervisor-type-1-and-2" },
		],
	},
	{
		number: "3.0",
		title: "Infrastructure",
		description: "Build and troubleshoot enterprise infrastructure across routing, switching, and network services.",
		tutorials: [
			{ number: "3.1", title: "Point-to-Point Protocol (PPP) Tutorial", summary: "Review PPP operation, link establishment, and authentication.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/point-to-point-protocol-ppp-tutorial" },
			{ number: "3.2", title: "Gateway Load Balancing Protocol (GLBP) Tutorial", summary: "Learn how GLBP combines gateway redundancy with load balancing.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/gateway-load-balancing-protocol-glbp-tutorial" },
			{ number: "3.3", title: "Border Gateway Protocol (BGP) Tutorial", summary: "Explore BGP neighbors, attributes, and path selection.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/border-gateway-protocol-bgp-tutorial" },
			{ number: "3.4", title: "OSPF LSA Types Tutorial", summary: "Identify OSPF link-state advertisements and the information each carries.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/ospf-lsa-types-tutorial" },
			{ number: "3.5", title: "Network Address Translation (NAT) Tutorial", source: "9tut.com", summary: "Review address translation and common NAT configurations.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/network-address-translation-nat-tutorial" },
			{ number: "3.6", title: "Network Time Protocol (NTP) Tutorial", source: "9tut.com", summary: "Learn how NTP synchronizes clocks across network devices.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/network-time-protocol-ntp-tutorial" },
			{ number: "3.7", title: "Hot Standby Router Protocol (HSRP) Tutorial", source: "9tut.com", summary: "Understand active and standby gateway operation with HSRP.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/hot-standby-router-protocol-hsrp-tutorial" },
			{ number: "3.8", title: "EtherChannel Tutorial", source: "9tut.com", summary: "Bundle physical links for increased bandwidth and link resiliency.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/etherchannel-tutorial" },
		],
	},
	{
		number: "4.0",
		title: "Network Assurance",
		description: "Monitor, measure, and troubleshoot enterprise networks using telemetry, automation interfaces, and diagnostic tools.",
		tutorials: [
			{ number: "4.1", title: "NETCONF Tutorial", summary: "Explore NETCONF operations and structured network-device management.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/netconf-tutorial" },
			{ number: "4.2", title: "Configure a CSR1000v with Postman and RESTCONF", summary: "Import the IOS-XE collection, configure Postman, and send RESTCONF GET, POST, and DELETE requests to an authorized sandbox.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/restconf-tutorial" },
			{ number: "4.3", title: "NetFlow Tutorial", summary: "Learn how Flexible NetFlow records, exporters, and monitors reveal network traffic and utilization.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/netflow-tutorial" },
			{ number: "4.4", title: "Simple Network Management Protocol (SNMP) Tutorial", summary: "Explore SNMP managers, agents, MIB objects, polling, notifications, and SNMPv3 security.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/snmp-tutorial" },
			{ number: "4.5", title: "Syslog Tutorial", summary: "Learn syslog destinations, message structure, severity levels, facilities, and centralized logging.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/syslog-tutorial" },
		],
	},
	{
		number: "5.0",
		title: "Security",
		description: "Apply access controls and infrastructure protections to secure enterprise devices and traffic.",
		tutorials: [
			{ number: "5.1", title: "Access List Tutorial", summary: "Learn standard, extended, and named IPv4 ACLs, wildcard masks, rule order, and interface placement.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/access-list-tutorial" },
			{ number: "5.2", title: "Control Plane Policing (CoPP) Tutorial", summary: "Learn how MQC classifies, polices, and verifies control-plane traffic while protecting the route processor.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/copp-tutorial" },
			{ number: "5.3", title: "AAA, TACACS+ and RADIUS Tutorial", summary: "Learn authentication, authorization, accounting, RADIUS, TACACS+, method lists, and fallback behavior.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/aaa-tacacs-radius-tutorial" },
			{ number: "5.4", title: "Media Access Control Security (MACsec) Tutorial", summary: "Learn MACsec hop-by-hop Ethernet protection, SecTAG/ICV frame handling, MKA key agreement, and PSK configuration.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/macsec-tutorial" },
		],
	},
	{
		number: "6.0",
		title: "Automation",
		description: "Use Python, APIs, data formats, and event-driven tools to automate enterprise network operations.",
		tutorials: [
			{ number: "6.1", title: "Connect Python to GNS3 for Automation in Windows 10", summary: "Set up a Python workflow to interact with a GNS3 lab.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/connect-python-to-gns3" },
			{ number: "6.2", title: "Python for ENCOR", summary: "Use Python dictionaries and the json module to serialize data and work with JSON files.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/python-for-encor" },
			{ number: "6.3", title: "Embedded Event Manager (EEM) Tutorial", summary: "Use EEM applets, CLI events, syslog, synchronous command control, and IP SLA triggers.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/embedded-event-manager-eem" },
			{ number: "6.4", title: "REST API Tutorial", summary: "Review REST principles, HTTP methods, CRUD operations, request bodies, and response codes.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/rest-api-tutorial" },
			{ number: "6.5", title: "Puppet Tutorial", summary: "Study Puppet architecture, manifests, modules, catalogs, agents, and configuration workflows.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/puppet-tutorial" },
			{ number: "6.6", title: "Chef Tutorial", summary: "Learn Chef infrastructure automation with workstations, cookbooks, recipes, and managed nodes.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/chef-tutorial" },
			{ number: "6.7", title: "Ansible Tutorial", summary: "Explore agentless automation, inventories, playbooks, tasks, modules, and Cisco IOS examples.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/ansible-tutorial" },
			{ number: "6.8", title: "JSON Tutorial", summary: "Review JSON syntax, objects, arrays, and parsing JSON data with Python.", path: "/modules/programs/ccnp/enterprise/knowledge-hub/json-tutorial" },
		],
	},
];
