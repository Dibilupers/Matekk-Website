// CCNA composite question set (85 questions) used in the Medium Exam.
// Network topologies and WLC settings panels are rendered natively; mixed CLI exhibits stay as pictures.
// Answer keys were worked out from the question content (not supplied in the source).
import {
	CCNA_RECREATED_CANDIDATE_EXHIBIT_BANK_IDS_BY_LEGACY_INDEX,
	CCNA_RECREATED_CANDIDATE_EXHIBITS,
	CCNA_TOPOLOGY_EXHIBIT_RECREATIONS,
} from "./ccnaRecreatedCandidateExhibits.js";
import { splitPromptExhibit } from "../../../../../utils/splitPromptExhibit.js";
import { parseFormattedOptions } from "./ccnaExamQuestionFormatting.js";
import {
	getCcnaExhibitImageByBankId,
	getCcnaExhibitImageByLegacyIndex,
	getCcnaLegacyIndexByBankId,
} from "../../../../../utils/ccnaExhibitImages.js";
import pcIpConfig963ExhibitImg from "../../../../../assets/ccna-exam/ccna-question-963-ipconfig-exhibit.png";
import hostA1114ExhibitImg from "../../../../../assets/ccna-exam/ccna-question-1114-host-a-exhibit.png";
import wlcWpa2Aes1170ExhibitImg from "../../../../../assets/ccna-exam/ccna-question-1170-wlc-wpa2-aes.jpg";
import workstationServerFqdn1232ExhibitImg from "../../../../../assets/ccna-exam/ccna-question-924-workstation-server-fqdn.jpg";
import patVlan341ExhibitImg from "../../../../../assets/ccna-exam/ccna-question-341-pat-vlan.webp";
import sw11Vlan340ExhibitImg from "../../../../../assets/ccna-exam/ccna-question-340-sw11-vlan.jpg";
import { CCNA_LEGACY_QUESTIONS } from "./ccnaLegacyQuestions.js";

const normalizeExhibitLookupPrompt = (prompt) => {
	const split = splitPromptExhibit(String(prompt ?? ""));
	return String(split.prompt ?? prompt ?? "")
		.replace(/(?:â€“|â€”|–|—)/g, "-")
		.replace(/[“”]/g, '"')
		.replace(/[‘’]/g, "'")
		.replace(/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\.?\s*/i, "")
		.replace(/\s+/g, " ")
		.trim()
		.toLowerCase();
};

const normalizeLegacyQuestionPrompt = (prompt) => String(prompt ?? "")
	.replace(/(?:â€“|â€”|–|—)/g, "-")
	.replace(/[“”]/g, '"')
	.replace(/[‘’]/g, "'")
	.replace(/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\.?\s*/i, "")
	.replace(/\s+/g, " ")
	.trim()
	.toLowerCase();

const normalizeExhibitLookupOptions = (options) => Array.isArray(options)
	? options.map((option) => String(option ?? "").replace(/\s+/g, " ").trim().toLowerCase()).sort().join("\u001f")
	: "";

const LEGACY_EXHIBIT_PROMPT_MATCHES = new Map();
const LEGACY_QUESTION_PROMPT_PREFIX_MATCHES = new Map();
for (const legacyQuestion of CCNA_LEGACY_QUESTIONS) {
	const key = normalizeExhibitLookupPrompt(legacyQuestion.prompt);
	const sourceKey = normalizeLegacyQuestionPrompt(legacyQuestion.prompt);
	if (!key || !sourceKey) continue;
	const match = {
		legacyIndex: legacyQuestion.legacyIndex,
		options: normalizeExhibitLookupOptions(legacyQuestion.options),
		prompt: sourceKey,
	};
	const prefix = sourceKey.slice(0, 64);
	const prefixMatches = LEGACY_QUESTION_PROMPT_PREFIX_MATCHES.get(prefix) ?? [];
	prefixMatches.push(match);
	LEGACY_QUESTION_PROMPT_PREFIX_MATCHES.set(prefix, prefixMatches);
	if (/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\b/i.test(legacyQuestion.prompt ?? "")) {
		const exhibitMatches = LEGACY_EXHIBIT_PROMPT_MATCHES.get(key) ?? [];
		exhibitMatches.push(match);
		LEGACY_EXHIBIT_PROMPT_MATCHES.set(key, exhibitMatches);
	}
}

function findLegacyExhibitIndex(question) {
	const rawPrompt = String(question?.prompt ?? "");
	const hasExhibitLeadIn = /^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\b/i.test(rawPrompt);
	const normalizedPrompt = normalizeExhibitLookupPrompt(rawPrompt);
	if (normalizedPrompt.length < 64) return undefined;
	const prefix = normalizedPrompt.slice(0, 64);
	const prefixMatches = LEGACY_QUESTION_PROMPT_PREFIX_MATCHES.get(prefix) ?? [];
	const partialMatches = prefixMatches.filter((match) => match.prompt.includes(normalizedPrompt));
	const exactExhibitMatches = hasExhibitLeadIn
		? LEGACY_EXHIBIT_PROMPT_MATCHES.get(normalizedPrompt) ?? []
		: [];
	const matches = partialMatches.length ? partialMatches : exactExhibitMatches;
	if (!matches.length) return undefined;
	if (matches.length === 1) return matches[0].legacyIndex;
	const optionKey = normalizeExhibitLookupOptions(question.options);
	const optionMatches = optionKey ? matches.filter((match) => match.options === optionKey) : [];
	return optionMatches.length === 1 ? optionMatches[0].legacyIndex : undefined;
}

const ex = (exhibit) => (exhibit && typeof exhibit === "object"
	? {
		...(exhibit.image ? { exhibitImage: exhibit.image } : {}),
		...(exhibit.diagram ? { exhibitDiagram: exhibit.diagram } : {}),
		...(exhibit.text ? { exhibit: exhibit.text } : {}),
	}
	: { exhibit });
const one = (prompt, options, answer, explanation, exhibit) => ({ prompt, ...ex(exhibit), options, answer, explanation });
const two = (prompt, options, answer, explanation, exhibit) => ({ type: "multi", prompt, ...ex(exhibit), options, answer, explanation });
const match = (prompt, items, choices, answer, explanation, exhibit) => ({ type: "match", prompt, ...ex(exhibit), items, choices, answer, explanation });
const siteExhibit = (diagram, text) => ({ diagram, text });

const AAA = ["Accounting", "Authentication", "Authorization"];
export const CCNA_COMPOSITE_SET_QUESTIONS = [
	// ---------------- Set A ----------------
	one("Which statement about the Cisco ACI fabric is most accurate?", [
		"The spine switch rewrites the EPG from ingress to egress when it performs the forwarding proxy function",
		"The fabric header carries the EPG from the egress to the ingress leaf switch.",
		"An APIC is a cluster of at least three APIC controllers, providing a single point of management without a single point of failure.",
		"The APIC is able to enforce security by inserting itself into the data path.",
	], 2, "The APIC is deployed as a cluster of at least three controllers: one point of management with no single point of failure. The APIC is not in the data path, and the EPG travels from the ingress leaf to the egress leaf."),

	match("Match each IPv6 address with its address type.", [
		"2000:93f3:caf1:ec6e:d653:68b7:0fd1:1",
		"fe80:8ce3:4cd2:27ff:5cdb:77f8:72fb:7",
		"ff00:04cd:fa3e:a298:a1a3:0047:aad2:12",
		"fc00:c7cb:1f00:1c32:39bf:a19b:48cc:3",
	], ["Global unicast", "Unique Local", "Link-Local unicast", "Multicast"], [0, 2, 3, 1],
	"2000::/3 is global unicast, FE80::/10 is link-local, FF00::/8 is multicast, and FC00::/7 is unique local."),

	one("IPv6 is being implemented within the enterprise. The command ipv6 unicast-routing is configured. Interface Gig0/0 on R1 must be configured to provide a dynamic assignment using the assigned IPv6 block. Which command accomplishes this task?", [
		"ipv6 address 2001:DB8:FFFF:FCF3::/64 eui-64",
		"ipv6 address 2001:DB8:FFFF:FCF3::/64 link-local",
		"ipv6 address 2001:0B8:FFFF:FCF3::1/64",
		"ipv6 address autoconfig 2001:DB8:FFFF:FCF2::/64",
	], 0, "EUI-64 builds the interface ID automatically from the MAC address within the assigned 2001:db8:ffff:fcf3::/64 block. Option C has a typo in the prefix (0B8) and D uses the wrong block.",
	siteExhibit("ipv6-block-r1-r2")),

	one("The entire contents of the MAC address table are shown. Sales-4 sends a data frame to Sales-1. What does the switch do as it receives the frame from Sales-4?", [
		"Map the Layer 2 MAC address to the Layer 3 IP address and forward the frame",
		"Insert the source MAC address and port into the forwarding table and forward the frame to Sales-1",
		"Perform a lookup in the MAC address table and discard the frame due to a missing entry",
		"Flood the frame out of all ports except on the port where Sales-1 is connected",
	], 1, "Sales-4's MAC is not in the table, so the switch learns it (source MAC + port Gi1/0/4). Sales-1's MAC is already known on Gi1/0/1, so the frame is forwarded only there.",
	siteExhibit("sales-vlan10", `Sales-SW#show mac-address-table
VLAN  MAC Address       Type     Port
10    000c.8590.bb7d    DYNAMIC  Gi1/0/1
10    3190.3456.9d3d    DYNAMIC  Gi1/0/2
10    00d0.d323.d343    DYNAMIC  Gi1/0/3`)),

	one("A network engineer started to configure two directly-connected routers as shown. Which command sequence must the engineer configure on R2 so that the two routers become OSPF neighbors?", [
		"interface GigabitEthernet0/1\n ip ospf 1 area 1",
		"router ospf 1\n network 192.168.12.0 0.0.0.127 area 0",
		"router ospf 1\n network 192.168.12.1 0.0.0.0 area 1",
		"interface GigabitEthernet0/1\n ip ospf 1 area 0",
	], 0, "R1 runs OSPF on this link in area 1, so R2's interface must also be in area 1. Option C would match R1's address (.1), not R2's (.2).",
	`R1
interface GigabitEthernet0/1
 ip address 192.168.12.1 255.255.255.128
 no shutdown
router ospf 1
 network 192.168.12.1 0.0.0.0 area 1

R2
interface GigabitEthernet0/1
 ip address 192.168.12.2 255.255.255.128
 no shutdown`),

	two("Which two protocols are used by an administrator for authentication and configuration on access points? (Choose two)", ["RADIUS", "802.1Q", "TACACS+", "802.1x", "Kerberos"], [0, 2],
		"RADIUS and TACACS+ are the AAA protocols used to authenticate administrators managing network devices such as access points."),

	one("Which port-security violation mode drops traffic from unknown MAC addresses and forwards an SNMP trap?", ["shutdown", "restrict", "shutdown VLAN", "protect"], 1,
		"Restrict drops traffic from unknown MACs, increments the violation counter, and sends SNMP traps/syslog. Protect drops silently; shutdown err-disables the port."),

	one("What facilitates a Telnet connection between devices by entering the device name?", ["syslog", "DNS lookup", "NTP", "SNMP"], 1,
		"DNS lookup resolves the device name to an IP address so the Telnet session can connect by name."),

	one("Which function generally performed by a traditional network device is replaced by a software-defined controller?", [
		"encapsulation and decapsulation of packets in a data-link frame",
		"building route tables and updating the forwarding table",
		"changing the source or destination address during NAT operations",
		"encryption and decryption for VPN link processing",
	], 1, "In SDN the control plane (building route tables and programming forwarding tables) moves to the controller; packet handling stays on the devices."),

	one("What is the collapsed layer in collapsed core architectures?", ["distribution and access", "core and distribution", "access and WAN", "core and WAN"], 1,
		"A collapsed core (two-tier) design merges the core and distribution layers into one."),

	one("The EtherChannel is configured with a speed of 1000 and duplex as full on both ends of channel group 1. What is the next step to configure the channel on switch A to respond to but not initiate LACP communication?", [
		"interface range gigabitethernet0/0/0 -15\n channel-group 1 mode desirable",
		"interface range gigabitethernet0/0/0 -15\n channel-group 1 mode on",
		"interface port-channel 1\n channel-group 1 mode passive",
		"interface port-channel 1\n channel-group 1 mode auto",
	], 2, "LACP passive mode responds to LACP packets but never starts negotiation. Desirable and auto are PAgP modes; on uses no protocol.",
	siteExhibit("etherchannel-group1")),

	one("What is the purpose of the show ip ospf interface command?", [
		"displaying OSPF neighbor information on a per-interface-type basis",
		"displaying OSPF-related interface information",
		"displaying OSPF neighbor information on a per-interface basis",
		"displaying general information about OSPF routing processes",
	], 1, "show ip ospf interface displays OSPF-related information for each interface (area, cost, timers, network type, DR/BDR)."),

	one("The router has been configured with a supernet to accommodate the requirement for 380 users on a subnet. The requirement already considers 30% future growth. Which configuration verifies the IP subnet on router R4?", [
		"Subnet: 10.7.54.0\nSubnet mask: 255.255.128.0\nBroadcast address: 10.7.55.255\nUsable IP address range: 10.7.54.1 – 10.7.55.254",
		"Subnet: 10.7.54.0\nSubnet mask: 255.255.255.0\nBroadcast address: 10.7.54.255\nUsable IP address range: 10.7.54.1 – 10.7.55.254",
		"Subnet: 10.7.54.0\nSubnet mask: 255.255.254.0\nBroadcast address: 10.7.54.255\nUsable IP address range: 10.7.54.1 – 10.7.55.254",
		"Subnet: 10.7.54.0\nSubnet mask: 255.255.254.0\nBroadcast address: 10.7.55.255\nUsable IP address range: 10.7.54.1 – 10.7.55.254",
	], 3, "380 hosts need 9 host bits (510 usable), so /23 = 255.255.254.0. 10.7.54.0/23 runs to 10.7.55.255 (broadcast).",
	siteExhibit("r4-supernet")),

	one("What is a function of an endpoint on a network?", [
		"provides wireless services to users in a building",
		"allows users to record data and transmit to a file server",
		"forwards traffic between VLANs on a network",
		"connects server and client devices to a network",
	], 1, "Endpoints are user devices (PCs, phones, sensors) that create and send data. Wireless service, inter-VLAN forwarding, and connecting devices are network-device roles."),

	one("A router received three destination prefixes: 10.0.0.0/8, 10.0.0.0/16, and 10.0.0.0/24. When the show ip route command is executed, which output does it return?", [
		"Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/24 [110/5] via 192.168.3.1, 0:01:00, Ethernet2",
		"Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/8 [110/5] via 192.168.1.1, 0:01:00, Ethernet0",
		"Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/16 [110/5] via 192.168.2.1, 0:01:00, Ethernet1\nO E2 10.0.0.0/24 [110/5] via 192.168.3.1, 0:01:00, Ethernet2",
		"Gateway of last resort is 172.16.1.1 to network 0.0.0.0\nO E2 10.0.0.0/8 [110/5] via 192.168.1.1, 0:01:00, Ethernet0\nO E2 10.0.0.0/16 [110/5] via 192.168.2.1, 0:01:00, Ethernet1\nO E2 10.0.0.0/24 [110/5] via 192.168.3.1, 0:01:00, Ethernet2",
	], 3, "Prefixes with different lengths are different routes, so all three are installed in the routing table."),

	one("The network engineer is configuring router R2 as a replacement router on the network. After the initial configuration is applied it is determined that R2 failed to show R1 as a neighbor. Which configuration must be applied to R2 to complete the OSPF configuration and enable it to establish the neighbor relationship with R1?", [
		"R2(config)#interface g0/0/0\nR2(config-if)#ip ospf hello-interval 15\nR2(config-if)#ip ospf dead-interval 20",
		"R2(config)#router ospf 1\nR2(config-router)#router-id 192.168.1.2",
		"R2(config)#router ospf 1\nR2(config-router)#network 192.168.1.0 255.255.255.0 area 2\nR2(config-router)#network 10.1.1.0 255.255.255.255 area 2",
		"R2(config)#interface g0/0/0\nR2(config-if)#ip ospf dead-interval 20",
	], 0, "Hello and dead timers must match. R1 uses Hello 15/Dead 20 and R2 uses 10/40, so R2 needs both timers changed.",
	`R1#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
  Internet address is 192.168.1.2/24, Area 0
  Process ID 1, Router ID 192.168.1.2, Network Type POINT-TO-POINT, Cost: 1
  Transmit Delay is 1 sec, State POINT-TO-POINT,
  Timer intervals configured, Hello 15, Dead 20, Wait 20, Retransmit 5

R2#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
  Internet address is 192.168.1.1/24, Area 0
  Process ID 1, Router ID 10.1.1.1, Network Type POINT-TO-POINT, Cost: 1
  Transmit Delay is 1 sec, State POINT-TO-POINT,
  Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5`),

	match("Match each description with the AAA service it belongs to.", [
		"records user commands", "secures access to routers", "limits the user's access permissions",
		"validates user credentials", "logs session statistics", "allows the user to change to enable mode",
	], AAA, [0, 1, 2, 1, 0, 2],
	"Accounting records commands and session statistics. Authentication secures access and validates credentials. Authorization limits permissions and controls privilege levels such as enable mode."),

	one("How does HSRP provide first hop redundancy?", [
		"It load-balances traffic by assigning the same metric value to more than one route to the same destination in the IP routing table",
		"It forwards multiple packets to the same destination over different routed links and data path",
		"It uses a shared virtual MAC and a virtual IP address to a group of routers that serve as the default gateway for hosts on a LAN",
		"It load-balances Layer 2 traffic along the path by flooding traffic out all interfaces configured with the same VLAN",
	], 2, "HSRP routers share a virtual IP and virtual MAC that hosts use as their default gateway; the standby router takes over if the active one fails."),

	one("A manager asks a network engineer to advise which cloud service models are used so employees do not have to waste their time installing, managing, and updating software which is only used occasionally. Which cloud service model does the engineer recommend?", [
		"infrastructure-as-a-service", "platform-as-a-service", "business process as service to support different types of service", "software-as-a-service",
	], 3, "With SaaS the provider installs, manages, and updates the application; users just use it."),

	two("Which two command sequences must you configure on a switch to establish a Layer 3 EtherChannel with an open-standard protocol? (Choose two)", [
		"interface GigabitEthernet0/0/1\n channel-group 10 mode active",
		"interface port-channel 10\n switchport\n switchport mode trunk",
		"interface GigabitEthernet0/0/1\n channel-group 10 mode on",
		"interface port-channel 10\n no switchport\n ip address 172.16.0.1 255.255.255.0",
		"interface GigabitEthernet0/0/1\n channel-group 10 mode auto",
	], [0, 3], "LACP (open standard) uses mode active/passive, and a Layer 3 port-channel needs 'no switchport' plus an IP address. 'auto' is PAgP (Cisco) and 'on' uses no protocol."),

	one("Which role does AI play in monitoring network data now?", [
		"It enhances data packet delivery speeds.", "It exclusively predicts device malfunctions.", "It simplifies traffic route mapping.", "It analyzes patterns anomaly detection.",
	], 3, "AI-driven monitoring analyzes traffic patterns to detect anomalies that may indicate problems or attacks."),

	one("Which password must an engineer use to enter the enable mode?", ["testing1234", "adminadmin123", "cisco123", "default"], 0,
		"When both 'enable password' and 'enable secret' are set, the enable secret (testing1234) takes precedence.",
	`Atlanta#config t
Atlanta(config)#aaa new-model
Atlanta(config)#aaa authentication login default local
Atlanta(config)#line vty 0 4
Atlanta(config-line)#login authentication default
Atlanta(config-line)#exit
Atlanta(config)#username ciscoadmin password adminadmin123
Atlanta(config)#username ciscoadmin privilege 15
Atlanta(config)#enable password cisco123
Atlanta(config)#enable secret testing1234
Atlanta(config)#end`),

	one("What is a function of MAC address learning?", [
		"It increases security on the management VLAN", "It is enabled by default on all VLANs and interfaces",
		"It increases the potential for MAC address flooding", "It is disabled by default on all interfaces connected to trunks",
	], 1, "Switches learn source MAC addresses automatically; learning is enabled by default on all VLANs and interfaces."),

	one("A WLC sends alarms about a rogue AP, and the network administrator verifies that the alarms are caused by a legitimate autonomous AP. How must the alarms be stopped for the MAC address of the AP?", [
		"Set the AP Class Type to Friendly.", "Remove the AP from WLC management.", "Place the AP into manual containment.", "Manually remove the AP from Pending state.",
	], 0, "Classifying the AP as Friendly tells the WLC it is legitimate, which stops the rogue alarms."),

	one("What does the host do when using the IPv4 Preferred function?", [
		"It forces the DNS server to provide the same IPv4 address at each renewal",
		"It continues to use a statically assigned IPv4 address",
		"It requests the same IPv4 address when it renews its lease with the DHCP server",
		"It prefers a pool of addresses when renewing the IPv4 host IP address",
	], 2, "'Preferred' means the host will ask the DHCP server for the same address when it renews its lease.",
	`Connection-specific DNS Suffix . :
  Description .................: Intel(R) Ethernet Connection (2) I218-V
  Physical Address.............: D0-50-99-47-A9-7F
  DHCP Enabled.................: Yes
  Autoconfiguration Enabled....: Yes
  Link-local IPv6 Address .....: fe80::8809:9772:c583:6bl8%15(Preferred)
  IPv4 Address.................: 192.168.69.132(Preferred)
  Subnet Mask .................: 255.255.255.0
  Lease Obtained...............: Thursday, January 21, 2021 11:10:46 PM
  Lease Expires ...............: Wednesday, February 3, 2021 11:27:29 AM
  Default Gateway..............: 192.168.69.1
  DHCP Server .................: 192.168.69.1
  DNS Servers .................: 192.168.69.1`),

	two("What are two characteristics of a public cloud implementation? (Choose two)", [
		"It is a data center on the public Internet that maintains cloud services for only one company",
		"It provides services that are accessed over the Internet",
		"It supports network resources from a centralized third-party provider and privately-owned virtual resources",
		"It enables an organization to fully customize how it deploys network resources",
		"It is owned and maintained by one party, but it is shared among multiple organizations",
	], [1, 4], "A public cloud is accessed over the Internet and is owned by one provider but shared by many organizations. Option C describes a hybrid cloud."),

	one("SW1 supports connectivity for a lobby conference room and must be secured. The engineer must limit the connectivity from PC1 to the SW1 and SW2 network. The MAC addresses allowed must be limited to two. Which configuration secures the conference room connectivity?", [
		"interface gi1/0/15\n switchport port-security mac-address 0000.abcd.0004 vlan 100\n interface switchport secure-mac limit 2",
		"interface gi1/0/15\n switchport port-security\n switchport port-security maximum 2",
		"interface gi1/0/15\n switchport port-security\n switchport port-security mac-address 0000.abcd.0004 vlan 100",
		"interface gi1/0/15\n switchport port-security mac-address 0000.abcd.0004 vlan 100",
	], 1, "Port security must be enabled ('switchport port-security') and 'maximum 2' limits the port to two MAC addresses.",
	siteExhibit("lobby-port-security")),

	one("What is the function of a hub-and-spoke WAN topology?", [
		"supports application optimization", "allows access restrictions to be implemented between subscriber sites",
		"provides direct connections between subscribers", "supports Layer 2 VPNs",
	], 1, "All spoke traffic passes through the hub, so the hub can enforce access restrictions between sites."),

	one("Which action must be taken to ensure that router A is elected as the DR for OSPF area 0?", [
		"Configure the OSPF priority on router A with the lowest value between the three routers",
		"Configure the router A interfaces with the highest OSPF priority value within the area.",
		"Configure router B and router C as OSPF neighbors of router A.",
		"Configure router A with a fixed OSPF router ID.",
	], 1, "The router with the highest OSPF interface priority becomes the DR.",
	siteExhibit("routers-abc-ospf-dr")),

	one("How many objects are present in the given JSON-encoded data?", ["nine", "one", "four", "seven"], 0,
		"Count every { } pair: the outer object, aaaUser, its attributes, the children list item, aaaUserRole, its attributes, the nested list item, the nested aaaUserRole and its attributes = 9.",
	`{
  "aaaUser": {
    "attributes": {
      "pwd": "password1",
      "firstName": "Abraham",
      "lastName": "Lincoln",
      "phone": "5555551212",
      "email": "test@cisco.com"
    },
    "children": [{
      "aaaUserRole": {
        "attributes": {
          "name": "ExampleCisco"
        },
        "children": [{
          "aaaUserRole": {
            "attributes": {
              "name": "admin"
            }
          }
        }]
      }
    }]
  }
}`),

	one("In which way does generative AI aid network simulations?", [
		"It creates synthetic network configurations.", "It computes optimal data storage solutions.", "It deploys network firmware updates.", "It produce a greenfield network design.",
	], 0, "Generative AI can create synthetic configurations and data for testing network scenarios in simulations."),

	one("Which interface does a packet take to reach the destination address of 10.10.10.14?", ["Serial 0/0", "FastEthernet 0/0", "FastEthernet 0/1", "FastEthernet 0/2"], 2,
		"10.10.10.8/29 covers 10.10.10.8 to 10.10.10.15, so 10.10.10.14 is reached through FastEthernet 0/1.",
	`R3#show ip route
Gateway of last resort is not set

     10.0.0.0/8 is variably subnetted, 8 subnets, 4 masks
C    10.10.10.16/28 is directly connected, FastEthernet 0/0
L    10.10.10.17/32 is directly connected, FastEthernet 0/0
C    10.10.10.8/29 is directly connected, FastEthernet 0/1
L    10.10.10.9/32 is directly connected, FastEthernet 0/1
C    10.10.10.4/30 is directly connected, FastEthernet 0/2
L    10.10.10.5/32 is directly connected, FastEthernet 0/2
C    10.10.10.0/30 is directly connected, Serial 0/0
L    10.10.10.1/32 is directly connected, Serial 0/0`),

	one("In which circumstance would a network architect decide to implement a global unicast subnet instead of a unique local unicast subnet?", [
		"when the subnet must be routable over the internet", "when the subnet does not need to be routable",
		"when the addresses on the subnet must be equivalent to private IPv4 addresses", "when the subnet must be available only within an organization",
	], 0, "Global unicast addresses are routable on the Internet; unique local addresses are for use inside an organization (like private IPv4)."),

	match("Match each statement with the AAA service it belongs to. Not all statements are used.", [
		"It grants access to network assets, such as FTP servers.", "It limits the services available to a user.", "It performs user validation via TACACS+.",
		"It records the duration of each connection.", "It supports User Access Reporting.", "It verifies \"who you are\".",
	], ["Accounting", "Authentication", "Not used (Authorization)"], [2, 2, 1, 0, 0, 1],
	"Accounting records connection duration and supports user access reporting. Authentication validates users (via TACACS+) and verifies who you are. Granting access and limiting services are authorization, which isn't one of the targets here."),

	one("Which prefix does Router 1 use for traffic to Host A?", ["10.10.13.144/28", "10.10.10.0/28", "10.10.13.0/25", "10.10.13.208/29"], 3,
		"Host A is 10.10.13.214, which falls in 10.10.13.208/29 (10.10.13.208 to 10.10.13.215), the longest matching prefix.",
	siteExhibit("router1-host-a", `Router1#show ip route
Gateway of last resort is 10.10.11.2 to network 0.0.0.0
B    209.165.200.224 [20/0] via 10.10.12.2, 03:03:03
B    209.165.201.0 [20/0] via 10.10.12.2, 03:03:03
B    209.165.202.128 [20/0] via 10.10.12.2, 03:03:03
     10.0.0.0/8 is variably subnetted, 8 subnets, 4 masks
C    10.10.10.0/28 is directly connected, GigabitEthernet0/0
C    10.10.11.0/30 is directly connected, FastEthernet2/0
C    10.10.12.0/30 is directly connected, GigabitEthernet0/1
O    10.10.13.0/25 [110/2] via 10.10.10.1, 00:00:03, GigabitEthernet0/0
O    10.10.13.128/28 [110/2] via 10.10.10.1, 00:00:03, GigabitEthernet0/0
O    10.10.13.144/28 [110/2] via 10.10.10.1, 00:00:03, GigabitEthernet0/0
O    10.10.13.160/29 [110/2] via 10.10.10.1, 00:00:03, GigabitEthernet0/0
O    10.10.13.208/29 [110/2] via 10.10.10.1, 00:00:03, GigabitEthernet0/0
S*   0.0.0.0/0 [1/0] via 10.10.11.2`)),

	one("Which command creates a static NAT binding for a PC address of 10.1.1.1 to the public routable address 209.165.200.225 assigned to the PC?", [
		"R1(config)#ip nat outside source static 10.1.1.1 209.165.200.225",
		"R1(config)#ip nat inside source static 209.165.200.225 10.1.1.1",
		"R1(config)#ip nat inside source static 10.1.1.1 209.165.200.225",
		"R1(config)#ip nat outside source static 209.165.200.225 10.1.1.1",
	], 2, "Static inside NAT is 'ip nat inside source static <inside local> <inside global>'."),

	// ---------------- Set B ----------------
	one("Which encryption mode is used when a packet is sent from a site-to-site VPN connection where the source and destination IP address portion of a packet is unencrypted?", ["Secure Shell", "PPTP", "Transport", "PPPoE"], 2,
		"IPsec transport mode encrypts only the payload; the original IP header (source and destination) stays unencrypted."),

	one("What is the metric of the route to the 192.168.10.33/28 subnet?", ["110", "128", "193", "192", "84"], 2,
		"192.168.10.33 falls in 192.168.10.32/28, whose entry is [110/193]: 110 is the administrative distance and 193 is the metric.",
	`R1#show ip route
Gateway of last resort is 192.168.30.10 to network 0.0.0.0

     192.168.30.0/29 is subnetted, 2 subnets
C       192.168.30.0 is directly connected, FastEthernet0/0
C       192.168.30.8 is directly connected, Serial0/0.1
     192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks
O IA    192.168.10.32/28 [110/193] via 192.168.30.10, 00:11:34, Serial0/0.1
O IA    192.168.10.0/27 [110/192] via 192.168.30.10, 00:11:34, Serial0/0.1
     192.168.20.0/30 is subnetted, 1 subnets
O IA    192.168.20.0 [110/128] via 192.168.30.10, 00:11:34, Serial0/0.1
     192.168.50.0/32 is subnetted, 1 subnets
C       192.168.50.1 is directly connected, Loopback0
O*IA 0.0.0.0/0 [110/84] via 192.168.30.10, 00:11:21, Serial0/0.1`),

	one("Where are the real-time control functions processed in a split MAC architecture?", ["client device", "individual AP", "central WLC", "centralized cloud management platform"], 1,
		"In split MAC, time-sensitive functions (beacons, probe responses, acknowledgements) run on the AP; management functions run on the WLC."),

	one("What is the advantage of separating the control plane from the data plane within an SDN network?", [
		"limits data queries to the control plane", "reduces cost", "decreases overall network complexity", "offloads the creation of virtual machines to the data plane",
	], 2, "Centralizing the control plane in a controller simplifies management and decreases overall network complexity."),

	match("An engineer is verifying network configuration parameters on a client workstation. Match each node identifier with its network parameter.", [
		"192.168.1.255", "192.168.1.1", "192.168.1.20", "B8-76-3F-7C-57-DF", "192.168.1.254",
	], ["default gateway", "host IP address", "MAC address", "last assignable IP address in the subnet", "broadcast address"], [4, 0, 1, 2, 3],
	"From ipconfig: host 192.168.1.20 /24, gateway 192.168.1.1, physical address B8-76-3F-7C-57-DF. In 192.168.1.0/24 the broadcast is .255 and the last usable address is .254.",
	`C:\\>ipconfig/all
Wireless LAN adapter Wi-Fi:
   Description . . . . . . . . . . . : Intel(R) Dual Band Wireless-AC 8260
   Physical Address. . . . . . . . . : B8-76-3F-7C-57-DF
   DHCP Enabled. . . . . . . . . . . : No
   Link-local IPv6 Address . . . . . : fe80::3dd8:5c53:ff04:4731%8(Preferred)
   IPv4 Address. . . . . . . . . . . : 192.168.1.20(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
   DNS Servers . . . . . . . . . . . : 192.168.1.15
                                       192.168.1.16`),

	match("Match each AAA feature with the AAA security service it belongs to. Not all options are used.", [
		"It leverages a RADIUS server to grant user access to a reverse Telnet session",
		"It enables the device to allow user- or group-based access",
		"It restricts the CLI commands that a user is able to perform",
		"It records the amount of time for which a user accesses the network on a remote server",
		"It uses TACACS+ to log the configuration commands entered by a network administrator",
		"It verifies the user before granting access to the device",
	], ["Authentication", "Authorization", "Not used (Accounting)"], [0, 1, 1, 2, 2, 0],
	"Authentication verifies users (including RADIUS login for reverse Telnet). Authorization controls user/group access and which CLI commands are allowed. Recording time and logging commands are accounting, which isn't a target here."),

	one("An LACP EtherChannel between two directly connected switches is in the configuration process. Which command must be configured on switch SW2's Gi0/1-2 interfaces to establish the channel to SW1?", [
		"channel-group 1 mode auto", "channel-group 1 mode on", "channel-group 1 mode desirable", "channel-group 1 mode active",
	], 3, "SW1 uses LACP active. SW2 must also run LACP (active or passive); 'auto' and 'desirable' are PAgP and 'on' uses no protocol.",
	`SW1
configure terminal
interface range GigabitEthernet 0/1-2
 switchport mode trunk
 channel-group 1 mode active

SW2
configure terminal
interface range GigabitEthernet 0/1-2
 switchport mode trunk
interface Port-channel1
 switchport mode trunk`),

	one("Where is the interface between the control plane and data plane within the software-defined architecture?", [
		"control layer and the application layer", "application layer and the infrastructure layer",
		"application layer and the management layer", "control layer and the infrastructure layer",
	], 3, "The southbound interface connects the control layer (controller) to the infrastructure layer (devices that forward data)."),

	one("What is the difference between AAA authentication and authorization?", [
		"Authentication verifies a username and password, and authorization handles the communication between the authentication agent and the user database",
		"Authentication identifies and verifies a user who is attempting to access a system, and authorization controls the tasks the user performs",
		"Authentication identifies a user who is attempting to access a system, and authorization validates the user's password",
		"Authentication controls the system processes a user accesses, and authorization logs the activities the user initiates.",
	], 1, "Authentication proves who the user is; authorization decides what that user is allowed to do."),

	one("Which port security violation mode is configured on interface Fa0/1?", ["restrict", "shutdown VLAN", "protect", "shutdown"], 3,
		"The port was put into err-disable state and went down, which is the shutdown violation mode.",
	`%PM-4-ERR_DISABLE: psecure-violation error detected on Fa0/1, putting Fa0/1 in err-disable state
%PORT_SECURITY-2-PSECURE_VIOLATION: Security violation occurred, caused by MAC address 00AA.1AB9.D22F on port FastEthernet0/1
%LINKPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to down
%LINK-3-UPDOWN: Interface FastEthernet0/1, changed state to down`),

	one("Which field within the access-request packet is encrypted by RADIUS?", ["authenticator", "authorized services", "username", "password"], 3,
		"RADIUS encrypts only the password in the access-request packet; TACACS+ encrypts the entire payload."),

	one("What is an enhancement implemented in WPA3?", [
		"defends against deauthentication and disassociation attacks", "uses TKIP and per-packet keying",
		"employs PKI and RADIUS to identify access points", "applies 802.1x authentication and AES-128 encryption",
	], 0, "WPA3 requires Protected Management Frames, which defend against deauthentication and disassociation attacks."),

	match("Match each characteristic with its fiber cable type.", [
		"uses multiple wavelengths of light", "has a core diameter of 9 microns", "has increased attenuation over long distances", "uses a single wavelength of light",
	], ["multimode fiber", "single-mode fiber"], [0, 1, 0, 1],
	"Multimode fiber carries multiple light modes and loses more signal over distance. Single-mode fiber has a ~9 micron core and carries a single mode of light."),

	one("Which is a fact related to FTP?", [
		"It uses block numbers to identify and mitigate data-transfer errors", "It uses two separate connections for control and data traffic",
		"It always operates without user authentication", "It relies on the well-known UDP port 69.",
	], 1, "FTP uses a control connection (TCP 21) and a separate data connection (TCP 20 or a negotiated port). Block numbers and UDP 69 belong to TFTP."),

	one("R1 has learned route 10.10.10.0/24 via numerous routing protocols. Which route is installed?", [
		"route with the lowest administrative distance", "route with the next hop that has the highest IP",
		"route with the shortest prefix length", "route with the lowest cost",
	], 0, "For the same prefix learned from different protocols, the route with the lowest administrative distance is installed."),

	one("Which protocol does Ansible use to push modules to nodes in a network?", ["Telnet", "SNMP", "SSH", "Kerberos"], 2,
		"Ansible is agentless and connects to managed nodes over SSH."),

	one("What does a switch use to build its MAC address table?", ["DTP", "ingress traffic", "VTP", "egress traffic"], 1,
		"The switch learns the source MAC address of frames arriving (ingress) on each port."),

	one("What does a router do when configured with the default DNS lookup settings, and a URL is entered on the CLI?", [
		"initiates a ping request to the URL", "sends a broadcast message in an attempt to resolve the URL",
		"continuously attempts to resolve the URL until the command is cancelled", "prompts the user to specify the desired IP address",
	], 1, "With default settings (ip domain-lookup, no name server), the router broadcasts a DNS query (to 255.255.255.255) to resolve the name."),

	one("What is the function of a controller in controller-based networking?", [
		"It serves as the centralized management point of an SDN architecture", "It centralizes the data plane for the network",
		"It is a pair of core routers that maintain all routing decisions for a campus", "It is the card on a core router that maintains all routing decisions for a campus",
	], 0, "The controller is the centralized control and management point of an SDN; the data plane stays distributed on the devices."),

	match("Match each Ansible description with its term.", [
		"collection of actions to perform on target devices, expressed in YAML format",
		"device with Ansible installed that manages target devices",
		"network device, without Ansible installed, upon which commands can be executed",
		"specific action to be performed on one or more target devices",
		"unit of Python code to be executed",
		"Ansible file that defines the target devices upon which commands and tasks can be executed",
	], ["inventory", "control node", "task", "playbook", "module", "managed node"], [3, 1, 5, 2, 4, 0],
	"Playbook = YAML list of plays/tasks; control node runs Ansible; managed node is the target; task = one action; module = Python code a task runs; inventory = list of target devices."),

	one("What is the effect of this configuration?", [
		"The switch discards all ingress ARP traffic with invalid MAC-to-IP address bindings.",
		"All ingress and egress traffic is dropped because the interface is untrusted.",
		"All ARP packets are dropped by the switch.",
		"Egress traffic is passed only if the destination is a DHCP server.",
	], 0, "Dynamic ARP Inspection checks ARP packets on untrusted ports against the DHCP snooping bindings and drops those with invalid MAC-to-IP bindings.",
	`ip arp inspection vlan 5-10
interface fastethernet0/1
 switchport mode access
 switchport access vlan 5`),

	match("Match each DNS record description with its record type.", [
		"correlates a domain with its authoritative name servers",
		"associates the domain serial number with its owner",
		"aliases one name to another",
		"supports reverse name lookups",
		"correlates a host name with an IP address",
	], ["AAAA", "SOA", "PTR", "CNAME", "NS"], [4, 1, 3, 2, 0],
	"NS lists authoritative name servers, SOA holds the zone's serial number and owner, CNAME is an alias, PTR supports reverse lookups, and AAAA maps a host name to an IPv6 address."),

	one("How does a switch process a frame received on Fa0/1 with the destination MAC address of 0e38.7363.657b when the table is missing the address?", [
		"It floods the frame to all interfaces except Fa0/1.", "It drops the frame immediately.",
		"It holds the frame until the MAC address timer expires and then drops the frame.", "It forwards the frame back out of interface Fa0/1.",
	], 0, "Unknown unicast frames are flooded out all ports in the VLAN except the one they arrived on."),

	one("Which fact must the engineer consider when implementing syslog on a new network?", [
		"The logging level defines the severity of a particular message", "Syslog defines the software or hardware component that triggered the message",
		"There are 16 different logging levels (0-15)", "By default, all message levels are sent to the syslog server",
	], 0, "Syslog levels 0 (emergencies) to 7 (debugging) define message severity. There are 8 levels, and by default only levels 0–6 go to a syslog server."),

	one("A user configured OSPF in a single area between two routers. A serial interface connecting R1 and R2 is running encapsulation PPP. By default which OSPF network type is seen on this interface when the user types show ip ospf interface on R1 or R2?", [
		"broadcast", "point-to-multipoint", "non-broadcast", "point-to-point",
	], 3, "Serial interfaces using PPP or HDLC default to the OSPF point-to-point network type."),

	one("A network engineer is configuring a wireless LAN with Web Passthrough Layer 3 Web Policy. Which action must the engineer take to complete the configuration?", [
		"Set the Layer 2 Security to None.", "Enable the WPA Policy.", "Enable TKIP and CCMP256 WPA2 Encryption.", "Set the Layer 2 Security to 802.1X.",
	], 0, "Web Passthrough is a Layer 3 web policy for open guest access, so Layer 2 Security must be set to None.",
	siteExhibit("wlc-my-wlan-layer2")),

	two("Which two HTTP methods are suitable for actions performed by REST-based APIs? (Choose two)", ["GET", "REMOVE", "REDIRECT", "POST", "POP"], [0, 3],
		"REST APIs use HTTP methods such as GET, POST, PUT, PATCH, and DELETE. REMOVE, REDIRECT, and POP are not HTTP methods."),

	one("R1 as an NTP server must have:\n• NTP authentication enabled\n• NTP packets sourced from Interface loopback 0\n• NTP stratum 2\n• NTP packets only permitted to client IP 209.165.200.225\n\nHow should R1 be configured?", [
		"ntp authenticate\nntp authentication-key 2 sha1 CISCO123\nntp source Loopback0\nntp access-group server-only 10\nntp master 2\n!\naccess-list 10 permit udp host 209.165.200.225 any eq 123",
		"ntp authenticate\nntp authentication-key 2 md5 CISCO123\nntp source Loopback0\nntp access-group server-only 10\nntp stratum 2\n!\naccess-list 10 permit udp host 209.165.200.225 any eq 123",
		"ntp authenticate\nntp authentication-key 2 md5 CISCO123\nntp interface Loopback0\nntp access-group server-only 10\nntp stratum 2\n!\naccess-list 10 permit 209.165.200.225",
		"ntp authenticate\nntp authentication-key 2 md5 CISCO123\nntp source Loopback0\nntp access-group server-only 10\nntp master 2\n!\naccess-list 10 permit 209.165.200.225",
	], 3, "'ntp master 2' sets stratum 2 and 'ntp source Loopback0' sources the packets. ACL 10 is a standard ACL, so it can only match a source address, not UDP ports."),

	two("Which two actions are performed by the Weighted Random Early Detection mechanism? (Choose two)", [
		"It can identify different flows with a high level of granularity", "It can mitigate congestion by preventing the queue from filling up",
		"It drops lower-priority packets before it drops higher-priority packets", "It supports protocol discovery", "It guarantees the delivery of high-priority packets",
	], [1, 2], "WRED randomly drops packets before the queue fills (congestion avoidance) and drops lower-priority packets first."),

	one("When a WLAN with WPA2 PSK is configured in the Wireless LAN Controller GUI which format is supported?", ["base64", "Unicode", "ASCII", "decimal"], 2,
		"The WLC accepts the pre-shared key in ASCII or hexadecimal format."),

	one("Which feature is mandatory when configuring a new SSID for a wireless network running WPA3-Personal mode?", [
		"Opportunistic Wireless Encryption", "Enhanced Open", "Fast Transition", "Protected Management Frame",
	], 3, "WPA3 requires Protected Management Frames (PMF)."),

	two("Company A wants to use a RADIUS server to service all user and device authentication attempts with a more secure and granular authentication approach. Not all client devices support dot1x authentication. Which two configuration changes must be made to accomplish the task? (Choose two)", [
		"Select Authentication server under the AAA servers tab.", "Set Authentication under the Layer 3 tab.",
		"Enable WPA2 Policy under the Layer 2 tab.", "Enable AutoConfig iPSK under the Layer 2 tab.", "Configure Enterprise Security type under the Layer 2 tab.",
	], [0, 3], "Identity PSK lets devices without 802.1X get per-device keys from the RADIUS server: enable AutoConfig iPSK and select the RADIUS authentication server under AAA Servers.",
	siteExhibit("wlc-psk-layer2")),

	one("Which security method is used to prevent man-in-the-middle attack?", ["anti-replay", "authorization", "accounting", "authentication"], 3,
		"Mutual authentication of both endpoints prevents an attacker from impersonating either side in a man-in-the-middle attack."),

	one("Routers R1 and R3 have the default configuration. The router R2 priority is set to 99. Which commands on R3 configure it as the DR in the 10.0.4.0/24 network?", [
		"R3(config)#interface Gig0/0\nR3(config-if)#ip ospf priority 1",
		"R3(config)#interface Gig0/1\nR3(config-if)#ip ospf priority 0",
		"R3(config)#interface Gig0/1\nR3(config-if)#ip ospf priority 100",
		"R3(config)#interface Gig0/0\nR3(config-if)#ip ospf priority 100",
	], 2, "R3 connects to 10.0.4.0/24 on Gig0/1. A priority of 100 (higher than R2's 99) makes R3 the DR.",
	siteExhibit("ospf-r1-r2-r3-priority")),

	one("A packet is being sent across router R1 to host 172.16.3.14. To which destination does the router send the packet?", [
		"207.165.200.254 via Serial0/0/0", "207.165.200.246 via Serial0/1/0", "207.165.200.254 via Serial0/0/1", "207.165.200.250 via Serial0/0/0",
	], 2, "172.16.3.14 matches both 172.16.3.0/24 and 172.16.3.0/28. The longest match (/28) wins: via 207.165.200.254 out Serial0/0/1.",
	`R1# show ip route | begin gateway
Gateway of last resort is 209.165.200.246 to network 0.0.0.0
S*   0.0.0.0/0 [1/0] via 209.165.200.246, Serial0/1/0
          is directly connected, Serial0/1/0
     172.16.0.0/16 is variably subnetted, 2 subnets, 2 masks
S    172.16.3.0/24 [1/0] via 207.165.200.250, Serial0/0/0
O    172.16.3.0/28 [110/84437] via 207.165.200.254, 00:00:30, Serial0/0/1
     207.165.200.0/24 is variably subnetted, 6 subnets, 2 masks
C    207.165.200.244/30 is directly connected, Serial0/1/0
L    207.165.200.245/32 is directly connected, Serial0/1/0
C    207.165.200.248/30 is directly connected, Serial0/0/0
L    207.165.200.249/32 is directly connected, Serial0/0/0
C    207.165.200.252/30 is directly connected, Serial0/0/1
L    207.165.200.253/32 is directly connected, Serial0/0/1`),

	one("What is the purpose of an ESSID?", [
		"It serves as the wireless MAC address of the access point.", "It supports fast roaming features such as 802.11 r, 802.11k, and 802.11v.",
		"It provides greater security than a standard SSID.", "It allows multiple access points to provide a common network for client connections.",
	], 3, "An ESSID (Extended SSID) is the same SSID advertised by multiple APs so clients see one network across the coverage area."),

	one("What is a functionality of HSRP?", [
		"It enlists gratuitous ARP to update a client's ARP cache when the active router switches over.",
		"It uses virtual MAC addressing to provide gateway redundancy on a LAN.",
		"It provides router redundancy and route reconvergence when a router fails.",
		"It requires active and standby routes to provide failover in the case of a router failure.",
	], 1, "HSRP gives hosts a virtual IP and virtual MAC as their gateway, providing first-hop redundancy on the LAN."),

	one("Which interface is used to send traffic to the destination network?", ["G0/3", "G0/6", "G0/16", "G0/23"], 1,
		"OSPF (AD 110) beats RIP (AD 120). Between the two OSPF routes, the lower metric (6906) via G0/6 wins.",
	`O 10.18.75.113/27 [110/6906] via G0/6
O 10.18.75.113/27 [110/23018] via G0/3
R 10.18.75.113/27 [120/16] via G0/16
R 10.18.75.113/27 [120/14] via G0/23`),

	one("How does TFTP operate in a network?", [
		"relies on the well-known TCP port 20 to transmit data", "provides secure data transfer",
		"uses block numbers to identify and mitigate data-transfer errors", "requires two separate connections for control and data traffic",
	], 2, "TFTP runs over UDP 69 and numbers each data block so lost blocks can be detected and resent. It has no security and uses a single connection."),

	one("What must a network administrator consider when deciding whether to configure a new wireless network with APs in autonomous mode or APs running in cloud-based mode?", [
		"Cloud-based mode APs rely on underlays and are more complex to maintain than APs in autonomous mode",
		"Autonomous mode APs are easy to deploy and automate than APs in cloud-based mode",
		"Cloud-based mode APs are easy to deploy but harder to automate than APs in autonomous mode",
		"Autonomous mode APs are less dependent on an underlay but more complex to maintain than APs in cloud-based mode",
	], 3, "Autonomous APs work on their own (no controller/underlay) but each must be managed individually, so they are harder to maintain at scale."),

	one("Which configuration management mechanism uses TCP port 22 by default when communicating with managed nodes?", ["Puppet", "Python", "Ansible", "Chef"], 2,
		"Ansible connects to managed nodes over SSH (TCP 22). Puppet and Chef use agents on other ports."),

	one("R1 has taken the DROTHER role in the OSPF DR/BDR election process. Which configuration must an engineer implement so that R1 is elected as the DR?", [
		"R3(config)#interface FastEthernet0/1\nR3(config-if)#ip ospf priority 200\nR3#clear ip ospf process",
		"R1(config)#interface FastEthernet0/0\nR1(config-if)#ip ospf priority 1\nR1#clear ip ospf process",
		"R1(config)#interface FastEthernet0/0\nR1(config-if)#ip ospf priority 200\nR1#clear ip ospf process",
		"R2(config)#interface FastEthernet0/2\nR2(config-if)#ip ospf priority 1\nR2#clear ip ospf process",
	], 2, "All routers have the default priority 1. Raising R1's priority to 200 and resetting OSPF makes R1 win the DR election.",
	siteExhibit("ospf-drother-r1", `R1#show ip ospf neighbor
Neighbor ID  Pri  State    Dead Time  Address       Interface
192.168.100.2  1  FULL/BDR 00:00:35   192.168.100.2 FastEthernet0/0
192.168.100.3  1  FULL/DR  00:00:34   192.168.100.3 FastEthernet0/0`)),

	two("A network engineer configures the CCNA WLAN so that clients must reauthenticate hourly and to limit the number of simultaneous connections to the WLAN to 10. Which two actions complete this configuration? (Choose two)", [
		"Enable the Client Exclusion option and set the value to 3600.", "Enable the Wi-Fi Direct Clients Policy option.",
		"Set the Maximum Allowed Clients value to 10.", "Enable the Enable Session Timeout option and set the value to 3600.",
		"Set the Maximum Allowed Clients Per AP Radio value to 10.",
	], [2, 3], "Session Timeout of 3600 seconds forces hourly reauthentication, and Maximum Allowed Clients limits connections to the whole WLAN.",
	siteExhibit("wlc-advanced-tab")),

	one("Which goal is achieved by the implementation of private IPv4 addressing on a network?", [
		"provides an added level of protection against Internet exposure", "allows communication across the Internet to other private networks",
		"allows servers and workstations to communicate across public network boundaries", "provides a reduction in size of the forwarding table on network routers",
	], 0, "Private addresses are not routable on the Internet, so hosts using them are not directly reachable from outside."),

	one("When a client and server are not on the same physical network, which device is used to forward requests and replies between client and server for DHCP?", [
		"DHCP relay agent", "DHCPOFFER", "DHCPDISCOVER", "DHCP server",
	], 0, "A DHCP relay agent (ip helper-address) forwards the client's broadcast DHCP messages to a server on another network."),

	one("Why was the RFC 1918 address space defined?", [
		"conserve public IPv4 addressing", "reduce instances of overlapping IP addresses", "support the NAT protocol", "preserve public IPv6 address space",
	], 0, "RFC 1918 private ranges let organizations reuse addresses internally, conserving public IPv4 addresses."),

	one("What is the difference between 1000BASE-LX/LH and 1000BASE-ZX interfaces?", [
		"1000BASE-LX/LH interoperates with multimode and single-mode fiber, and 1000BASE-ZX needs a conditioning patch cable with a multimode.",
		"1000BASE-LX/LH is supported on links up to 10km, and 1000BASE-ZX operates over links up to 70 km.",
		"1000BASE-ZX interoperates with dual-rate 100M/1G 10Km SFP over multimode fiber, and 1000BASE-LX/LH supports only single-rate.",
		"1000BASE-ZX is supported on links up to 1000km, and 1000BASE-LX/LH operates over links up to 70 km.",
	], 1, "1000BASE-LX/LH reaches about 10 km on single-mode fiber; 1000BASE-ZX reaches about 70 km."),

	one("A new VLAN and switch are added to the network. A remote engineer configures OldSwitch and must ensure that the configuration meets these requirements:\n• accommodates current configured VLANs\n• expands the range to include VLAN 20\n• allows for IEEE standard support for virtual LANs\n\nWhich configuration on the NewSwitch side of the link meets these requirements?", [
		"no switchport mode trunk\nswitchport trunk encapsulation isl\nswitchport mode access vlan 20",
		"switchport mode dynamic\nchannel-group 1 mode active\nswitchport trunk allowed vlan 5,10,15,20",
		"switchport nonnegotiate\nno switchport trunk allowed vlan 5,10\nswitchport trunk allowed vlan 5,10,15,20",
		"no switchport trunk encapsulation isl\nswitchport trunk encapsulation dot1q\nswitchport trunk allowed vlan add 20",
	], 3, "Switch from ISL to IEEE 802.1Q (dot1q) and use 'allowed vlan add 20' to keep VLANs 5 and 10 while adding VLAN 20.",
	siteExhibit("oldswitch-newswitch-trunk", `OldSwitch(config)#interface fastEthernet0/1
OldSwitch(config-if)#switchport mode trunk
OldSwitch(config-if)#switchport trunk allowed vlan 5,10
OldSwitch(config-if)#switchport trunk native vlan 15

NewSwitch(config)#interface fastEthernet0/1
NewSwitch(config-if)#switchport mode trunk
NewSwitch(config-if)#switchport trunk encapsulation isl
NewSwitch(config-if)#switchport trunk allowed vlan 5,10
NewSwitch(config-if)#switchport trunk native vlan 15`)),

	one("What is the effect when loopback interfaces and the configured router ID are absent during the OSPF Process configuration?", [
		"The lowest IP address is incremented by 1 and selected as the router ID.", "No router ID is set, and the OSPF protocol does not run.",
		"The router ID 0.0.0.0 is selected and placed in the OSPF process.", "The highest up/up physical interface IP address is selected as the router ID.",
	], 3, "Without a configured router ID or loopbacks, OSPF uses the highest IP address of an up/up physical interface."),
];

// 15 more questions from the second question set (brings the Medium Exam pool to 101).
export const CCNA_COMPOSITE_SET2_QUESTIONS = [
	one("Which switch technology establishes a network connection immediately when it is plugged in?", ["BPDU guard", "PortFast", "UplinkFast", "BackboneFast"], 1,
		"PortFast moves an access port straight to the forwarding state, skipping the spanning-tree listening and learning stages."),

	one("What is the maximum length of characters used in an SSID?", ["32", "48", "64", "16"], 0,
		"An SSID can be up to 32 characters (32 bytes) long."),

	one("Which command must be issued to enable a floating static default route on router A?", [
		"ip route 0.0.0.0 0.0.0.0 192.168.2.1 10", "ip route 0.0.0.0 0.0.0.0 192.168.1.2",
		"ip default-gateway 192.168.2.1", "ip route 0.0.0.0 0.0.0.0 192.168.1.2 10",
	], 3, "The primary default route goes to Router B (192.168.2.2). The backup must point to the other neighbor, Router C (192.168.1.2), with a higher administrative distance (10) so it is only used if the primary fails.",
	siteExhibit("routers-abc-floating-route", `RouterA(config)#ip route 0.0.0.0 0.0.0.0 192.168.2.2`)),

	one("The administrator must configure a floating static default route that points to 2001:db8:1234:2::1 and replaces the current default route only if it fails. Which command must the engineer configure on the CPE?", [
		"ipv6 route ::/0 2001:db8:1234:2::1 1", "ipv6 route ::/128 2001:db8:1234:2::1 3",
		"ipv6 route ::/0 2001:db8:1234:2::1 3", "ipv6 route ::/0 2001:db8:1234:2::1 2",
	], 2, "The current default route (ND ::/0) has an administrative distance of 2. A floating route needs a higher AD, such as 3, and the default prefix is ::/0 (not ::/128).",
	`CPE# show ipv6 route
IPv6 Routing Table - default - 6 entries
Codes: C - Connected, L - Local, S - Static, ND - ND Default, NDp - ND Prefix
ND  ::/0 [2/0]
     via FE80::A8BB:CCFF:FE00:200, Ethernet0/0
NDp 2001:DB8:1234:1::/64 [2/0]
     via Ethernet0/0, directly connected
L   2001:DB8:1234:1:A8BB:CCFF:FE00:100/128 [0/0]
     via Ethernet0/0, receive
C   2001:DB8:1234:2::/64 [0/0]
     via Ethernet0/1, directly connected
L   2001:DB8:1234:2:A8BB:CCFF:FE00:110/128 [0/0]
     via Ethernet0/1, receive
L   FF00::/8 [0/0]
     via Null0, receive`),

	one("What is a characteristic of frame switching?", [
		"stores and forwards frames in a buffer and uses error checking", "populates the ARP table with the egress port",
		"drops received MAC addresses not listed in the address table", "rewrites the source and destination MAC address",
	], 0, "Store-and-forward switching buffers the whole frame and checks it for errors (FCS) before forwarding it."),

	match("Match each characteristic with its cable type.", [
		"supplies conduit for PoE implementations", "used for DWDM optical systems spanning long distances",
		"easy to tap into and obtain secure information", "has a core diameter of 9 microns",
	], ["copper", "single-mode fiber"], [0, 1, 0, 1],
	"Copper carries Power over Ethernet and is easier to tap. Single-mode fiber has a ~9 micron core and is used for long-distance DWDM systems."),

	one("With REST API, which standard HTTP header tells a server which media type is expected by the client?", [
		"Accept-Patch: text/example; charset=utf-8", "Accept: application/json",
		"Content-Type: application/json; charset=utf-8", "Accept-Encoding: gzip, deflate",
	], 1, "The Accept header tells the server which media type the client expects back. Content-Type describes the body being sent."),

	one("Which set of 2.4 GHz nonoverlapping wireless channels is standard in the United States?", [
		"channels 2, 7, 9, and 11", "channels 2, 7, and 11", "channels 1, 6, 11, and 14", "channels 1, 6, and 11",
	], 3, "In the US, the 2.4 GHz non-overlapping channels are 1, 6, and 11 (channel 14 is not used there)."),

	one("What is the role of disaggregation in controller-based networking?", [
		"It divides the control-plane and data-plane functions.",
		"It streamlines traffic handling by assigning individual devices to perform either Layer 2 or Layer 3 functions.",
		"It summarizes the routes between the core and distribution layers of the network topology.",
		"It enables a network topology to quickly adjust from a ring network to a star network",
	], 0, "Disaggregation separates the control plane (moved to the controller) from the data plane (left on the devices)."),

	one("What does traffic shaping do?", [
		"It modifies the QoS attributes of a packet", "It sets QoS attributes within a packet", "It queues excess traffic", "It organizes traffic into classes",
	], 2, "Shaping buffers (queues) traffic that exceeds the configured rate and sends it later; policing drops or re-marks it instead."),

	one("What commands are needed to add a subinterface to Ethernet0/0 on R1 to allow for VLAN 20, with IP address 10.20.20.1/24?", [
		"R1(config)#interface ethernet0/0\nR1(config)#encapsulation dot1q 20\nR1(config)#ip address 10.20.20.1 255.255.255.0",
		"R1(config)#interface ethernet0/0.20\nR1(config)#encapsulation dot1q 20\nR1(config)#ip address 10.20.20.1 255.255.255.0",
		"R1(config)#interface ethernet0/0.20\nR1(config)#ip address 10.20.20.1 255.255.255.0",
		"R1(config)#interface ethernet0/0\nR1(config)#ip address 10.20.20.1 255.255.255.0",
	], 1, "Router-on-a-stick needs a subinterface (e0/0.20) tagged with \"encapsulation dot1q 20\" before the IP address is assigned. VLAN 20 must also be allowed on the switch trunks shown in the exhibit.",
	siteExhibit("router-on-a-stick-vlan20", `R1
interface Ethernet0/0
 no ip address

SW1:
interface Ethernet0/0
 switchport trunk encapsulation dot1q
 switchport mode trunk
!
interface Ethernet0/1
 switchport trunk allowed vlan 10,20
 switchport trunk encapsulation dot1q
 switchport mode trunk

SW2:
interface Ethernet0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
!
interface Ethernet0/2
 switchport access vlan 20
 switchport mode access`)),

	one("Which command entered on a switch configured with Rapid-PVST+ listens and learns for a specific time period?", [
		"switch(config)#spanning-tree vlan 1 priority 4096", "switch(config)#spanning-tree vlan 1 hello-time 10",
		"switch(config)#spanning-tree vlan 1 forward-time 20", "switch(config)#spanning-tree vlan 1 max-age 6",
	], 2, "The forward delay timer controls how long a port spends in the listening and learning states."),

	one("How do TCP and UDP fit into a query-response model?", [
		"TCP avoids using sequencing, and UDP avoids using acknowledgments.", "TCP establishes a connection prior to sending data, and UDP sends immediately.",
		"TCP uses error detection for packets, and UDP uses error recovery.", "TCP encourages out-of-order packet delivery, and UDP prevents re-ordering.",
	], 1, "TCP sets up a connection (three-way handshake) before sending data; UDP is connectionless and sends right away."),

	one("An engineer observes high usage on the 2.4GHz channels and lower usage on the 5GHz channels. What must be configured to allow clients to preferentially use 5GHz access points?", [
		"Client Band Select", "Re-Anchor Roamed Clients", "OEAP Split Tunnel", "11ac MU-MIMO",
	], 0, "Band Select delays 2.4 GHz probe responses so dual-band clients are steered to the less congested 5 GHz band."),

	one("Refer to the exhibit. Which command provides this output?", [
		"show ip route", "show ip interface", "show interface", "show cdp neighbor",
	], 3, "The capability codes and columns for Device ID, Local Intrfce, Holdtme, Capability, Platform, and Port ID identify CDP neighbor output. The command is show cdp neighbors; show cdp neighbor is an accepted abbreviation.",
	`Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone,
D - Remote, C - CVTA, M - Two-port Mac Relay

Device ID  Local Intrfce  Holdtme  Capability  Platform  Port ID
10.1.1.2   Gig37/3       176      RI          CPT 600   Gig36/41
10.1.1.2   Gig37/1       174      RI          CPT 600   Gig36/43
10.1.1.2   Gig36/41      134      RI          CPT 600   Gig37/3
10.1.1.2   Gig36/43      134      RI          CPT 600   Gig37/1
10.1.1.2   Ten3/2        132      RI          CPT 600   Ten4/2
10.1.1.2   Ten4/2        174      RI          CPT 600   Ten3/2`),

];

const normalizePrompt = (prompt) => prompt
	.replace(/^\s*refer to (?:the )?exhibit[\s:.,-]*/i, "")
	.replace(/[^a-z0-9]+/gi, " ")
	.trim()
	.toLowerCase();
const BUILT_IN_QUESTION_BY_PROMPT = new Map(
	[...CCNA_COMPOSITE_SET_QUESTIONS, ...CCNA_COMPOSITE_SET2_QUESTIONS]
		.map((question) => [normalizePrompt(question.prompt), question]),
);

export const CCNA_RECREATED_TEXT_EXHIBITS = {
	routingTableComponents: `A             B  C                    D
↓             ↓  ↓                    ↓
B* 0.0.0.0/0 [20/0] via 10.111.11.93, 6w3d
          10.0.0.0/8 is variably subnetted, 165 subnets, 16 masks
${" ".repeat(55)}E
${" ".repeat(55)}↓
O E1      10.1.1.55/32 [110/31] via 10.153.0.10, 4w0d, GigabitEthernet0/0/1`,
	routerInterfaceBrief: `R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
FastEthernet0/0        unassigned      YES administratively down down
GigabitEthernet0/1     192.168.0.1     YES NVRAM  up                    up
GigabitEthernet0/2     192.168.0.2     YES NVRAM  up                    up
GigabitEthernet0/3     10.10.10.20     YES NVRAM  up                    up
GigabitEthernet0/4     unassigned      YES NVRAM  administratively down down
Loopback0              172.16.15.10    YES manual up                    up`,
	wirelessIpConfig: `C:\\> ipconfig /all

Windows IP Configuration
   Host Name . . . . . . . . . . . . : JAS
   Node Type . . . . . . . . . . . . : Mixed
   IP Routing Enabled. . . . . . . . : No
   WINS Proxy Enabled. . . . . . . . : No

Wireless LAN adapter Local Area Connection* 6:
   Description . . . . . . . . . . . : Microsoft Wi-Fi Direct Virtual Adapter
   Physical Address. . . . . . . . . : 1A-76-3F-7C-57-DF
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes

Wireless LAN adapter Wi-Fi:
   Description . . . . . . . . . . . : Intel(R) Dual Band Wireless-AC 8260
   Physical Address. . . . . . . . . : B8-76-3F-7C-57-DF
   DHCP Enabled. . . . . . . . . . . : No
   Autoconfiguration Enabled . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 192.168.1.20 (Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
   DNS Servers . . . . . . . . . . . : 192.168.1.15
                                       192.168.1.16
   NetBIOS over Tcpip. . . . . . . . : Enabled`,
	staticNat: `Webserver: 172.16.1.2
interface Ethernet0
 A
 B
interface Serial0
 C
 D
 E
 F
access-list 1 permit 172.16.1.0 0.0.0.255`,
	patOverload: `R1(config)#access-list 1 permit 192.168.10.0 0.0.0.255
R1(config)#ip nat inside source list 1 interface Gi0/1 overload

R1(config)#interface Gi0/0
R1(config-if)#ip nat inside

R1(config)#interface Gi0/1
R1(config-if)#ip nat outside`,
};

const DATABASE_NATIVE_EXHIBITS = new Map([
	[181, { hideExhibitImage: true }],
	[382, { diagram: "voice-data-vlan300-400", hideExhibitImage: true }],
	[608, { hideExhibitImage: true }],
	[491, {
		exhibit: `Switch#show ip dhcp snooping statistics detail

Packets received on untrusted ports: 32`,
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[299, {
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		type: "drag_drop",
		items: ["DC-1 Gi1/0", "DC-1 Gi1/1", "DC-1 Gi1/2", "HQ-1 Gi1/3"],
		choices: [
			"ip address 192.168.4.13 255.255.255.240",
			"ip address 209.165.202.129 255.255.255.252",
			"ip address 209.165.202.130 255.255.255.252",
			"ip address 209.165.202.131 255.255.255.252",
			"ip address 192.168.3.14 255.255.255.240",
			"ip address 192.168.4.9 255.255.255.248",
			"ip address 192.168.3.14 255.255.255.248",
		],
		answer: [2, 5, 4, 6],
	}],
	[1305, {
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibit: CCNA_RECREATED_TEXT_EXHIBITS.routingTableComponents,
		matchStyle: "assign",
		choices: [
			"route source",
			"administrative distance",
			"metric",
			"timestamp",
			"outbound interface",
			"next-hop interface",
			"subnet mask",
		],
	}],
	[1306, { hideExhibitImage: true }],
	[1317, {
		hideExhibitImage: true,
		exhibit: CCNA_RECREATED_TEXT_EXHIBITS.wirelessIpConfig,
	}],
	[1012, { diagram: "wlc-security-tab-legacy" }],
	[441, { diagram: "routing-protocols-prefix", hideExhibitImage: true }],
	[23, "stp-hq-four-switch"],
	[65, "sw1-sw2-dtp-trunk"],
	[70, "stp-branch-four-switch"],
	[99, {
		diagram: "r4-mixed-routing",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[177, {
		diagram: "routers-abc-floating-route-source",
		hideExhibitImage: true,
	}],
	[506, "r14-r86-eigrp-floating-route"],
	[534, {
		diagram: "eigrp-three-router-pc-server",
		exhibit: `R2#show ip route
10.0.0.0/30 is subnetted, 2 subnets
C 10.10.10.0 is directly connected, Serial0/0/0
C 10.10.10.4 is directly connected, Serial0/0/1
D 192.168.10.0/24 [90/2172416] via 10.10.10.1, Serial0/0/0
C 192.168.20.0/24 is directly connected, FastEthernet0/0
D 192.168.30.0/24 [90/30720] via 10.10.10.6, FastEthernet0/1`,
	}],
	[187, {
		diagram: "printer-switch-dtp",
		exhibit: `SW2#show interfaces Ethernet0/2 switchport
Name: Ethernet0/2
Switchport: Enabled
Administrative Mode: dynamic auto
Operational Mode: trunk
Administrative Trunking Encapsulation: negotiate
Operational Trunking Encapsulation: dot1q
Negotiation of Trunking: On
Access Mode VLAN: 1 (default)
Trunking Native Mode VLAN: 1 (default)
Administrative Native VLAN tagging: enabled
Voice VLAN: none
Operational private-vlan: none
Trunking VLANs Enabled: 5
Pruning VLANs Enabled: 2-1001
Capture Mode: Disabled`,
	}],
	[190, "ospf-dr-three-router"],
	[191, {
		diagram: "host-switch-mac-table",
		exhibit: `SwitchA#show mac-address-table
VLAN  MAC Address       Type     Ports
2     887a.a2b6.735c    DYNAMIC  Fa0/1
2     0d59.5d3a.deaa    DYNAMIC  Fa0/2
2     1d62.9a53.cc85    DYNAMIC  Fa0/3`,
	}],
	[214, {
		diagram: "phone-pc-access-vlan",
		exhibit: `SW#show running-config
interface FastEthernet0/1
 switchport access vlan 15
end`,
	}],
	[234, "ospf-point-to-point-r1-r2"],
	[250, "new-vlan-trunk"],
	[268, "voice-vlan-two-switch"],
	[270, "backup-route-r1-r2-r3"],
	[328, "ospf-two-site-workstations"],
	[333, "ospf-four-router-election"],
	[386, {
		diagram: "two-router-four-pc-macs",
		exhibit: `Workstation  MAC address
PC1          00:50:79:66:68:00
PC2          28:39:26:34:52:51
PC3          00:50:79:66:68:78
PC4          00:50:79:66:68:44`,
	}],
	[452, "etherchannel-three-switch"],
	[476, "wlan-ap-wlc-network"],
	[486, {
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		suppressInlineExhibit: true,
	}],
	[538, "stp-four-switch-square"],
	[580, "switch-link-speed-mismatch"],
	[702, {
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
	}],
	[707, "ospf-r14-pc10"],
	[724, "static-route-summary"],
	[740, "vlan10-three-pc-subnet"],
	[769, "ospf-three-router-priorities"],
	[773, "stp-four-switch-mesh"],
	[809, {
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "partial",
	}],
	[811, "etherchannel-two-switch-hosts"],
	[870, "inter-vlan-routing-sw1"],
	[1001, "ospf-four-router-costs"],
	[1081, "two-switch-two-pc-trunk"],
	[1089, "pc-file-server-two-switch"],
	[1121, "redundant-switch-network"],
	[1128, "static-route-two-site"],
	[15, "two-switch-four-workstations"],
	[38, "r1-r2-ntp-link"],
	[73, "isp-wan-r1"],
	[89, "router-two-branch-hosts"],
	[105, {
		diagram: "ipv6-three-router-policy",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[157, {
		diagram: "two-site-r1-r2-wan",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[172, {
		diagram: "rtr1-access-list-lan",
		exhibit: `RTR-1
hostname RTR-1
!
interface GigabitEthernet0/0
 ip address 10.150.1.254 255.255.255.0
 duplex auto
 speed auto
!
access-list 10 deny host 10.150.1.1
!
line con 0
 password 7 083238384A11
 login
!
line vty 0 4
 access-class 10 in
 password 7 083238384A11
 login
end`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[178, "r1-primary-backup-internet"],
	[179, "management-server-filter"],
	[180, "mpls-qos-branches"],
	[192, {
		diagram: "switch-vlan2-mac-table",
		exhibit: `SW1#show running-config
interface FastEthernet0/1
 switchport access vlan 2
 switchport mode access
interface FastEthernet0/2
 switchport access vlan 2
 switchport trunk allowed vlan 3
 switchport mode trunk

SW1#show mac-address-table
VLAN  MAC Address       Type     Ports
2     0007.ec53.3390    DYNAMIC  Fa0/1`,
	}],
	[193, "r1-pc-internet"],
	[212, "nat-router-two-pcs"],
	[224, "ospf-r1-r2-r3-broadcast"],
	[231, {
		diagram: "ospf-two-site-server",
		exhibit: `R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address       Interface
192.168.100.2     1   FULL/DR         00:00:34    192.168.100.2 FastEthernet0/0
192.168.100.3     1   FULL/BDR        00:00:34    192.168.100.3 FastEthernet0/0`,
	}],
	[242, "pc-switch-link-status"],
	[244, "ipv6-ho-isp-cloud"],
	[245, "dhcp-client-router-server"],
	[246, { diagram: "r14-r86-static-route-172", hideExhibitImage: true }],
	[248, "lan-primary-backup-isps"],
	[261, {
		diagram: "lacp-switch1-switch2-config",
		exhibit: `Switch 1
interface Port-channel1
 switchport
 switchport mode access
 switchport access vlan 2
interface range Ethernet1/1-2
 channel-group 1 mode active
 switchport mode access
 switchport access vlan 2

Switch 2
interface Port-channel1
 switchport
 switchport mode access
 switchport access vlan 2
interface range Ethernet1/1-2
 channel-group 1 mode passive
 switchport mode access
 switchport access vlan 2`,
	}],
	[273, { diagram: "dual-wan-site-routing", hideExhibitImage: true }],
	[275, {
		diagram: "vlan5-vlan10-four-hosts",
		hideExhibitImage: true,
		exhibit: `Switch2(config)#interface fa0/1
Switch2(config-if)#switchport mode dynamic auto
Switch2(config-if)#switchport trunk allowed vlan 5,10`,
	}],
	[284, "lacp-three-parallel-switches"],
	[311, "r1-r2-r3-network"],
	[317, {
		diagram: "dual-circuit-r1-r2-hosts",
		exhibit: `R1#show ip route
Gateway of last resort is 10.10.10.2 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 10.10.10.2

R2#show ip route
Gateway of last resort is 10.10.10.1 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 10.10.10.1`,
	}],
	[327, "switch-vlan200-two-pcs"],
	[339, "three-routers-vlan-switch-pcs"],
	[343, {
		diagram: "ospf-two-site-election",
		exhibit: `Router R1 configuration
interface GigabitEthernet0/0
 ip ospf priority 99
router ospf 100
 network 10.0.0.0 0.0.0.31 area 0
 network 10.0.0.0 0.0.0.255 area 0`,
	}],
	[344, "four-router-host-route"],
	[356, "r1-r2-r3-shared-lan"],
	[367, "r1-r2-r3-neighbor-discovery"],
	[371, "two-site-serial-file-server"],
	[387, "dual-site-ipv6-isp-file-workstations"],
	[396, "r1-r2-point-to-point"],
	[399, {
		diagram: "ntp-router-mesh",
		exhibit: `Router1(config)#ntp master 7
Router1(config)#ntp server 209.165.200.226
Router2(config)#ntp server 209.165.200.225
Router2(config)#ntp master 7`,
	}],
	[403, {
		diagram: "r1-floating-default-routes",
		hideExhibitImage: true,
		exhibit: `R1(config)#ip route 0.0.0.0 0.0.0.0 172.16.20.2
R1(config)#ip route 0.0.0.0 0.0.0.0 10.0.0.2 20`,
	}],
	[405, "nat-router-lans-internet"],
	[406, {
		diagram: "switch-voice-vlan-phone",
		exhibit: `interface GigabitEthernet1/0/1
 switchport access vlan 11
 switchport mode access
 switchport voice vlan 10
 cdp run
end`,
	}],
	[436, "three-router-specific-host-route"],
	[442, {
		diagram: "internet-router-pc-ipconfig",
		exhibit: `Ethernet adapter Ethernet:
IPv4 Address: 10.2.2.2
Subnet Mask: 255.255.255.248
Default Gateway: 10.2.2.1
DNS Servers: 8.8.8.8`,
	}],
	[479, "cpe-dual-isp"],
	[484, "ipv6-r1-r2-access-lans"],
	[520, {
		diagram: "ospf-four-router-two-area",
		exhibit: `R1#show ip route
O 1.1.1.3/32 [110/2] via 14.1.1.2, FastEthernet0/0
O IA 1.1.1.3/32 [110/3] via 14.1.1.4, FastEthernet0/1`,
	}],
	[522, "site-a-site-b-routing"],
	[530, "r1-r2-r3-multi-lan"],
	[552, "vendor-switch-trunk"],
	[558, "branch-r1-r2-wan"],
	[566, {
		diagram: "dhcp-multi-vlan-topology",
		exhibit: `The DHCP pools serve the VLAN 10 and VLAN 20 subnets. VLAN 10 clients connect to SW1 Fa0/1; relay their DHCP broadcasts to the server at 192.168.202.30 using the VLAN 10 gateway interface.`,
	}],
	[574, "rip-three-router-triangle"],
	[594, "ospf-four-router-two-area"],
	[646, "stp-four-switch-five-link"],
	[647, {
		diagram: "internet-router-pc-ipconfig",
		exhibit: `Ethernet adapter Ethernet:
IPv4 Address: 10.2.2.2
Subnet Mask: 255.255.255.248
Default Gateway: 10.2.2.1
DNS Servers: 8.8.8.8`,
	}],
	[671, "ipv6-city-lan-r1"],
	[725, "stp-four-switch-five-link"],
	[728, "ipv6-city-lan-r1"],
	[736, "qos-ingress-packet-classification"],
	[749, "four-router-protocol-mesh"],
	[751, "ipv6-city-lan-r1"],
	[808, "r1-r2-primary-backup-lans"],
	[833, {
		diagram: "stp-four-switch-user-dns",
		exhibit: `SW1 bridge priority: 32768
SW2 bridge priority: 4096
SW3 bridge priority: 8192
SW4 bridge priority: 12288`,
	}],
	[837, {
		diagram: "stp-four-switch-user-dns",
		exhibit: `SW1 · priority 32768 · MAC 0C:0A:05:22:05:97
SW2 · priority 8192 · MAC 0C:4A:82:07:57:58
SW3 · priority 32768 · MAC 0C:0A:A8:1A:3C:9D
SW4 · priority 8192 · MAC 0C:0A:18:A1:B3:19`,
	}],
	[851, {
		exhibit: `SW1 · priority 8192 · MAC 0C:B4:86:22:42:37
SW2 · priority 8192 · MAC 0C:0B:15:22:05:97
SW3 · priority 4096 · MAC 0C:0B:15:1A:3C:9D
SW4 · priority 4096 · MAC 0C:B0:18:A1:B3:19`,
	}],
	[852, {
		exhibit: `SW1 · priority 32768 · MAC 0C:E4:85:71:03:80
SW2 · priority 4096 · MAC 0C:0E:1A:22:05:97
SW3 · priority 8192 · MAC 0C:E0:A1:1A:3C:9D
SW4 · priority 12288 · MAC 0C:00:18:A1:B3:19`,
	}],
	[864, "ospf-seven-router-bandwidth"],
	[895, "r1-r2-link-local-lans"],
	[934, {
		diagram: "four-router-subnet-growth",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[996, "ospf-multipath-reference-bandwidth"],
	[1011, {
		hideExhibitImage: true,
		exhibit: `ip dhcp excluded-address 192.168.10.1 192.168.10.20
!
ip dhcp pool LAN-POOL
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
 lease 3
!
interface GigabitEthernet0/1
 ip address 192.168.10.1 255.255.255.0
 ip helper-address 172.20.255.11
 no shutdown`,
	}],
	[1084, {
		diagram: "lacp-fastethernet-two-switch",
		exhibit: `SW1
interface FastEthernet0/1
 channel-group 1 mode auto
 switchport trunk encapsulation dot1q
 switchport mode trunk
interface FastEthernet0/2
 channel-group 1 mode auto
 switchport trunk encapsulation dot1q
 switchport mode trunk`,
	}],
	[1088, "switch-vlan200-two-pcs"],
	[1099, { diagram: "stp-four-switch-ring", hideExhibitImage: true }],
	[1119, {
		diagram: "four-router-subnet-growth",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[1125, "three-router-pc-routing"],
	[1167, { diagram: "ospf-four-router-broadcast", hideExhibitImage: true }],
	[1194, { diagram: "vlan-switch-web-server", hideExhibitImage: true }],
	[1199, { diagram: "r1-r2-database-security", hideExhibitImage: true }],
	[1321, {
		exhibit: CCNA_RECREATED_TEXT_EXHIBITS.patOverload,
		hideExhibitImage: true,
	}],
	[13, {
		exhibit: `access-list 101 permit ospf any any
access-list 101 permit tcp any any eq 179
access-list 101 permit tcp any any eq 179 any
access-list 101 permit gre any any
access-list 101 permit esp any any

access-list 101 deny ospf any any
access-list 101 permit tcp 10.1.1.0 0.0.0.255 172.16.1.0 0.0.0.255 eq telnet
access-list 101 permit udp 10.1.1.0 0.0.0.255 172.16.1.0 0.0.0.255 eq 500
access-list 101 permit udp 10.1.1.0 0.0.0.255 172.16.1.0 0.0.0.255 eq 4500
access-list 101 permit ip any any

interface Ethernet0/0
 ip address 10.1.1.25 255.255.255.0
 ip access-group 101 in`,
	}],
	[34, {
		exhibit: `import ncclient

with manager.connect(host='192.168.1.1', port=830,
    username='root', password='test123', allow_agent=False) as m:
    print(m.get_config('running').data_xml)`,
	}],
	[39, {
		diagram: "switch-config-two-column-39",
		hideExhibitImage: true,
	}],
	[545, { exhibitImageCropTop: true }],
	[143, {
		exhibit: `Switch1#show etherchannel summary
Flags: D - down     P - bundled in port-channel
       I - stand-alone s - suspended
       H - Hot-standby (LACP only)
       R - Layer3     S - Layer2
       U - in use     f - failed to allocate aggregator
       u - unsuitable for bundling
       w - waiting to be aggregated
       d - default port

Number of channel-groups in use: 1
Number of aggregators: 1
Group  Port-channel  Protocol  Ports
1      Po1(SD)       LACP      Fa0/2(I) Fa0/1(I)

Switch1#show run
Building configuration...
interface Port-channel1
!
interface FastEthernet0/1
 channel-group 1 mode passive
!
interface FastEthernet0/2
 channel-group 1 mode passive

Switch2#show run
Building configuration...
interface Port-channel1
!
interface FastEthernet0/1
 channel-group 1 mode passive
!
interface FastEthernet0/2
 channel-group 1 mode passive`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[174, {
		exhibit: `Switch#show ip dhcp snooping
Switch DHCP snooping is enabled
Switch DHCP gleaning is disabled
DHCP snooping is configured on following VLANs:
1
DHCP snooping is operational on following VLANs:
1
DHCP snooping is configured on the following L3 Interfaces:
Insertion of option 82 is disabled
circuit-id default format: vlan-mod-port
remote-id: aabb.cc00.6500 (MAC)
Option 82 on untrusted port is not allowed
Verification of hwaddr field is enabled
Verification of giaddr field is enabled
DHCP snooping trust/rate is configured on the following interfaces:
Interface  Trusted  Allow option  Rate limit (pps)

Switch#show ip dhcp snooping statistics detail
Packets Processed by DHCP Snooping = 34
Packets Dropped Because of DHCP = 1
IDB not known = 0
Queue full = 0
Interface is in errdisabled = 0
Rate limit exceeded = 0
Received on untrusted ports = 32
Nonzero giaddr = 0
Source mac not equal to chaddr = 0
No binding entry = 0
Insertion of opt82 fail = 0
Unknown packet = 0
Interface Down = 0
Unknown output interface = 0
Misdirected Packets = 0
Packets with Invalid Size = 0
Packets with Invalid Option = 0`,
	}],
	[185, {
		exhibit: `MacOS# ifconfig
en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500
 options=400<CHANNEL_IO>
 ether f0:18:34:34:34
 inet6 fe80::492:c9f7:57cc:3343%en0 prefixlen 64 secured scopeid 0x6
 inet 10.8.138.14 netmask 0xffffff00 broadcast 10.8.159.255
 nd6 options=201<PERFORMNUD,DAD>
 media: autoselect
 status: active`,
	}],
	[188, {
		exhibit: `R1#show ip route
Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2
       ia - IS-IS inter area, * - candidate default, U - per-user static route
       o - ODR, P - periodic downloaded static route

Gateway of last resort is not set
C 192.168.5.3 is directly connected, Loopback0
10.0.0.0/8 is variably subnetted, 4 subnets, 2 masks
O 10.0.1.3/32 [110/100] via 192.168.0.40, 00:33:32, Serial0
C 10.0.1.0/24 is directly connected, Serial0
O 10.0.1.190/32 [110/5] via 192.168.0.35, 00:33:32, Serial0
O 10.0.1.0/24 [110/10] via 192.168.0.4, 00:33:32, GigabitEthernet0/0
D 10.0.1.0/29 [90/10] via 192.168.0.7, 00:33:32, GigabitEthernet0/0`,
	}],
	[203, {
		exhibit: `R1#show ip route | begin gateway
Gateway of last resort is 209.165.200.254 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 209.165.200.254, Serial0/0/1
172.16.0.0/16 is variably subnetted, 3 subnets, 2 masks
C 172.16.1.0/24 is directly connected, FastEthernet0/0
L 172.16.1.1/32 is directly connected, FastEthernet0/0
EX 172.16.2.0/24 [170/2] via 207.165.200.250, 00:00:13, Serial0/0/0
O 192.168.1.0/24 [110/84437] via 207.165.200.254, 00:00:17, Serial0/0/1
D 192.168.2.0/24 [90/184437] via 207.165.200.254, 00:00:15, Serial0/0/1
E1 192.168.3.0/24 [110/1851437] via 207.165.200.254, 00:00:19, Serial0/0/1
207.165.200.0/24 is variably subnetted, 4 subnets, 2 masks
C 207.165.200.248/30 is directly connected, Serial0/0/0
L 207.165.200.249/32 is directly connected, Serial0/0/0
C 207.165.200.252/30 is directly connected, Serial0/0/1
L 207.165.200.253/32 is directly connected, Serial0/0/1`,
	}],
	[204, {
		diagram: "lacp-fastethernet-two-switch",
		exhibit: `SW1#show run interface fastEthernet0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode on

SW1#show run interface fastEthernet0/2
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode on

SW2#show run interface fastEthernet0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode on

SW2#show run interface fastEthernet0/2
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode on`,
	}],
	[624, {
		hideExhibitImage: true,
		exhibit: `SW1#show run interface fastEthernet0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode active

SW1#show run interface fastEthernet0/2
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200
 channel-group 1 mode active

SW2#show run interface fastEthernet0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode active

SW2#show run interface fastEthernet0/2
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 100,200,300
 channel-group 1 mode active`,
	}],
	[205, {
		exhibit: `Switch2#show lldp
Global LLDP Information
Status: ACTIVE
LLDP advertisements are sent every 30 seconds
LLDP hold time advertised is 120 seconds
LLDP interface reinitialization delay is 2 seconds`,
	}],
	[228, {
		exhibit: `ip domain-name CNAC.com
!
interface GigabitEthernet0/0/0
 ip address 192.168.1.10 255.255.255.0
 duplex auto
 speed auto
!
line vty 0 15
 login local
!
R1#show crypto key mypubkey rsa
R1#show ssh
%No SSHv2 server connections running.
%No SSHv1 server connections running.`,
	}],
	[236, {
		exhibit: `TenGigabitEthernet0/0 is up, line protocol is up
Hardware is BUILT-IN-2T+6X1GE, address is 74a0.2f7a.0123 (bia 74a0.2f7a.0123)
Description: Uplink
Internet address is 10.1.1.1/24
MTU 1500 bytes, BW 10000000 Kbit/sec, DLY 10 usec,
 reliability 255/255, txload 1/255, rxload 1/255
Encapsulation ARPA, loopback not set
Keepalive not supported
Full Duplex, 10000Mbps, link type is force-up, media type is unknown media type
output flow-control is on, input flow-control is on
ART type: ARPA, ARP Timeout 04:00:00
Last input 00:00:00, output 00:05:40, output hang never
Last clearing of "show interface" counters never
Input queue: 0/375/0/0 (size/max/drops/flushes); Total output drops: 0
Queueing strategy: fifo
Output queue: 0/40 (size/max)
5 minute input rate 616000 bits/sec, 1113 packets/sec
5 minute output rate 11213000 bits/sec, 1553 packets/sec
 12662416065 packets input, 12607032232894 bytes, 0 no buffer
Received 14117163 broadcasts (0 IP multicasts)
0 runts, 0 giants, 0 throttles
0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
0 watchdog, 26271385 multicast, 0 pause input
7907770090 packets output, 507279042092 bytes, 0 underruns
0 output errors, 8662414049 collisions, 1 interface resets
0 unknown protocol drops
0 babbles, 0 late collision, 0 deferred
0 lost carrier, 0 no carrier, 0 pause output
0 output buffer failures, 0 output buffers swapped out
1 carrier transitions`,
	}],
	[251, {
		exhibit: `Hardware is ISR4331-3x1GE, address is 5486.bc25.1f70 (bia 5486.bc25.1f70)
Description: << WAN Link >>
Internet address is 192.0.2.2/30
MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec.
reliability 255/255, txload 1/255, rxload 1/255
Encapsulation ARPA, loopback not set
Keepalive not supported
Full Duplex, 1000Mbps, link type is auto, media type is RJ45
output flow control is off, input flow-control is off
ART type: ARPA, ARP Timeout 04:00:00
Last input 00:00:00, output 00:00:11, output hang never
Last clearing of "show interface" counters never
Input queue: 0/375/0/0 (size/max/drops/flushes); Total output drops: 0
Queueing strategy: fifo
Output queue: 0/40 (size/max)
5 minute input rate 7000 bits/sec, 4 packets/sec
5 minute output rate 4000 bits/sec, 4 packets/sec
 22579370 packets input, 8825545968 bytes, 0 no buffer
Received 67 broadcasts (0 IP multicasts)
0 runts, 0 giants, 0 throttles
3612699 input errors, 3612699 CRC, 0 frame, 0 overrun, 0 ignored
0 watchdog, 10747057 multicast, 0 pause input
12072167 packets output, 1697953637 bytes, 0 underruns
0 output errors, 0 collisions, 1 interface resets
6 unknown protocol drops
0 babbles, 0 late collision, 0 deferred
5 lost carrier, 0 no carrier, 0 pause output
0 output buffer failures, 0 output buffers swapped out`,
	}],
	[256, {
		exhibit: `R1# show ip route
Codes:
 C - connected, S - static, I - IGRP, R - RIP, M - mobile, B - BGP, D -
 EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area, N1 - OSPF NSSA
 external type 1, N2 - OSPF NSSA external type 2, E1 - OSPF external type 1,
 E2 - OSPF external type 2, E - EGP
 i - IS-IS, L1 - IS-IS level-1, L2 - IS-IS level-2, * - candidate default,
 U - per-user static route, o - ODR

Gateway of last resort is not set
C 10.0.0.0/8 is directly connected, Loopback0
10.0.0.0/8 is variably subnetted, 4 subnets, 2 masks
O 10.0.1.3/32 [110/100] via 10.0.1.100, 00:39:08, Serial0
C 10.0.1.0/24 is directly connected, Serial0
O 10.0.1.5/32 [110/5] via 10.0.1.50, 00:39:08, Serial0
O 10.0.10.0/24 [110/10] via 10.0.1.4, 00:39:08, GigabitEthernet0/0
D 10.0.10.0/24 [90/10] via 10.0.1.5, 00:39:08, GigabitEthernet0/1`,
	}],
	[259, {
		exhibit: `Router#show run
Building configuration...
Current configuration : 1530 bytes
!
Last configuration change at 11:32:53 UTC Thu Feb 10 2020
upgrade fpd auto
version 15.2
service timestamps debug datetime msec
service timestamps log datetime msec
no service password-encryption
!
hostname Router
!
boot-start-marker
boot-end-marker
!
!
!
no aaa new-model
no ip icmp rate-limit unreachable
!
!
--More--`,
	}],
	[274, {
		exhibit: `Cat9300#show cdp
Global CDP information
Sending CDP packets every 60 seconds
Sending CDP advertisements is enabled
Holdtime is 180 seconds
CDP version 2 advertisements are enabled`,
	}],
	[300, {
		exhibit: `cisco_ospf_vrf {"R1 default":
  ensure => 'present',
  auto_cost => '100',
}`,
	}],
	[310, {
		exhibit: `R1# show ip route | begin gateway
Gateway of last resort is not set

172.16.0.0/16 is variably subnetted, 3 subnets, 2 masks
C 172.16.1.0/24 is directly connected, FastEthernet0/0
L 172.16.1.3/32 is directly connected, FastEthernet0/0
EX 172.16.2.0/24 [170/2] via 207.165.200.250, 00:00:25, Serial0/0/0
O 192.168.1.0/24 [110/84437] via 207.165.200.254, 00:00:17, Serial0/0/1
D 192.168.2.0/24 [90/184437] via 207.165.200.254, 00:00:13, Serial0/0/1
E1 192.168.3.0/24 [110/1851437] via 207.165.200.254, 00:00:19, Serial0/0/1

207.165.200.0/24 is variably subnetted, 4 subnets, 2 masks
C 207.165.200.248/30 is directly connected, Serial0/0/0
L 207.165.200.249/32 is directly connected, Serial0/0/0
C 207.165.200.252/30 is directly connected, Serial0/0/1
L 207.165.200.253/32 is directly connected, Serial0/0/1`,
	}],
	[338, {
		exhibit: `R1#show ip route
Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2
       ia - IS-IS inter area, * - candidate default, U - per-user static route
       o - ODR, P - periodic downloaded static route

Gateway of last resort is not set
10.0.0.0/24 is subnetted, 5 subnets
D 10.1.2.0/24 [90/2170112] via 10.145.20.226, 00:01:33, Serial0/0/0
D 10.1.3.0/24 [90/2170112] via 10.145.20.226, 00:01:33, Serial0/0/0
D 10.1.2.0/25 [90/2170112] via 10.145.20.126, 00:01:33, Serial0/0/0
D 10.1.2.0/25 [90/2170112] via 10.145.20.146, 00:01:33, Serial0/0/0
D 10.1.4.0/25 [90/2170112] via 10.145.20.156, 00:01:33, Serial0/0/0
192.168.1.0/24 is variably subnetted, 2 subnets, 2 masks
C 192.168.10.0/24 is directly connected, GigabitEthernet0/0
C 192.168.21.0/24 is directly connected, GigabitEthernet0/1
10.165.20.0/24 is variably subnetted, 2 subnets, 2 masks
C 10.165.20.224/28 is directly connected, Serial0/0/0
S 10.1.2.112/28 [1/0] via 10.165.20.166`,
	}],
	[345, {
		exhibit: `C:\\Users\\ccnaadmin>ipconfig/all
Windows IP Configuration

   Host Name . . . . . . . . . . . . : DESKTOP-480JBBT
   Primary Dns Suffix  . . . . . . . :
   Node Type . . . . . . . . . . . . : Hybrid
   IP Routing Enabled. . . . . . . . : No
   WINS Proxy Enabled. . . . . . . . : No
   DNS Suffix Search List. . . . . . : arcap.se

Ethernet adapter Ethernet:
   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
   Description . . . . . . . . . . . : Realtek PCIe GBE Family Controller
   Physical Address. . . . . . . . . : 3C-52-82-33-F3-8F
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . . : Yes

Wireless LAN adapter Wi-Fi:
   Connection-specific DNS Suffix  . : arcap.se
   Description . . . . . . . . . . . : Intel(R) Dual Band Wireless-AC 7265
   Physical Address. . . . . . . . . : C8-21-5B-84-F3-EF
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes
   Link-local IPv6 Address . . . . . : fe80::45a1:b3fa:2f37:b37f%2(Preferred)
   IPv4 Address. . . . . . . . . . . : 192.168.1.226(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Lease Obtained. . . . . . . . . . : 3 October 2019 12:28:08 PM
   Lease Expires . . . . . . . . . . : 3 October 2019 7:10:38 PM
   Default Gateway . . . . . . . . . : 192.168.1.100
   DHCP Server . . . . . . . . . . . : 192.168.1.254
   DHCPv6 IAID . . . . . . . . . . . : 466701686
   DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-20-FF-05-55-3C-F3-34-29-20-DF
   DNS Servers . . . . . . . . . . . : 192.168.1.253
                                       192.168.1.254
   NetBIOS over Tcpip. . . . . . . . : Enabled
   Connection-specific DNS Suffix Search List:
                                       arcap.se`,
	}],
	[369, {
		diagram: "switch-port-security-gig0-1",
		exhibit: `SW# conf t
SW(config)#interface gigabitEthernet0/1
SW(config-if)#switchport mode access
SW(config-if)#switchport port-security
SW(config-if)#`,
	}],
	[920, {
		exhibit: `SW1#show spanning-tree vlan 30

VLAN0030
Spanning tree enabled protocol rstp
Root ID    Priority    32798
           Address     0018.7363.4300
           Cost        2
           Port        13 (FastEthernet2/1)
           Hello Time  2 sec
           Max Age     20 sec
           Forward Delay 20 sec

<output omitted>`,
	}],
	[928, {
		exhibit: `R1#show ip route
D 172.16.32.0/27 [90/2938474831] via 20.1.1.1
O 172.16.32.0/19 [110/22847] via 20.1.1.10
R 172.16.32.0/24 [120/2] via 20.1.1.3`,
	}],
	[933, {
		exhibit: `R1#show ip route | begin gateway
Gateway of last resort is 209.165.200.246 to network 0.0.0.0
S*   0.0.0.0/0 [1/0] via 209.165.200.246, Serial0/1/0
          is directly connected, Serial0/1/0
     172.16.0.0/16 is variably subnetted, 2 subnets, 2 masks
S    172.16.3.0/24 [1/0] via 207.165.200.250, Serial0/0/0
O    172.16.3.0/28 [110/84437] via 207.165.200.254, 00:00:30, Serial0/0/1
     207.165.200.0/24 is variably subnetted, 6 subnets, 2 masks
C    207.165.200.244/30 is directly connected, Serial0/1/0
L    207.165.200.245/32 is directly connected, Serial0/1/0
C    207.165.200.248/30 is directly connected, Serial0/0/0
L    207.165.200.249/32 is directly connected, Serial0/0/0
C    207.165.200.252/30 is directly connected, Serial0/0/1
L    207.165.200.253/32 is directly connected, Serial0/0/1`,
	}],
	[1014, {
		exhibit: `R1#show ip route | begin gateway
Gateway of last resort is 209.165.200.246 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 209.165.200.246
  is directly connected, Serial0/0/1

172.16.0.0/16 is variably subnetted, 2 subnets, 2 masks
O 172.16.0.0/24 [110/2] via 207.165.200.250, Serial0/0/0
O 172.16.0.0/28 [110/84437] via 207.165.200.250, Serial0/0/1
O 172.16.0.0/28 [110/84437] via 207.165.200.252, Serial0/0/1

209.165.200.0/24 is variably subnetted, 6 subnets, 2 masks
C 209.165.200.244/30 is directly connected, Serial0/0/0
L 209.165.200.245/32 is directly connected, Serial0/0/0
C 209.165.200.248/30 is directly connected, Serial0/0/0
L 209.165.200.249/32 is directly connected, Serial0/0/0
C 209.165.200.252/30 is directly connected, Serial0/0/1
L 209.165.200.253/32 is directly connected, Serial0/0/1`,
	}],
	[1082, {
		exhibit: `S1#show interface trunk
Port          Mode  Encapsulation  Status    Native vlan
Fa0/1         on    802.1q         trunking  1

Port          Vlans allowed on trunk
Fa0/1         1-1005

Port          Vlans allowed and active in management domain
Fa0/1         1,2

-------------------------------------------------------------------------------
S2#show interface trunk
Port          Mode  Encapsulation  Status    Native vlan
Fa0/1         on    802.1q         trunking  2

Port          Vlans allowed on trunk
Fa0/1         1-4094

Port          Vlans allowed and active in management domain
Fa0/1         1,12`,
	}],
	[1097, {
		exhibit: `SW1#show spanning-tree vlan 30

VLAN0030
Spanning tree enabled protocol rstp
Root ID    Priority    32798
           Address     0018.7363.4300
           Cost        2
           Port        13 (FastEthernet2/1)
           Hello Time  2 sec
           Max Age     20 sec
           Forward Delay 20 sec

<output omitted>`,
	}],
	[1108, {
		exhibit: `SW1#show lacp neighbor
Flags: S - Device is sending Slow LACPDUs
       F - Device is sending Fast LACPDUs
       A - Device is in Active mode
       P - Device is in Passive mode

Channel group 31 neighbors
Partner's information:
                     LACP port
Port  Flags  Priority  Dev ID          Age  Key  Key  Number  State
Et1/1 SP     32768    aabb.cc40.4000  6s   0x0  0x23 0x101   0x3C
Et1/2 SP     32768    aabb.cc40.4000  6s   0x0  0x23 0x102   0x3C`,
	}],
	[1109, {
		exhibit: `Switch#show etherchannel summary
<output omitted>
Group  Port-channel  Protocol  Ports
10     Po10(SU)      LACP      Gi0/0(P) Gi0/1(P)
20     Po20(SU)      LACP      Gi0/2(P) Gi0/3(P)`,
	}],
	[1127, {
		exhibit: `R1#show ip route | begin gateway
Gateway of last resort is 209.165.200.246 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 209.165.200.246, Serial0/0/1
      172.16.0.0/16 is variably subnetted, 3 subnets, 3 masks
O    172.16.0.0/24 [110/38443] via 209.165.200.254, 00:00:33, Serial0/0/0
O    172.16.0.128/25 [110/38443] via 209.165.200.254, 00:00:33, Serial0/0/1
O    172.16.0.192/29 [110/38443] via 209.165.200.254, 00:00:33, Serial0/0/1
      209.165.200.0/24 is variably subnetted, 6 subnets, 2 masks
C    209.165.200.244/30 is directly connected, Serial0/0/0
L    209.165.200.245/32 is directly connected, Serial0/0/0
C    209.165.200.248/30 is directly connected, Serial0/0/0
L    209.165.200.249/32 is directly connected, Serial0/0/0
C    209.165.200.252/30 is directly connected, Serial0/0/1
L    209.165.200.253/32 is directly connected, Serial0/0/1`,
	}],
	[1141, {
		exhibit: `R1#show ip route
D 172.16.32.0/27 [90/2938474831] via 20.1.1.1
O 172.16.32.0/19 [110/22847] via 20.1.1.10
R 172.16.32.0/24 [120/2] via 20.1.1.3`,
	}],
	[1146, {
		exhibit: `R1#show ip route | begin gateway
Gateway of last resort is 209.165.200.246 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 209.165.200.246
  is directly connected, Serial0/0/1

172.16.0.0/16 is variably subnetted, 2 subnets, 2 masks
O 172.16.3.0/24 [110/2] via 207.165.200.250, Serial0/0/0
O 172.16.3.0/28 [110/84437] via 207.165.200.250, Serial0/0/1
O 172.16.3.0/28 [110/84437] via 207.165.200.252, Serial0/0/1

207.165.200.0/24 is variably subnetted, 6 subnets, 2 masks
C 207.165.200.244/30 is directly connected, Serial0/0/0
L 207.165.200.245/32 is directly connected, Serial0/0/0
C 207.165.200.248/30 is directly connected, Serial0/0/0
L 207.165.200.249/32 is directly connected, Serial0/0/0
C 207.165.200.252/30 is directly connected, Serial0/0/1
L 207.165.200.253/32 is directly connected, Serial0/0/1`,
	}],
	[1148, {
		exhibit: `R1(config)#router eigrp 1
R1(config)#network 10.1.1.0 0.0.0.255
R1(config)#network 192.168.0.1 0.0.0.0

R2(config)#interface gi1/1
R2(config-if)#ip address 192.168.0.2 255.255.255.0
R2(config)#router bgp 65001
R2(config-router)#neighbor 192.168.0.1 remote-as 65000
R2(config)#router ospf 1
R2(config-router)#router-id 2.2.2.2
R2(config-router)#network 192.168.1.2 0.0.0.0 area 0
R2(config)#router eigrp 1
R2(config-router)#eigrp router-id 1.1.1.1
R2(config-router)#network 192.168.0.1 0.0.0.0
R2(config)#ip route 10.1.1.0 255.255.255.0 192.168.0.1`,
	}],
	[1149, {
		exhibit: `R1#show ip route
Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2
       ia - IS-IS inter area, * - candidate default, U - per-user static route
       o - ODR, P - periodic downloaded static route

Gateway of last resort is 209.165.202.131 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 209.165.202.131
S 209.165.200.0/27 is subnetted, 1 subnets
  209.165.200.224 [254/0] via 209.165.202.129
S 209.165.201.0/27 is subnetted, 1 subnets
  209.165.201.0 [1/0] via 209.165.202.130`,
	}],
	[1157, {
		hideExhibitImage: true,
		exhibit: CCNA_RECREATED_TEXT_EXHIBITS.routerInterfaceBrief,
	}],
	[1168, {
		exhibit: `R1#show ip ospf int gi0/0
Gi0/0 is up, line protocol is up
Internet Address 10.201.24.8/28, Area 1, Attached via Network Statement
Process ID 100, Router ID 192.168.1.1, Network Type BROADCAST, Cost: 1
Topology-MTID Cost Disabled Shutdown Topology
0 1 no no Base
Transmit Delay is 1 sec, State DR, Priority 1
Designated Router (ID) 192.168.1.1, Interface address 10.201.24.8
No backup designated router on this network
Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
oob-resync timeout 40
Hello due in 00:00:05

R2#show ip ospf int gi0/0
Gi0/0 is up, line protocol is up
Internet Address 10.201.24.1/28, Area 1
Process ID 100, Router ID 172.16.1.1, Network Type BROADCAST, Cost: 1
Transmit Delay is 1 sec, State DR, Priority 1
Designated Router (ID) 172.16.1.1, Interface address 10.201.24.1
No backup designated router on this network
Timer intervals configured, Hello 20, Dead 80, Wait 80, Retransmit 5`,
	}],
	[1169, {
		exhibit: `R1#show ip route
Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2
       ia - IS-IS inter area, * - candidate default, U - per-user static route
       o - ODR, P - periodic downloaded static route

Gateway of last resort is not set
C 10.0.0.0/8 is directly connected, Loopback0
10.0.0.0/8 is variably subnetted, 4 subnets, 2 masks
O 10.0.1.3/32 [110/100] via 10.0.1.3, 00:40:07, Serial0
C 10.0.1.0/24 is directly connected, Serial0
O 10.0.1.4/32 [110/5] via 10.0.1.50, 00:40:07, Serial0
O 10.0.1.5/32 [110/5] via 10.0.1.50, 00:40:07, Serial0
O 10.0.1.4/32 [110/10] via 10.0.1.4, 00:40:07, Serial0`,
	}],
	[1174, {
		exhibit: `C 10.0.0.0/24 is subnetted, 1 subnets
O 10.0.0.0 is directly connected, FastEthernet0/1
D 172.16.0.0/16 is directly connected, FastEthernet0/0
D 192.168.0.0/24 [90/201728] via 172.16.0.2, 00:00:04, FastEthernet0/0`,
	}],
	[1329, "dhcp-relay-r1-r2-server"],
]);

const LEGACY_NATIVE_EXHIBITS = new Map([
	[695, {
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
	}],
	[717, {
		diagram: "ntp-router-mesh",
		exhibit: `Router1(config)#ntp master 7
Router1(config)#ntp server 209.165.200.226
Router2(config)#ntp server 209.165.200.225
Router2(config)#ntp master 7`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[531, {
		diagram: "phone-pc-access-vlan",
		exhibit: `SW#show running-config
interface FastEthernet0/1
 switchport access vlan 15
end

Data VLAN: 15
Voice VLAN: 10`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[355, {
		diagram: "switch-config-two-column-39",
		hideExhibitImage: true,
		hideAfterExhibit: true,
	}],
	[662, {
		diagram: "four-router-host-route",
		exhibit: `R1#show ip route
Gateway of last resort is 10.10.10.2 to network 0.0.0.0

S* 0.0.0.0/0 [1/0] via 10.10.10.2
O 10.10.13.0/25 [110/2] via 10.10.10.2
S 10.10.13.0/25 [108/0] via 10.10.10.10`,
		options: [
			"0.0.0.0/0 [1/0] via 10.10.10.2",
			"10.10.13.0/25 [110/2] via 10.10.10.6",
			"10.10.13.0/25 [110/2] via 10.10.10.2",
			"10.10.13.0/25 [108/0] via 10.10.10.10",
		],
		explanation: "R1 selects the static route for 10.10.13.0/25 via 10.10.10.10. Its administrative distance is 108, lower than OSPF's 110. The default route via 10.10.10.2 is less specific and is used only when no more-specific route matches.",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[657, {
		image: getCcnaExhibitImageByLegacyIndex(657),
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[711, { removeExhibitLeadIn: true }],
	[1025, { removeExhibitLeadIn: true }],
	[701, {
		prompt: "After configuring a new static route on the CPE, the engineer entered the following commands to verify the configuration. When is the static default route installed into the routing table?",
		exhibit: `[The original exhibit omits part of the static-route output. The missing commands and configured administrative distance are unavailable.]
Routing Descriptor Blocks:
* directly connected, via Ethernet0/1
    Route metric is 0, traffic share count is 1

CPE# ping 203.0.113.1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 203.0.113.1, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/1 ms

CPE# show ip route
Gateway of last resort is 198.51.100.1 to network 0.0.0.0
B* 0.0.0.0/0 [20/0] via 198.51.100.1, 00:02:07

198.51.100.0/24 is variably subnetted, 2 subnets, 2 masks
C 198.51.100.0/30 is directly connected, Ethernet0/0
L 198.51.100.2/32 is directly connected, Ethernet0/0

203.0.113.0/24 is variably subnetted, 2 subnets, 2 masks
C 203.0.113.0/30 is directly connected, Ethernet0/1
L 203.0.113.2/32 is directly connected, Ethernet0/1`,
		explanation: "The active eBGP default route has administrative distance 20. A floating static default route with a higher administrative distance is installed when the eBGP route is withdrawn or becomes invalid. The omitted output prevents verification of the static route's exact administrative distance.",
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "partial",
	}],
	[778, {
		removeExhibitLeadIn: true,
	}],
	[382, {
		diagram: "voice-data-vlan300-400",
		hideExhibitImage: true,
		options: [
			"interface GigabitEthernet1/1\n switchport mode access\n switchport access vlan 300\n switchport voice vlan 400",
			"interface GigabitEthernet1/1\n switchport mode access\n switchport access vlan 400\n switchport voice vlan 300",
			"interface GigabitEthernet1/1\n switchport mode trunk\n switchport access vlan 300\n switchport voice vlan 400",
			"interface GigabitEthernet1/1\n switchport mode trunk\n switchport trunk vlan 300\n switchport trunk vlan 400",
		],
	}],
	[500, {
		options: [
			"R14#\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf network broadcast\n ip ospf priority 0\n ip mtu 1400\nrouter ospf 10\n router-id 10.10.1.14\n network 10.10.1.14 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0\n\nR86#\ninterface Loopback0\n ip address 10.10.1.86 255.255.255.255\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip ospf network broadcast\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.86\n network 10.10.1.86 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0",
			"R14#\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf network broadcast\n ip ospf priority 255\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.14\n network 10.10.1.14 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0\n\nR86#\ninterface Loopback0\n ip address 10.10.1.86 255.255.255.255\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip ospf network broadcast\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.86\n network 10.10.1.86 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0",
			"R14#\ninterface Loopback0\n ip ospf 10 area 0\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf network broadcast\n ip ospf 10 area 0\n ip mtu 1500\nrouter ospf 10\n ip ospf priority 255\n router-id 10.10.1.14\n\nR86#\ninterface Loopback0\n ip ospf 10 area 0\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip ospf network broadcast\n ip ospf 10 area 0\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.86",
			"R14#\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf network broadcast\n ip ospf priority 255\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.14\n network 10.10.1.14 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0\n\nR86#\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip ospf network broadcast\n ip mtu 1400\nrouter ospf 10\n router-id 10.10.1.86\n network 10.10.1.86 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0",
		],
	}],
	[532, {
		options: [
			"enable secret priv4t3p4ss\n!\nline console 0\n password p4ssw0rd1\n login\n!\nline vty 0 15\n password s3cr3t2\n login",
			"enable secret privilege 15 priv4t3p4ss\n!\nline console 0\n password p4ssw0rdi\n login\n!\nline vty 0 15\n password s3cr3t2\n login",
			"enable secret priv413p4ss\n!\nline console 0\n password login p4ssw0rd1\n!\nline vty 0 15\n password login s3cr3t2\n login",
			"enable secret priv4t3p4ss\n!\nline console 0\n password p4ssw0rd1\n!\nline vty 0 15\n password s3cr3t2",
		],
	}],
	[622, {
		options: [
			"SW4#\ninterface Gi0/2\n switchport mode trunk\n switchport trunk allowed vlan 14,108\n\nSW11#\ninterface Gi0/2\n switchport mode trunk\n switchport trunk allowed vlan 14,108\n!\ninterface Gi0/1\n switchport mode trunk\n switchport trunk allowed vlan 14,108\n\nSW9#\ninterface Gi0/2\n switchport mode trunk\n switchport trunk allowed vlan 14",
			"SW4\ninterface Gi0/7\n switchport mode trunk\n switchport trunk allowed vlan 108\n!\ninterface Gi0/2\n switchport mode access\n switchport access vlan 14\n\nSW11#\ninterface Gi0/2\n switchport mode trunk\n switchport trunk allowed vlan 14,108\n!\ninterface Gi0/1\n switchport mode trunk\n switchport trunk allowed vlan 14,108\n\nSW9#\ninterface Gi0/2\n switchport mode access\n switchport access vlan 14",
			"SW4\ninterface Gi0/2\n switchport mode trunk\n switchport trunk allowed vlan 14\n\nSW11#\ninterface Gi0/1\n switchport mode trunk\n switchport trunk allowed vlan 14\n\nSW9#\ninterface Gi0/2\n switchport mode trunk\n switchport trunk allowed vlan 108",
			"SW4\ninterface Gi0/2\n switchport mode access\n switchport access vlan 14\n\nSW11#\ninterface Gi0/2\n switchport mode access\n switchport access vlan 14\n!\ninterface Gi0/0\n switchport mode access\n switchport access vlan 14\n!\ninterface Gi0/1\n switchport mode trunk\n\nSW9#\ninterface Gi0/2\n switchport mode access\n switchport access vlan 14",
		],
	}],
	[1130, {
		prompt: "The engineer configured the VLANs on the new AccSw2 switch. A router on-a-stick is connected to both switches. How must the ports be configured on AccSw2 to establish full connectivity between the two switches and for Server1?",
		suppressInlineExhibit: true,
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		options: [
			"interface GigabitEthernet1/3\n switchport mode access\n switchport access vlan 10\n!\ninterface GigabitEthernet1/24\n switchport mode trunk\n switchport trunk allowed vlan 2,10",
			"interface GigabitEthernet1/3\n switchport mode access\n switchport access vlan 10\n!\ninterface GigabitEthernet1/24\n switchport mode trunk",
			"interface GigabitEthernet1/1\n switchport mode access\n switchport access vlan 11\n!\ninterface GigabitEthernet1/24\n switchport mode trunk",
			"interface GigabitEthernet1/1\n switchport access vlan 11\n!\ninterface GigabitEthernet1/24\n switchport mode trunk\n switchport trunk allowed vlan 10,11",
		],
	}],
	[1138, {
		prompt: "Which configuration enables SW2 to establish an LACP EtherChannel?",
		suppressInlineExhibit: true,
		removeExhibitLeadIn: true,
		options: [
			"SW2(config)#interface gigabitEthernet0/1\nSW2(config-if)#channel-group 2 mode active\nSW2(config-if)#interface gigabitEthernet0/2\nSW2(config-if)#channel-group 2 mode desirable",
			"SW2(config)#interface gigabitEthernet0/1\nSW2(config-if)#channel-group 1 mode active\nSW2(config-if)#interface gigabitEthernet0/2\nSW2(config-if)#channel-group 1 mode active",
			"SW2(config)#interface gigabitEthernet0/1\nSW2(config-if)#channel-group 1 mode on\nSW2(config-if)#interface gigabitEthernet0/2\nSW2(config-if)#channel-group 1 mode on",
			"SW2(config)#interface gigabitEthernet0/1\nSW2(config-if)#channel-group 2 mode auto\nSW2(config-if)#interface glgabitEthernet0/2\nSW2(config-if)#channel-group 2 mode auto",
		],
	}],
	[1131, {
		type: "multi",
		options: [
			"ip dhcp snooping\n!\ninterface Port-channel1\n switchport port-security maximum 1\n switchport port-security",
			"ip dhcp snooping vlan 1-4094\nip dhcp snooping\n!\ninterface Port-channel1\n ip dhcp snooping trust",
			"ip dhcp snooping vlan 1-4094\n!\ninterface Port-channel1\n switchport protected\n switchport port-security maximum 1",
			"ip arp inspection trust\n!\ninterface Port-channel1\n switchport port-security maximum 4094\n switchport port-security\n ip verify source mac-check",
			"ip arp inspection vlan 1-4094\n!\ninterface Port-channel1\n ip arp inspection trust",
		],
	}],
	[50, {
		diagram: "router-on-a-stick-vlan20",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[716, {
		diagram: "ipv6-block-r1-r2-716",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[884, {
		diagram: "dhcp-relay-vlan10",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[962, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[802, {
		diagram: "r2-eui64-review-802",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[564, {
		diagram: "r14-r86-static-route-172",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[794, {
		diagram: "candidate-wlc-794-max-clients-review",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[59, {
		diagram: "vtp-transparent-frame-flow",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[405, { diagram: "router-internet-two-lans-four-pcs", hideExhibitImage: true }],
	[452, {
		exhibit: `R3#show ip ospf neighbor
Neighbor ID  Pri  State        Dead Time  Address      Interface
1.1.1.1       1   2WAY/DROTHER 00:00:35   172.16.10.1  GigabitEthernet0/0
2.2.2.2       1   2WAY/DROTHER 00:00:35   172.16.10.2  GigabitEthernet0/0
4.4.4.4       1   FULL/BDR     00:00:35   172.16.10.4  GigabitEthernet0/0
5.5.5.5       1   FULL/DR      00:00:35   172.16.10.5  GigabitEthernet0/0`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[624, {
		exhibit: `R1 OSPF neighbor requirements
Permit only R2 as a neighbor.
Set R1 OSPF priority to 0 so R1 cannot participate in DR/BDR election.
Set R1 router-id to 10.1.1.1.
Permit OSPF (protocol 89) from 10.100.1.2 and block other neighbors.`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "partial",
	}],
	[964, {
		options: [
			"R14#\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf priority 0\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.14\n network 10.10.1.14 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0\n\nR86#\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.86\n network 10.10.1.86 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0",
			"R14#\ninterface Loopback0\n ip ospf 10 area 0\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf priority 255\n ip ospf 10 area 0\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.14\n\nR86#\ninterface Loopback0\n ip ospf 10 area 0\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip ospf 10 area 0\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.86",
			"R14#\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf priority 255\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.14\n network 10.10.1.14 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0\n\nR86#\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip mtu 1400\nrouter ospf 10\n router-id 10.10.1.86\n network 10.10.1.86 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0",
			"R14#\ninterface Loopback0\n ip ospf 10 area 0\ninterface FastEthernet0/0\n ip address 10.73.65.65 255.255.255.252\n ip ospf 10 area 0\n ip mtu 1500\nrouter ospf 10\n router-id 10.10.1.14\n network 10.10.1.14 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0\n\nR86#\ninterface FastEthernet0/0\n ip address 10.73.65.66 255.255.255.252\n ip mtu 1400\nrouter ospf 10\n router-id 10.10.1.86\n network 10.10.1.86 0.0.0.0 area 0\n network 10.73.65.64 0.0.0.3 area 0",
		],
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[663, {
		exhibit: `Windows PC > ipconfig /all (relevant excerpt)

Wireless LAN adapter Wi-Fi:
   IPv4 Address . . . . . . . . . . : 192.168.1.226
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.100
   DHCP Server . . . . . . . . . . . : 192.168.1.254
   DNS Servers . . . . . . . . . . . : 192.168.1.253
                                       192.168.1.254`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[702, {
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
	}],
	[747, {
		exhibit: `R1#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
Internet address is 192.168.1.2/24, Area 0
Process ID 1, Router ID 192.168.1.2, Network Type POINT-TO-POINT, Cost: 1
Hello 15, Dead 20, Retransmit 5

R2#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
Internet address is 192.168.1.1/24, Area 0
Process ID 1, Router ID 10.1.1.1, Network Type POINT-TO-POINT, Cost: 1
Hello 10, Dead 40, Retransmit 5`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[799, {
		diagram: "static-route-three-router-799",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[888, {
		diagram: "ospf-destination-segments-888",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[809, {
		prompt: "R4 must allow Telnet-only remote access. The local account must receive full privileged EXEC access immediately after login. Configure the enable secret by entering it in plain text while ensuring it is stored securely. Which configuration script meets these requirements?",
		type: "single",
		options: [
			"conf t\nusername test1 password testpass1\nenable password level 1 7 Test123\nline vty 0 15\naccounting exec default\ntransport input all",
			"conf t\nusername test1 privilege 15 password testpass1\nenable secret level 15 0 Test123\nline vty 0 15\nlogin local\ntransport input telnet",
			"config t\nusername test1 password testpass1\nenable secret level 1 0 Test123\nline vty 0 15\nlogin authentication\npassword Test123\ntransport input telnet",
			"config t\nusername test1 password testpass1\nenable password level 15 0 Test123\nline vty 0 15\npassword Test123\ntransport input all",
		],
		answer: 1,
		explanation: "Option B is the only configuration that meets every requirement. The username has privilege level 15, so login grants full access immediately; the VTY lines accept Telnet only; and 'enable secret level 15 0' accepts the secret as plain-text input while storing it securely.",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		suppressInlineExhibit: true,
		exhibitQuality: "partial",
	}],
	[1148, {
		exhibitQuality: "source-backed",
	}],
	[1060, {
		prompt: "What does the host do when using the IPv4 Preferred function?",
		exhibit: ` Connection-specific DNS Suffix . :

    Description .................: Intel(R) Ethernet Connection (2) I218-V

    Physical Address.............: D0-50-99-47-A9-7F

    DHCP Enabled.................: Yes

    Autoconfiguration Enabled....: Yes

    Link-local IPv6 Address .....: fe80::8809:9772:c583:6bl8%15(Preferred)

    IPv4 Address.................: 192.168.69.132(Preferred)

    Subnet Mask .................: 255.255.255.0

    Lease Obtained...............: Thursday, January 21, 2021 11:10:46 PM

    Lease Expires ...............: Wednesday, February 3, 2021 11:27:29 AM

    Default Gateway..............: 192.168.69.1

    DHCP Server .................: 192.168.69.1

    DHCPv6 IAID .................: 231755929

    DHCPv6 Client DUID...........: 00-01-00-01-26-D7-BB-3F-D0-50-99-47-A9-7F

    DNS Servers .................: 192.168.69.1

    NetBIOS over Tcpip...........: Enabled`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[1123, {
		prompt: "Which address will the client contact to renew their IP address when the current lease expires?",
		exhibit: ` wireless LAN adapter Wi-Fi

 Connection-specific DNS Suffix
 Description ..........                : Intel(R) dual Band wireless-AC 7265
 Physical Address........              : C8-21-5B-B4-D3-E0
 DHCP Enabled..........                : YES
 Autoconfiguration Enabled . . .: YES
 Link-local IPv6 Address . . . .: fe80::45a1:b3fa:2f37:bf37%2(Preferred)
 IPv4 Address..........                : 192.168.25.103((Preferred)

 Subnet Mask..........                 : 255.255.255.0
 Lease Obtained.........               : June 11, 2019 10:21:31 AM
 Lease Expires .........               : June 12, 2019 10:21:36 AM
 Default Gateway ........              : 192.168.25.1
 DHCP Server ..........                : 192.168.25.100
 DHCPV6 IAID..........                 : 46670168
 DHCPv6 Client DUID.......             : 00-01-00-20-FF-05-55-3C-52-82-33-D3-84
 DNS Servers ..........                : 192.168.25.254

                                              192.168.25.254`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[1190, {
		prompt: "The user has connectivity to devices on network 192.168.3.0/24 but cannot reach users on the network\n10.10.1.0/24. What is the first step to verify connectivity?",
		exhibit: ` C:\\Users\\ADMIN>ipconfig

 Windows IP Configuration

 Ethernet adapter Ethernet:

 <...>

     Physical Address . . . . . . . . . . . : 04-42-1A-EE-AA-5E

     DHCP Enabled . . . . . . . . . . . . . : Yes

     Autoconfiguration Enabled. . . . . . . : Yes

     Link-local IPv6 Address. . . . . . . . :

 fe80::8a79:bcde:34dc:c11e35%(Preferred)

     Ipv4 Address . . . . . . . . . . . . . : 192.168.3.20(Preferred)

     Subnet Mask. . . . . . . . . . . . . . : 255.255.255.0

     Lease Obtained . . . . . . . . . . . . : Thursday, 16 March 2023

 6:25:01 AM

     Lease Expires. . . . . . . . . . . . . : Sunday, 26 March 2023

 4:17:26 PM

     Default Gateway. . . . . . . . . . . . : 192.168.3.1

     DHCP Server. . . . . . . . . . . . . . : 192.168.3.1

     DHCPv6 IAID. . . . . . . . . . . . . . : 201605658

     DHCPv6 Client DUID . . . . . . . . . . : 00-01-00-01-2A-3F-45-34-03-

 13-23-EE-AD-5E

     DNS Servers. . . . . . . . . . . . . . : 10.10.1.254

     NetBIOS over Tcpip . . . . . . . . . . : Enabled`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[1226, {
		prompt: "During initial configuration testing, the Windows workstation PC1 cannot connect with the 172.16.2.0/24\nnetwork. Which set of actions corrects the configuration?",
		exhibit: `Wireless LAN adapter Wi-Fi:

Connection-specific DNS Suffix        . :

Description . . . . . . . . . . . : Intel(R) Wi-Fi 6 AX201 160MHz

Physical Address. . . . . . . . . : AC-63-DA-AC-B4-AD

DHCP Enabled. . . . . . . . . . . : No
Autoconfiguration Enabled . . . . : Yes

IPv6 Address. . . . . . . . . . . : ::70D6:5432:6D8A:90B2(Preferred)
Temporary IPv6 Address. . . . . . : ::dc3f:a66c:f996:bdb9(Preferred)
Link-local IPv6 Address . . . . . : fe80::7096:5693:6d8a:90ba%8(Preferred)

IPv4 Address. . . . . . . . . . . : 172.16.1.8(Preferred)
Subnet Mask. . . . . . . . . . . . : 255.255.255.240
Default Gateway . . . . . . . . . : 172.16.1.1

DHCPv6 IAID. . . . . . . . . . . . : 116155351
DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-2B-BE-0A-47-3C-15-AB-80-12-F6

DNS Servers . . . . . . . . . . . : 172.16.1.3
                                      172.16.1.4
NetBIOS over Tcpip. . . . . : Enabled`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[836, {
		diagram: "candidate-wlc-518",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[837, { hideExhibitImage: true }],
	[839, { hideExhibitImage: true }],
	[840, {
		exhibit: `Site B routing-table evidence
Destination 192.168.0.10 is in 192.168.0.0/24.
The route table does not contain 192.168.0.0/24 or a usable default route.
Traffic from Site B therefore cannot be delivered to Site A.`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[844, {
		prompt: "An engineer must translate the PC1 IP address to 10.199.77.100 and permit PC1 to ping the loopback 0 interface on router R2. Which configuration must be used?",
		exhibit: `R1#
!
interface Loopback0
 ip address 10.1.1.1 255.255.255.255
!
interface FastEthernet0/0
 ip address 10.139.91.1 255.255.255.252
 ip virtual—reassembly in
!
interface FastEthernet1/0
 ip address 172.16.29.1 255.255.255.0
 ip virtual-reassembly in
!
router eigrp 100
 network 10.1.1.1 0.0.0.0
 network 10.139.91.0 0.0.0.3
!
--output suppressed--`,
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[848, {
		exhibit: `[PARTIAL — original source exhibit unavailable.]
PC1 LAN: 172.16.5.0/24
R1-to-R2 transit: 192.168.2.0/24
Destination LAN: 10.10.10.0/24
Available corrected routes in the choices:
10.10.10.0/24 via 192.168.2.3
10.10.10.0/29 via 192.168.2.2
The original link layout and exact split cannot be verified.`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[856, {
		exhibit: `[PARTIAL — original source exhibit unavailable.]
All four MDF-DC switches share the same VLAN and default STP priority.
The lowest MAC address determines the root among equal-priority switches.
Keyed switch: MDF-DC-3
MAC from the choices: 08:0E:18:1A:3C:9D`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[870, {
		exhibit: `SW_1 and SW_12 trunk migration
The two companies use separate network vendors and currently use different trunk encapsulations.
Configure both switch sides for 802.1Q trunking and retain all VLANs across the merged link.
SWx(config-if)# switchport mode trunk
SWx(config-if)# switchport trunk encapsulation dot1q`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[876, {
		exhibit: `[PARTIAL — source and answer labels differ.]
Available after-exhibit LAN: 172.25.0.0/24
Keyed route: 172.25.25.0/24 via 192.168.2.2
The original branch-office network and link address cannot be reconciled, so no additional topology is inferred.`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[883, {
		prompt: "The network engineer is configuring router R2 as a replacement router on the network. After the initial configuration is applied it is determined that R2 failed to show R1 as a neighbor. Which configuration must be applied to R2 to complete the OSPF configuration and enable it to establish the neighbor relationship with R1?",
		exhibit: `R1#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
 Internet address is 192.168.1.2/24, Area 0
 Process ID 1, Router ID 192.168.1.2, Network Type POINT-TO-POINT, Cost: 1
 Transmit Delay is 1 sec, State POINT-TO-POINT,
 Timer intervals configured, Hello 15, Dead 40, Wait 40, Retransmit 5
 Hello due in 00:00:08
 Index 1/1, flood queue length 0
 Next 0x0(0) /0x0(0)
 Last flood scan length is 1, maximum is 1
 Last flood scan time is 0 msec, maximum is 0 msec
 Suppress hello for 0 neighbor(s)

R2#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
 Internet address is 192.168.1.1/24, Area 0
 Process ID 1, Router ID 10.1.1.1, Network Type POINT-TO-POINT, Cost: 1
 Transmit Delay is 1 sec, State POINT-TO-POINT,
 Timer intervals configured, Hello 15, Dead 45, Wait 15, Retransmit 5
 Hello due in 00:00:11
 Index 1/1, flood queue length 0
 Next 0x0(0)/0x0(0)
 Last flood scan length is 1, maximum is 1
 Last flood scan time is 0 msec, maximum is 0 msec
 Suppress hello for 0 neighbor(s)`,
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[884, {
		exhibit: `[PARTIAL / ILLUSTRATIVE — original source exhibit unavailable.]
The available after-exhibit identifies the DHCP server as 192.168.202.30, but none of the keyed ip helper-address choices contains that address. The server address and keyed answer cannot be reconciled.`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[911, {
		diagram: "candidate-wlc-593",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[920, {
		prompt: "The network engineer is configuring router R2 as a replacement router on the network. After the initial configuration is applied it is determined that R2 failed to show R1 as a neighbor. Which configuration must be applied to R2 to complete the OSPF configuration and enable it to establish the neighbor relationship with R1?",
		exhibit: `R1#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
 Internet address is 192.168.1.2/24, Area 0
 Process ID 1, Router ID 192.168.1.2, Network Type POINT-TO-POINT, Cost: 1
 Transmit Delay is 1 sec, State POINT-TO-POINT,
 Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
 Hello due in 00:00:08
 Index 1/1, flood queue length 0
 Next 0x0(0) /0x0(0)
 Last flood scan length is 1, maximum is 1
 Last flood scan time is 0 msec, maximum is 0 msec
 Suppress hello for 0 neighbor(s)

R2#show ip ospf interface g0/0/0
GigabitEthernet0/0/0 is up, line protocol is up
 Internet address is 192.168.1.1/24, Area 0
 Process ID 1, Router ID 10.1.1.1, Network Type POINT-TO-POINT, Cost: 1
 Transmit Delay is 1 sec, State POINT-TO-POINT,
 Timer intervals configured, Hello 15, Dead 40, Wait 40, Retransmit 5
 Hello due in 00:00:11
 Index 1/1, flood queue length 0
 Next 0x0(0)/0x0(0)
 Last flood scan length is 1, maximum is 1
 Last flood scan time is 0 msec, maximum is 0 msec
 Suppress hello for 0 neighbor(s)`,
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[982, {
		diagram: "candidate-wlc-666",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[1041, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[1067, {
		exhibit: `[PARTIAL / ILLUSTRATIVE — original source exhibit unavailable.]
R2 Ethernet0/1 MAC address: 12D8.BAC2.0001
LAN prefix: 2001:DB8:D955:1008::/64`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[1076, {
		diagram: "candidate-wlc-1076",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[1110, {
		diagram: "candidate-wlc-794",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[1148, {
		exhibitQuality: "source-backed",
	}],
	[1159, {
		prompt: "A network engineer started to change default settings on SW1 to allow remote access and has entered the following in the configuration mode:\n\nWhich set of commands are needed to allow only SSH access and hide passwords in the running configuration?",
		exhibit: `SW1#conf t
Enter configuration commands, one per line. End with CNTL/Z.
SW1(config)#enable password test!2E
SW1(config)#line con 0
SW1(config-line)#password Labtest32!
SH1(config-line)#exit
SW1(config)#

 SW1#(config)#line vty 0 15
 SW1#(config-line)#password
 Labtest32!`,
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[1199, {
		diagram: "candidate-wlc-1199-interface",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[1245, {
		diagram: "candidate-wlc-955",
		hideExhibitImage: true,
		exhibitQuality: "illustrative",
	}],
	[830, {
		hideExhibitImage: true,
		hideAfterExhibit: true,
		removeExhibitLeadIn: true,
		exhibitQuality: "source-backed",
	}],
	[835, {
		diagram: "r86-static-route-to-r14-17216-34",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[415, {
		diagram: "r4-mixed-routing",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[421, {
		diagram: "ipv6-three-router-policy",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[460, {
		...DATABASE_NATIVE_EXHIBITS.get(143),
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "partial",
	}],
	[474, {
		diagram: "two-site-r1-r2-wan",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[478, {
		diagram: "wireless-zone-overlap",
		hideExhibitImage: true,
		exhibitQuality: "partial",
	}],
	[486, { hideExhibitImage: true, removeExhibitLeadIn: true, suppressInlineExhibit: true }],
	[489, {
		...DATABASE_NATIVE_EXHIBITS.get(172),
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[496, {
		diagram: "management-server-filter",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[497, {
		diagram: "mpls-qos-branches",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[502, {
		exhibit: `MacOS$ ifconfig
en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500
 options=400<CHANNEL_IO>
 ether f0:18:98:64:60:32
 inet6 fe80::226:c09f:57cc:3343%en0 prefixlen 64 secured scopeid 0x6
 inet 10.8.138.14 netmask 0xffffe000 broadcast 10.8.159.255
 nd6 options=201<PERFORMNUD,DAD>
 media: autoselect
 status: active`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[769, {
		exhibit: `{
  "hostname": "R1",
  "interface": "GigabitEthernet0/0",
  "enabled": true
}`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "illustrative",
	}],
	[963, { image: pcIpConfig963ExhibitImg, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[1114, { image: hostA1114ExhibitImg, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[1187, {
		prompt: "An administrator must add TCP DNS access to the Services ACL while retaining its existing services. Which configuration updates the ACL efficiently?",
		exhibit: `CPE# show ip access-list Services
Extended IP access list Services

10 permit tcp 10.0.0.0 0.255.255.255 any eq www
20 permit tcp 10.0.0.0 0.255.255.255 any eq 443
30 permit udp 10.0.0.0 0.255.255.255 host 198.51.100.11 eq domain
40 deny ip any any log`,
		options: [
			"ip access-list extended Services\n permit tcp 10.0.0.0 0.255.255.255 host 198.51.100.11 eq domain",
			"no ip access-list extended Services\nip access-list extended Services\n 30 permit tcp 10.0.0.0 0.255.255.255 host 198.51.100.11 eq domain",
			"no ip access-list extended Services\nip access-list extended Services\n permit udp 10.0.0.0 0.255.255.255 any eq 53\n permit tcp 10.0.0.0 0.255.255.255 host 198.51.100.11 eq domain\n deny ip any any log",
			"ip access-list extended Services\n 35 permit tcp 10.0.0.0 0.255.255.255 host 198.51.100.11 eq domain",
		],
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[1152, { diagram: "host-internet-connectivity-1152", hideExhibitImage: true, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[1151, { removeExhibitLeadIn: true }],
	[1112, {
		prompt: "VoIP is being implemented in the network using VLAN ID 73 and named ‘VoIP’. Each user needs a Cisco IP phone at their desk. Switchport e0/0 has been configured as an access port in the data VLAN. Cisco Discovery Protocol is enabled globally. Which command sequence completed the configuration?",
		exhibit: `SW_1#show vlan

VLAN  Name                 Status    Ports
----  -------------------  --------  ---------------------------
1     default              active    Et0/2, Et1/0, Et1/0, Et1/3
5     MGMT Vlan             active    Et1/1
6     Server Vlan           active
72    Data Vlan             active    Et0/0
1002  fddi-default         act/unsup
1003  token-ring-default   act/unsup
1004  fddinet-default     act/unsup
1005  trnet-default       act/unsup`,
		options: [
			"vlan 73\nname VoIP\ne0/0\nswitchport trunk allowed vlan 72,73\nswitchport voice vlan 73",
			"vlan 73\nname VoIP\ne0/0\nswitchport mode trunk\nchannel-group 73 mode active",
			"vlan 73\nname VoIP\ne0/0\nswitchport voice vlan 73",
			"vlan73\nname VoIP\ne0/0\nswitchport voice vlan dot1p",
		],
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[1154, { diagram: "candidate-wlc-838", hideExhibitImage: true, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[1170, { image: wlcWpa2Aes1170ExhibitImg, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[1206, { diagram: "candidate-wlc-890", hideExhibitImage: true, exhibitQuality: "source-backed" }],
	[1232, { image: workstationServerFqdn1232ExhibitImg, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[341, { image: patVlan341ExhibitImg, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[340, { image: sw11Vlan340ExhibitImg, hideAfterExhibit: true, exhibitQuality: "source-backed" }],
	[505, {
		exhibit: `R1#show ip route
Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2
       ia - IS-IS inter area, * - candidate default, U - per-user static route
       o - ODR, P - periodic downloaded static route

Gateway of last resort is not set

C    192.168.5.3 is directly connected, Loopback0
10.0.0.0/8 is variably subnetted, 4 subnets, 2 masks
O    10.0.1.3/32 [110/100] via 192.168.0.40, 00:33:32, Serial0
C    10.0.1.0/24 is directly connected, Serial0
O    10.0.1.190/32 [110/50] via 192.168.0.7, 00:33:32, GigabitEthernet0/0
O    10.0.1.0/24 [110/10] via 192.168.0.4, 00:33:32, GigabitEthernet0/0
D    10.0.1.0/28 [90/10] via 192.168.0.7, 00:33:32, GigabitEthernet0/0`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[104, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[507, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[579, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[732, { diagram: "candidate-wlc-414", hideExhibitImage: true, exhibitQuality: "source-backed" }],
	[1143, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[1188, { hideExhibitImage: true, removeExhibitLeadIn: true }],
	[1227, {
		prompt: "Which configuration is needed to configure a WLAN with WPA2 only and with a password that is 63 characters long?",
		hideExhibitImage: true,
		removeExhibitLeadIn: true,
	}],
	[510, {
		diagram: "r1-secure-remote-access",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[519, {
		exhibit: `Router  Interface  Assigned hosts
R7      Fa1/0               923
R8      Fa0/0               225
R9      Fa1/1             3,641`,
		exhibitQuality: "illustrative",
	}],
	[529, {
		diagram: "nat-router-lan-pcs",
		exhibit: `R1#show run
!
interface GigabitEthernet0/0
 ip address 172.16.0.5 255.255.255.0
 duplex auto
 speed auto
!
interface GigabitEthernet0/1
 ip address 209.165.200.130 255.255.255.224
 duplex auto
 speed auto
!
ip nat inside source list 1 interface GigabitEthernet0/1 overload
!
access-list 1 permit 172.16.0.1
access-list 1 permit 172.16.0.2`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[541, {
		diagram: "ospf-r1-r2-r3-broadcast",
		exhibit: `R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address       Interface
192.168.100.2    1    FULL/BDR        00:00:32    192.168.100.2 FastEthernet0/0
192.168.100.3    1    FULL/DR         00:00:31    192.168.100.3 FastEthernet0/0`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[548, {
		diagram: "ospf-backup-route-server",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[551, {
		diagram: "ospf-point-to-point-r1-r2-source",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[554, {
		exhibit: `TenGigabitEthernet0/0 is up, line protocol is up
Hardware is BUILT-IN-2T+6X1GE, address is 74a0.2f7a.6304 (bia 74a0.2f7a.0123)
Description: Uplink
Internet address is 10.1.1.1/24
MTU 1500 bytes, BW 10000000 Kbit/sec, DLY 10 usec,
reliability 255/255, txload 1/255, rxload 1/255
Encapsulation ARPA, loopback not set
Keepalive not supported
Full Duplex, 10000Mbps, link type is force-up, media type is unknown media type
output flow-control is on, input flow-control is on
ARP type: ARPA, ARP Timeout 04:00:00
Last input 00:00:00, output 00:00:40, output hang never
Last clearing of "show interface" counters never
Input queue: 0/375/0/0 (size/max/drops/flushes); Total output drops: 0
Queueing strategy: fifo
Output queue: 0/40 (size/max)
5 minute input rate 8630567 bits/sec, 1369 packets/sec
5 minute output rate 242270 bits/sec, 642 packets/sec
176199615 packets input, 31060561099 bytes, 0 no buffer
Received 35517 broadcasts (0 IP multicasts)
0 runts, 0 giants, 0 throttles
0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
0 watchdog, 12369 multicast, 0 pause input
224199309 packets output, 7494988820 bytes, 0 underruns
0 output errors, 0 collisions, 1 interface resets
0 unknown protocol drops
0 babbles, 0 late collision, 0 deferred
0 lost carrier, 0 no carrier, 0 pause output
0 output buffer failures, 0 output buffers swapped out
1 carrier transitions`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[560, {
		diagram: "pc-switch-link-status",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[562, {
		diagram: "ipv6-ho-isp-cloud",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[563, {
		diagram: "dhcp-client-router-server",
		exhibit: `Router#show run
Building configuration...
!
interface GigabitEthernet0/0
 ip address 10.10.10.1 255.255.255.0
 duplex auto
 speed auto
!
interface GigabitEthernet0/1
 ip address 172.16.2.1 255.255.255.0
 duplex auto
 speed auto
!`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[578, {
		diagram: "wlc-security-80211r-source",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[591, {
		diagram: "dual-wan-site-routing",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[593, {
		diagram: "vlan5-vlan10-four-hosts",
		exhibit: `Switch2(config)#interface fa0/1
Switch2(config-if)#switchport mode dynamic auto
Switch2(config-if)#switchport trunk allowed vlan 5,10`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[599, {
		diagram: "wlc-security-layer2-source",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[602, { diagram: "lacp-three-parallel-switches", hideExhibitImage: true }],
	[603, {
		diagram: "wlc-radius-server-source",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[612, {
		diagram: "wlc-layer2-enterprise-source",
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[616, {
		diagram: "ospf-drother-r1",
		exhibit: `R1#show ip ospf neighbor
Neighbor ID  Pri  State    Dead Time  Address       Interface
192.168.100.2  1  FULL/BDR 00:00:39   192.168.100.2 FastEthernet0/0
192.168.100.3  1  FULL/DR  00:00:32   192.168.100.3 FastEthernet0/0`,
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[621, {
		exhibit: `{
  "Routers": ["R1", "R2", "R3"],
  "Switches": ["SW1", "SW2", "SW3"]
}`,
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[622, {
		exhibit: `SW4#                            SW4
interface Gi0/2                 interface Gi0/7
 switchport mode trunk          switchport mode trunk
 switchport trunk allowed vlan  switchport trunk
 allowed vlan 108`,
		offlineSourceExhibitImages: ["/src/assets/ccna-offline-exams-images/ccna-exhibit-622.png"],
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[627, {
		offlineSourceExhibitImages: ["/src/assets/ccna-offline-exams-images/ccna-exhibit-627.png"],
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
	[629, {
		diagram: "r1-r2-r3-network",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[635, {
		diagram: "dual-circuit-r1-r2-hosts",
		exhibit: `R1#show ip route
Gateway of last resort is 10.10.10.2 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 10.10.10.2

R2#show ip route
Gateway of last resort is 10.10.10.1 to network 0.0.0.0
S* 0.0.0.0/0 [1/0] via 10.10.10.1`,
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[646, {
		diagram: "ospf-two-site-workstations",
		hideExhibitImage: true,
		hideAfterExhibit: true,
		exhibitQuality: "source-backed",
	}],
	[1161, {
		prompt: `Refer to the exhibit.

The active route to 10.220.100.96/27 is learned via BGP from Router D (AD 20). If it becomes unavailable, Router Y has three alternate routes: a floating static route via Router B (AD 105), an OSPF route (AD 110), and an external EIGRP route (AD 170). The routing protocol defaults have not been changed. Which router will Router Y use next?`,
	}],
	[641, {
		offlineSourceExhibitImages: ["/src/assets/ccna-offline-exams-images/ccna-exhibit-641.png"],
		hideExhibitImage: true,
		exhibitQuality: "source-backed",
	}],
]);

export function getBuiltInQuestionByPrompt(prompt) {
	if (typeof prompt !== "string") return null;
	if (/initial configuration testing[\s\S]*172\.16\.2\.0\/24/i.test(prompt)) {
		return {
			exhibit: `Wireless LAN adapter Wi-Fi:

Connection-specific DNS Suffix        . :

Description . . . . . . . . . . . : Intel(R) Wi-Fi 6 AX201 160MHz

Physical Address. . . . . . . . . : AC-63-DA-AC-B4-AD

DHCP Enabled. . . . . . . . . . . : No
Autoconfiguration Enabled . . . . : Yes

IPv6 Address. . . . . . . . . . . : ::70D6:5432:6D8A:90B2(Preferred)
Temporary IPv6 Address. . . . . . : ::dc3f:a66c:f996:bdb9(Preferred)
Link-local IPv6 Address . . . . . : fe80::7096:5693:6d8a:90ba%8(Preferred)

IPv4 Address. . . . . . . . . . . : 172.16.1.8(Preferred)
Subnet Mask. . . . . . . . . . . . : 255.255.255.240
Default Gateway . . . . . . . . . : 172.16.1.1

DHCPv6 IAID. . . . . . . . . . . . : 116155351
DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-2B-BE-0A-47-3C-15-AB-80-12-F6

DNS Servers . . . . . . . . . . . : 172.16.1.3
                                      172.16.1.4
NetBIOS over Tcpip. . . . . : Enabled`,
			hideExhibitImage: true,
			hideAfterExhibit: true,
			removeExhibitLeadIn: true,
			exhibitQuality: "source-backed",
		};
	}
	if (/which configuration enables sw2 to establish an lacp etherchannel/i.test(prompt)) {
		return { hideExhibitImage: true, removeExhibitLeadIn: true };
	}
	if (
		/static route must be configured on r86/i.test(prompt) &&
		/172\.16\.34\.0\/29/i.test(prompt) &&
		/resides on r14/i.test(prompt)
	) {
		return { exhibitDiagram: "r86-static-route-to-r14-17216-34", hideExhibitImage: true };
	}
	if (/which ipv6 configuration is required for r17 to successfully ping the wan interface on r18/i.test(prompt)) {
		return { exhibitDiagram: "candidate-ipv6-wan-159", hideExhibitImage: true };
	}
	if (/configure interfaces gi1\/1 and gi1\/3 on switch sw11/i.test(prompt)) {
		return { exhibitDiagram: "candidate-vlan-roles-24", hideExhibitImage: true };
	}
	if (/configurations for the switch and pcs are complete[\s\S]*vlans 2 and 3 communicate back and forth/i.test(prompt)) {
		return {
			exhibitDiagram: "router-on-a-stick-vlan2-vlan3",
			hideExhibitImage: true,
			hideAfterExhibit: true,
			exhibitQuality: "source-backed",
		};
	}
	if (/which configuration must be applied to the router that configures pat to translate all addresses in vlan 200/i.test(prompt)) {
		return { exhibitDiagram: "pat-vlan-subnetting-100-200", hideExhibitImage: true };
	}
	if (
		/which access list must be applied/i.test(prompt) &&
		/10\.100\.100\.0 0\.0\.0\.255/i.test(prompt) &&
		/192\.168\.0\.0/i.test(prompt)
	) {
		return { exhibitDiagram: "standard-acl-subnet-a-b-gi02", hideExhibitImage: true };
	}
	if (/the ntp server 192\.168\.0\.3 command has been configured on router1/i.test(prompt)) {
		return { exhibitDiagram: "r1-r2-ntp-link", hideExhibitImage: true };
	}
	if (/configure gigabitethernet1\/1 to accommodate voice and data traffic/i.test(prompt)) {
		return { exhibitDiagram: "candidate-voice-data-66", hideExhibitImage: true };
	}
	if (/router a be configured so that it only sends cisco discovery protocol information to router c/i.test(prompt)) {
		return { exhibitDiagram: "candidate-cdp-target-82", hideExhibitImage: true };
	}
	if (/etherchannel to form dynamically between sw1 and sw2/i.test(prompt)) {
		return { exhibitDiagram: "candidate-etherchannel-198", hideExhibitImage: true };
	}
	if (/connections must be blocked from pc2 to the file server/i.test(prompt)) {
		return { exhibitDiagram: "candidate-pc2-file-server-policy-703", hideExhibitImage: true };
	}
	if (/ospf neighbor relationship must be configured using these guidelines/i.test(prompt)) {
		return {
			prompt: `An OSPF neighbor relationship must be configured using these guidelines:\n\n– R1 is only permitted to establish a neighbor with R2.\n– R1 will never participate in DR elections.\n– R1 will use a router-id of 10.1.1.1.\n\nWhich configuration must be used?`,
			suppressInlineExhibit: true,
			hideExhibitImage: true,
			hideAfterExhibit: true,
			removeExhibitLeadIn: true,
			exhibitQuality: "partial",
		};
	}
	if (/all routers in the network are configured correctly/i.test(prompt)) {
		return {
			exhibitQuality: "source-backed",
		};
	}
	const builtInQuestion = BUILT_IN_QUESTION_BY_PROMPT.get(normalizePrompt(prompt));
	if (builtInQuestion) return builtInQuestion;

	if (/router1 routing table has multiple methods to reach 10\.10\.10\.0\/24/i.test(prompt)) {
		return { exhibitDiagram: "routing-protocols-prefix", hideExhibitImage: true };
	}
	if (/ip address configurations must be completed on the dc-1 and hq-1 routers/i.test(prompt)) {
		return {
			exhibitDiagram: "dc-hq-interface-addressing",
			hideExhibitImage: true,
			removeExhibitLeadIn: true,
		};
	}
	if (/router r14 is in the process of being configured[\s\S]*establish a host route to pc\s*10/i.test(prompt)) {
		return {
			exhibitDiagram: "r14-r86-pc10-host-route",
			hideExhibitImage: true,
			hideAfterExhibit: true,
			exhibitQuality: "source-backed",
		};
	}
	if (/routers\s+r14\s+and\s+r86\s+to\s+form\s+an\s+ospfv2\s+adjacency\s+(?:while\s+acting\s+as|and\s+act\s+as)\s+a\s+central\s+point\s+for\s+exchanging\s+ospf\s+information\s+between\s+routers/i.test(prompt)) {
		return {
			exhibitDiagram: "r14-r86-ospf-adjacency",
			hideExhibitImage: true,
			removeExhibitLeadIn: true,
		};
	}
	if (/engineer is configuring the router to provide static nat for the webserver/i.test(prompt)) {
		return {
			diagram: "static-nat-router-webserver",
			exhibit: CCNA_RECREATED_TEXT_EXHIBITS.staticNat,
			hideExhibitImage: true,
		};
	}
	if (/engineer was asked to update a wireless lan controller configuration on a newly deployed ssid/i.test(prompt)) {
		return { exhibitDiagram: "wlc-security-tab-legacy", hideExhibitImage: true };
	}
	if (/an ipv6 address must be obtained automatically on the lan interface on r1/i.test(prompt)) {
		return { exhibitDiagram: "ipv6-dhcpv6-lan" };
	}
	if (/router-y#show ip route[\s\S]*pc a is communicating with another device at ip address/i.test(prompt)) {
		return {
			hideExhibitImage: true,
			hideAfterExhibit: true,
			removeExhibitLeadIn: true,
			exhibitQuality: "source-backed",
		};
	}
	return null;
}

const PRESERVE_TOPOLOGY_AFTER_EXHIBIT_LEGACY_INDEXES = new Set([
	44, 51, 62, 84, 339, 508, 509, 566, 586, 588, 645,
]);

const TOPOLOGY_EXHIBIT_RECREATIONS_BY_LEGACY_INDEX = new Map(
	CCNA_TOPOLOGY_EXHIBIT_RECREATIONS
		.map(({ legacyIndex, diagram }) => [legacyIndex, {
			diagram,
			hideExhibitImage: true,
			hideAfterExhibit: !PRESERVE_TOPOLOGY_AFTER_EXHIBIT_LEGACY_INDEXES.has(legacyIndex),
			removeExhibitLeadIn: true,
		}]),
);

export function applyNativeExhibit(question) {
	const builtInQuestion = getBuiltInQuestionByPrompt(question?.prompt);
	let promptLegacyIndex;
	if (typeof question?.prompt === "string") {
		if (/local access for r4 must be established/i.test(question.prompt)) {
			promptLegacyIndex = 809;
		} else if (/automatic neighbor discovery must be disabled on the r5 gi0\/1 interface/i.test(question.prompt)) {
			promptLegacyIndex = 486;
		} else if (/^\s*What is the issue with the(?: interface)?\s*\??\s*$/i.test(question.prompt) &&
			Array.isArray(question?.options) &&
			question.options.some((option) => /cable disconnect/i.test(String(option))) &&
			question.options.some((option) => /duplex mismatch/i.test(String(option)))) {
			promptLegacyIndex = 1086;
		} else if (/engineer configured the vlans on the new accsw2 switch[\s\S]*full connectivity between the two switches and for server1/i.test(question.prompt)) {
			promptLegacyIndex = 1130;
		} else if (/which configuration enables sw2 to establish an lacp etherchannel/i.test(question.prompt)) {
			promptLegacyIndex = 1138;
		} else if (/engineer configures interface fa0\/1 on sw1 and sw2[\s\S]*native vlan to be set to a nondefault value/i.test(question.prompt)) {
			promptLegacyIndex = 1025;
		} else if (/after configuring a new static route on the cpe[\s\S]*static default route installed into the routing table/i.test(question.prompt)) {
			promptLegacyIndex = 701;
		} else if (/engineer must configure gigabitethernet1\/1 to accommodate voice and data traffic/i.test(question.prompt)) {
			promptLegacyIndex = 382;
		} else if (/routers r14 and r86 to form an ospfv2 adjacency[\s\S]*central point for exchanging ospf information/i.test(question.prompt)) {
			promptLegacyIndex = 500;
		} else if (/factory-default router with these (?:three )?passwords/i.test(question.prompt)) {
			promptLegacyIndex = 532;
		} else if (/configuration establishes a successful ping from pc2 to pc7 without interruption/i.test(question.prompt)) {
			promptLegacyIndex = 622;
		} else if (/floating static route on an external eigrp network[\s\S]*destination subnet is the \/29 on the lan interface of r86[\s\S]*command must be executed on r14/i.test(question.prompt)) {
			promptLegacyIndex = 824;
		} else if (/wlan to connect with the 172\.16\.10\.0\/24 network on vlan 20[\s\S]*limit the number of devices[\s\S]*userwl ssid to 125/i.test(question.prompt)) {
			promptLegacyIndex = 794;
		} else if (/primary route across gi0\/0 is configured on both routers[\s\S]*secondary route/i.test(question.prompt)) {
			promptLegacyIndex = 591;
		} else if (/ipv6 is being implemented within the enterprise[\s\S]*dynamic assignment using the assigned ipv6 block/i.test(question.prompt)) {
			promptLegacyIndex = 716;
		} else if (/which switch becomes the root bridge/i.test(question.prompt) &&
			Array.isArray(question?.options) && question.options.some((option) => /0f:d7:9e:13:ab:82/i.test(String(option)))) {
			promptLegacyIndex = 962;
		} else if (/what commands are needed to add a subinterface to ethernet0\/0 on r1[\s\S]*vlan 20[\s\S]*10\.20\.20\.1/i.test(question.prompt)) {
			promptLegacyIndex = 50;
		} else if (/an ospf neighbor relationship must be configured using these guidelines/i.test(question.prompt)) {
			promptLegacyIndex = 624;
		} else if (/all interfaces are configured with duplex auto and ip ospf network broadcast[\s\S]*routers r14 and r86 to form an ospfv2 adjacency/i.test(question.prompt)) {
			promptLegacyIndex = 964;
		} else if (/the route for 10\.220\.100\.96\/27 has been very unstable/i.test(question.prompt)) {
			promptLegacyIndex = 1161;
		} else if (/what is represented by[\s\S]*r1[\s\S]*sw1[\s\S]*within the json output/i.test(question.prompt)) {
			promptLegacyIndex = 621;
		} else if (/between which zones do wireless users expect to experience intermittent connectivity/i.test(question.prompt)) {
			promptLegacyIndex = 478;
		} else if (/which address will the client contact to renew their ip address when the current lease expires/i.test(question.prompt)) {
			promptLegacyIndex = 1123;
		} else if (/what does the host do when using the ipv4 preferred function/i.test(question.prompt)) {
			promptLegacyIndex = 1060;
		} else if (/the user has connectivity to devices on network 192\.168\.3\.0\/24/i.test(question.prompt)) {
			promptLegacyIndex = 1190;
		} else if (/users need to connect to the wireless network with ieee 802\.11r-compatible devices/i.test(question.prompt)) {
			promptLegacyIndex = 578;
		} else if (/what must be configured to enable 802\.11w on the wlan/i.test(question.prompt)) {
			promptLegacyIndex = 599;
		} else if (/which configuration is needed to configure a wlan with wpa2 only[\s\S]*password that is 63 characters long/i.test(question.prompt)) {
			promptLegacyIndex = 1227;
		} else if (/after running the code in the exhibit[\s\S]*netconf server[\s\S]*only the interface.s configuration/i.test(question.prompt)) {
			promptLegacyIndex = 350;
		} else if (/configured ip addressing details to investigate a firewall rule issue[\s\S]*en0 interface/i.test(question.prompt)) {
			promptLegacyIndex = 502;
		} else if (/router a is elected as the dr for ospf area 0/i.test(question.prompt)) {
			promptLegacyIndex = 507;
		} else if (/must be applied so that only switch 1 sends lacp initiation packets/i.test(question.prompt)) {
			promptLegacyIndex = 579;
		} else if (/which configuration establishes a layer 2 lacp etherchannel when applied to both switches/i.test(question.prompt)) {
			promptLegacyIndex = 602;
		} else if (/voip is being implemented in the network using vlan id 73[\s\S]*which command sequence completed the configuration/i.test(question.prompt)) {
			promptLegacyIndex = 1112;
		} else if (/this acl is configured to allow client access only to http, https, and dns services via udp[\s\S]*which configuration updates the acl efficiently/i.test(question.prompt)) {
			promptLegacyIndex = 1187;
		} else if (/how many json objects are presented/i.test(question.prompt)) {
			promptLegacyIndex = 769;
		} else if (/newly configured pc fails to connect to the internet using tcp port 80 to www\.cisco\.com/i.test(question.prompt)) {
			promptLegacyIndex = 963;
		} else if (/what is preventing host a from reaching the internet/i.test(question.prompt)) {
			promptLegacyIndex = 1114;
		} else if (/which configuration parameter is preventing host c from reaching the internet/i.test(question.prompt)) {
			promptLegacyIndex = 1152;
		} else if (/secure preshared key based ssid using wpa2/i.test(question.prompt) && /2\.4 ghz and 5 ghz/i.test(question.prompt)) {
			promptLegacyIndex = 1154;
		} else if (/after the engineer selects the wpa \+ wpa2 option from the layer 2 security tab/i.test(question.prompt)) {
			promptLegacyIndex = 1170;
		} else if (/settings must be verified on workstation 1[\s\S]*fully qualified domain name/i.test(question.prompt)) {
			promptLegacyIndex = 1232;
		} else if (/configuration must be applied to the router that configures pat to translate all addresses in vlan 200/i.test(question.prompt)) {
			promptLegacyIndex = 341;
		} else if (/router r1 is running three different routing protocols[\s\S]*172\.16\.32\.1/i.test(question.prompt)) {
			promptLegacyIndex = 104;
		} else if (/which ipv6 address configuration must be applied to the router fa0\/1 interface[\s\S]*unique 64-bit ipv6 address/i.test(question.prompt)) {
			promptLegacyIndex = 562;
		} else if (/static route must be configured on r14[\s\S]*172\.21\.34\.0\/25/i.test(question.prompt)) {
			promptLegacyIndex = 564;
		} else if (/ipv6 address for the lan segment on router r2 must be configured using the eui-64 format/i.test(question.prompt) &&
			Array.isArray(question?.options) && question.options.some((option) => /D8D2:1009:10A0:ABFF:FECC:1/i.test(String(option)))) {
			promptLegacyIndex = 802;
		} else if (/dhcp server is configured with a dhcp pool for each of the subnets represented/i.test(question.prompt)) {
			promptLegacyIndex = 884;
		} else if (/which switch becomes the root bridge/i.test(question.prompt) &&
			Array.isArray(question?.options) && question.options.some((option) => /00:10:a1:03:42:e8/i.test(String(option)))) {
			promptLegacyIndex = 1041;
		} else if (/which functionalities will this ssid have while being used by wireless clients/i.test(question.prompt)) {
			promptLegacyIndex = 1206;
		} else if (/which switch becomes the root of the spanning tree for vlan 110/i.test(question.prompt) &&
			/switch 1[\s\S]*32778[\s\S]*switch 4[\s\S]*64000/i.test(question.prompt)) {
			promptLegacyIndex = 339;
		} else if (/which set of commands must be applied to the two switches to configure an lacp layer 2 etherchannel/i.test(question.prompt)) {
			promptLegacyIndex = 1016;
		} else if (/ip subnet must be configured on each router[\s\S]*provides enough addresses for the number of assigned hosts[\s\S]*no more than 10% growth/i.test(question.prompt)) {
			promptLegacyIndex = 519;
		} else if (/the dhcp server and clients are connected to the same switch[\s\S]*clients on vlan 1/i.test(question.prompt)) {
			promptLegacyIndex = 491;
		} else if (/attempted arp spoofing attack[\s\S]*port-channel1[\s\S]*choose two/i.test(question.prompt)) {
			promptLegacyIndex = 1131;
		} else if (/which configuration enables an etherchannel to form dynamically between sw1 and sw2/i.test(question.prompt)) {
			promptLegacyIndex = 515;
		} else if (/network engineer configures the cisco wlc to authenticate local wireless clients against a radius\s+server/i.test(question.prompt)) {
			promptLegacyIndex = 603;
		} else if (/highest encryption and authentication\s+using domain credentials from ldap/i.test(question.prompt)) {
			promptLegacyIndex = 612;
		} else if (/what configuration on r1 denies ssh access from pc-1 to any r1 interface/i.test(question.prompt)) {
			promptLegacyIndex = 160;
		} else if (/clients on the wlan are required to use 802\.11r/i.test(question.prompt)) {
			promptLegacyIndex = 679;
		} else if (/how many objects are present in the given json-encoded data/i.test(question.prompt)) {
			promptLegacyIndex = 682;
		} else if (/single wlan to process the client data traffic without sending it to the wlc/i.test(question.prompt)) {
			promptLegacyIndex = 695;
		} else if (/preconfigured secret key and ssid and must have a secured key hashing algorithm/i.test(question.prompt)) {
			promptLegacyIndex = 1304;
		} else if (/what is the next-hop ip address for r2 so that pc2 reaches the application server via eigrp/i.test(question.prompt)) {
			promptLegacyIndex = 852;
		}
	}
	const matchedLegacyIndex = promptLegacyIndex ?? findLegacyExhibitIndex(question);
	const legacyIndex = matchedLegacyIndex ?? question?.legacyIndex;
	const identifiedLegacyIndex = matchedLegacyIndex ?? question?.legacyIndex;
	const bankIdLegacyIndex = getCcnaLegacyIndexByBankId(question?.bankId);
	const expectedBankLegacyIndex = bankIdLegacyIndex ?? question?.bankId;
	const canUseBankIdExhibit = identifiedLegacyIndex === undefined ||
		Number(identifiedLegacyIndex) === Number(expectedBankLegacyIndex);
	const topologyExhibit = TOPOLOGY_EXHIBIT_RECREATIONS_BY_LEGACY_INDEX.get(legacyIndex);
	const promptSpecificExhibit = typeof question?.prompt === "string"
		? /floating static route on an external eigrp network[\s\S]*destination subnet is the \/29 on the lan interface of r86[\s\S]*command must be executed on r14/i.test(question.prompt)
			? TOPOLOGY_EXHIBIT_RECREATIONS_BY_LEGACY_INDEX.get(824)
			: /wlan to connect with the 172\.16\.10\.0\/24 network on vlan 20[\s\S]*limit the number of devices[\s\S]*userwl ssid to 125/i.test(question.prompt)
				? LEGACY_NATIVE_EXHIBITS.get(794)
				: /clients on the wlan are required to use 802\.11r/i.test(question.prompt)
					? {
						diagram: "wlc-80211r-fast-transition-679",
						hideExhibitImage: true,
						exhibitQuality: "source-backed",
					}
					: /users will be using a preconfigured secret key and ssid[\s\S]*aaa server must not be used for the user authentication method/i.test(question.prompt)
						? {
							diagram: "wlc-psk-sha2-source-1304",
							hideExhibitImage: true,
							exhibitQuality: "source-backed",
						}
						: /must add a subnet for a new office that will add 20 users[\s\S]*minimize wasting addresses/i.test(question.prompt)
							? {
								diagram: "four-router-subnet-growth",
								hideExhibitImage: true,
								hideAfterExhibit: true,
								exhibitQuality: "source-backed",
							}
				: null
		: null;
	const legacySourceQuestion = matchedLegacyIndex !== undefined
		? CCNA_LEGACY_QUESTIONS.find((candidate) => candidate.legacyIndex === matchedLegacyIndex)
		: undefined;
	const parsedPrompt = !question?.exhibit && typeof question?.prompt === "string"
		? splitPromptExhibit(question.prompt)
		: null;
	const hasPlaceholderOptions = Array.isArray(question?.options) && question.options.length > 1 &&
		question.options.every((option) => /^Option [A-H]$/i.test(String(option).trim()));
	const needsOptionRecovery = !Array.isArray(question?.options) || question.options.length < 2 || hasPlaceholderOptions;
	const parsedOptions = needsOptionRecovery && typeof question?.prompt === "string"
		? parseFormattedOptions(question.prompt) ??
			(legacySourceQuestion?.prompt && legacySourceQuestion.prompt !== question.prompt
				? parseFormattedOptions(legacySourceQuestion.prompt) ??
					parseFormattedOptions(legacySourceQuestion.prompt, { offline: true })
				: null)
		: null;
	const matchedLegacyNativeExhibit = matchedLegacyIndex !== undefined
		? LEGACY_NATIVE_EXHIBITS.get(matchedLegacyIndex)
		: undefined;
	const legacyNativeExhibit = matchedLegacyNativeExhibit ?? LEGACY_NATIVE_EXHIBITS.get(legacyIndex);
	const candidateBankIdForLegacyIndex = CCNA_RECREATED_CANDIDATE_EXHIBIT_BANK_IDS_BY_LEGACY_INDEX.get(legacyIndex);
	const candidateNativeExhibit = candidateBankIdForLegacyIndex === undefined
		? undefined
		: CCNA_RECREATED_CANDIDATE_EXHIBITS.get(candidateBankIdForLegacyIndex);
	const candidateHasNativeExhibit = typeof candidateNativeExhibit?.exhibit === "string" ||
		typeof candidateNativeExhibit?.diagram === "string";
	const legacyHasNativeExhibit = typeof legacyNativeExhibit === "string" ||
		typeof legacyNativeExhibit?.exhibit === "string" ||
		typeof legacyNativeExhibit?.diagram === "string";
	const legacyExhibitIsImageOnly = typeof legacyNativeExhibit === "object" &&
		legacyNativeExhibit !== null &&
		Boolean(legacyNativeExhibit.image) &&
		typeof legacyNativeExhibit.exhibit !== "string" &&
		typeof legacyNativeExhibit.diagram !== "string";
	const currentDatabaseExhibit = candidateHasNativeExhibit && !legacyHasNativeExhibit
		? {
			...(typeof legacyNativeExhibit === "object" && legacyNativeExhibit !== null ? legacyNativeExhibit : {}),
			...candidateNativeExhibit,
			...(legacyExhibitIsImageOnly ? { image: undefined } : {}),
		}
		: matchedLegacyNativeExhibit ??
		(canUseBankIdExhibit ? CCNA_RECREATED_CANDIDATE_EXHIBITS.get(question?.bankId) : undefined) ??
		LEGACY_NATIVE_EXHIBITS.get(legacyIndex) ??
		(canUseBankIdExhibit ? DATABASE_NATIVE_EXHIBITS.get(question?.bankId) : undefined);
	const databaseExhibit = promptSpecificExhibit ?? (topologyExhibit
		? {
			...(currentDatabaseExhibit && typeof currentDatabaseExhibit === "object" ? currentDatabaseExhibit : {}),
			...topologyExhibit,
		}
		: currentDatabaseExhibit);
	const questionOverride = typeof databaseExhibit === "object" ? databaseExhibit : {};
	const exhibitDiagram = (typeof databaseExhibit === "string" ? databaseExhibit : databaseExhibit?.diagram) ??
		builtInQuestion?.exhibitDiagram;
	const databaseExhibitImage = typeof databaseExhibit === "object" ? databaseExhibit.image : undefined;
	const suppressInlineExhibit = databaseExhibit?.suppressInlineExhibit === true;
	const exhibit = suppressInlineExhibit
		? undefined
		: (typeof databaseExhibit === "object" ? databaseExhibit.exhibit : undefined) ?? parsedPrompt?.exhibit;
	const hasNativeTextExhibit = typeof exhibit === "string";
	const hasTerminalTextExhibit = hasNativeTextExhibit ||
		typeof question?.exhibit === "string" ||
		typeof builtInQuestion?.exhibit === "string";
	const sourceImageIndex = Number(/ccna-exhibit-(\d+)(?:-[^/?#.]*)?\.(?:png|jpe?g|webp|svg)(?:[?#].*)?$/i.exec(
		String(question?.exhibitImage ?? question?.imageUrl ?? ""),
	)?.[1]);
	const hasRecreatedExhibit = Boolean(hasTerminalTextExhibit || exhibitDiagram || typeof parsedPrompt?.exhibit === "string");
	const hasLegacySourceImage = Number.isInteger(sourceImageIndex) ||
		Number(legacyIndex) === bankIdLegacyIndex ||
		(!question?.exhibitImage && !question?.imageUrl && /^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\b/i.test(question?.prompt ?? ""));
	const hasMatchingNativeExhibitImage = hasRecreatedExhibit && !databaseExhibitImage && hasLegacySourceImage;
	const hasMappedTopologyAfterExhibit = Boolean(exhibitDiagram &&
		/TOPOLOGY/i.test(question?.afterExhibit?.title ?? "") &&
		!PRESERVE_TOPOLOGY_AFTER_EXHIBIT_LEGACY_INDEXES.has(legacyIndex));
	const hideExhibitImage = databaseExhibit?.hideExhibitImage === true ||
		hasMappedTopologyAfterExhibit ||
		hasMatchingNativeExhibitImage ||
		builtInQuestion?.hideExhibitImage === true;
	const exhibitImage = databaseExhibitImage ?? (!hideExhibitImage && !exhibitDiagram &&
		/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\b/i.test(question?.prompt ?? "")
		? getCcnaExhibitImageByLegacyIndex(legacyIndex) ?? getCcnaExhibitImageByBankId(question?.bankId)
		: undefined);
	const hideAfterExhibit = databaseExhibit?.hideAfterExhibit === true ||
		hasMappedTopologyAfterExhibit ||
		builtInQuestion?.hideAfterExhibit === true;
	const hasVisibleExhibit = Boolean(exhibitDiagram || exhibitImage || hasNativeTextExhibit ||
		(question?.exhibit && !suppressInlineExhibit) || (!hideAfterExhibit && (question?.afterExhibit?.text || question?.afterExhibit?.imageUrl)) ||
		typeof parsedPrompt?.exhibit === "string");
	const removeExhibitLeadIn = databaseExhibit?.removeExhibitLeadIn === true ||
		builtInQuestion?.removeExhibitLeadIn === true ||
		typeof parsedPrompt?.exhibit === "string" ||
		(/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\b/i.test(question?.prompt ?? "") && !hasVisibleExhibit);
	const sourcePrompt = legacySourceQuestion && !/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\b/i.test(question?.prompt ?? "")
		? splitPromptExhibit(legacySourceQuestion.prompt).prompt
		: undefined;
	const recoverTruncatedPrompt = typeof sourcePrompt === "string" &&
		normalizeExhibitLookupPrompt(legacySourceQuestion.prompt).includes(normalizeExhibitLookupPrompt(question.prompt));
	const hasQuestionOverride = ["type", "items", "choices", "options", "answer"].some((key) =>
		Object.prototype.hasOwnProperty.call(questionOverride, key),
	) || Boolean(parsedOptions);
	const recoveredOptions = Object.prototype.hasOwnProperty.call(questionOverride, "options")
		? questionOverride.options
		: parsedOptions ? Object.values(parsedOptions.options) : question?.options;
	const answerIsValidForRecoveredOptions = question?.type === "multi"
		? Array.isArray(question.answer) && question.answer.length > 0 &&
			question.answer.every((answer) => Number.isInteger(answer) && answer >= 0 && answer < (recoveredOptions?.length ?? 0))
		: Number.isInteger(question?.answer) && question.answer >= 0 && question.answer < (recoveredOptions?.length ?? 0);
	const recoveredAnswer = !answerIsValidForRecoveredOptions &&
		(legacySourceQuestion?.type ?? "single") === (question?.type ?? "single") &&
		(question?.type === "multi"
			? Array.isArray(legacySourceQuestion?.answer) && legacySourceQuestion.answer.length > 0 &&
				legacySourceQuestion.answer.every((answer) => Number.isInteger(answer) && answer >= 0 && answer < (recoveredOptions?.length ?? 0))
			: Number.isInteger(legacySourceQuestion?.answer) && legacySourceQuestion.answer >= 0 && legacySourceQuestion.answer < (recoveredOptions?.length ?? 0))
		? legacySourceQuestion.answer
		: undefined;
	if (!exhibitDiagram && !exhibitImage && !hasNativeTextExhibit && !hideExhibitImage && !hideAfterExhibit &&
		!removeExhibitLeadIn && !databaseExhibit?.exhibitImageCropTop && !hasQuestionOverride && !recoverTruncatedPrompt) {
		return legacyIndex !== question?.legacyIndex && legacyIndex !== undefined
			? { ...question, legacyIndex }
			: question;
	}
	const promptCandidate = typeof databaseExhibit?.prompt === "string"
		? databaseExhibit.prompt
		: typeof parsedOptions?.prompt === "string"
			? parsedOptions.prompt
		: typeof sourcePrompt === "string"
			? sourcePrompt
		: typeof parsedPrompt?.exhibit === "string"
			? parsedPrompt.prompt.replace(/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\.?\s*/i, "")
			: question?.prompt;
	const prompt = typeof promptCandidate === "string" && removeExhibitLeadIn
		? promptCandidate.replace(/^\s*Refer\s+(?:to\s+)?(?:the\s+)?exhibits?\.?\s*/i, "")
		: promptCandidate;

	return {
		...question,
		...(legacyIndex !== question?.legacyIndex && legacyIndex !== undefined
			? { legacyIndex }
			: {}),
		...(Object.prototype.hasOwnProperty.call(questionOverride, "type") ? { type: questionOverride.type } : {}),
		...(Object.prototype.hasOwnProperty.call(questionOverride, "items") ? { items: questionOverride.items } : {}),
		...(Object.prototype.hasOwnProperty.call(questionOverride, "choices") ? { choices: questionOverride.choices } : {}),
		...(Object.prototype.hasOwnProperty.call(questionOverride, "options")
			? { options: questionOverride.options }
			: parsedOptions ? { options: Object.values(parsedOptions.options) } : {}),
		...(Object.prototype.hasOwnProperty.call(questionOverride, "answer") ? { answer: questionOverride.answer } : {}),
		...(recoveredAnswer !== undefined ? { answer: recoveredAnswer } : {}),
		...(Object.prototype.hasOwnProperty.call(questionOverride, "explanation") ? { explanation: questionOverride.explanation } : {}),
		...(Array.isArray(databaseExhibit?.offlineSourceExhibitImages)
			? { offlineSourceExhibitImages: databaseExhibit.offlineSourceExhibitImages }
			: {}),
		...(typeof prompt === "string" ? { prompt } : {}),
		...(databaseExhibit || exhibitDiagram || hideExhibitImage
			? { exhibitImage: exhibitImage ?? undefined }
			: {}),
		...(hideExhibitImage ? { hideExhibitImage: true } : {}),
		...(suppressInlineExhibit ? { suppressInlineExhibit: true } : {}),
		...(suppressInlineExhibit ? { exhibit: undefined } : {}),
		...(hideAfterExhibit ? { afterExhibit: undefined, hideAfterExhibit: true } : {}),
		...(exhibitDiagram ? { exhibitDiagram } : {}),
		...(databaseExhibit?.exhibitImageCropTop ? { exhibitImageCropTop: true } : {}),
		...(hasNativeTextExhibit ? { exhibit, nativeExhibitText: true } : {}),
		...(databaseExhibit?.exhibitQuality || builtInQuestion?.exhibitQuality
			? { exhibitQuality: databaseExhibit?.exhibitQuality ?? builtInQuestion?.exhibitQuality }
			: {}),
		...(databaseExhibit?.matchStyle
			? { matchStyle: databaseExhibit.matchStyle }
			: {}),
		...(builtInQuestion?.exhibit ? { exhibit: builtInQuestion.exhibit } : {}),
	};
}
