const textExhibit = (exhibit, exhibitQuality = "source-backed", prompt) => ({
  exhibit,
  exhibitQuality,
  hideExhibitImage: true,
  ...(prompt ? { prompt } : {}),
});

const diagramExhibit = (diagram, exhibitQuality = "illustrative") => ({
  diagram,
  exhibitQuality,
  hideExhibitImage: true,
});

export const CCNA_TOPOLOGY_EXHIBIT_RECREATIONS = [
  [339, "stp-hq-four-switch"],
  [415, "r4-mixed-routing"],
  [824, "r14-r86-eigrp-floating-route"],
  [852, "eigrp-three-router-pc-server"],
  [504, "printer-switch-dtp"],
  [507, "routers-abc-ospf-dr"],
  [508, "host-switch-mac-table"],
  [531, "phone-pc-access-vlan"],
  [551, "ospf-point-to-point-r1-r2-source"],
  [586, "voice-vlan-two-switch"],
  [588, "backup-route-r1-r2-r3"],
  [651, "ospf-four-router-election"],
  [704, "two-router-four-pc-macs"],
  [770, "etherchannel-three-switch"],
  [856, "stp-four-switch-square"],
  [1089, "stp-four-switch-mesh"],
  [1186, "inter-vlan-routing-sw1"],
  [44, "two-switch-two-pc-trunk"],
  [52, "pc-file-server-two-switch"],
  [84, "redundant-switch-network"],
  [91, "static-route-two-site"],
  [331, "two-switch-four-workstations"],
  [389, "isp-wan-r1"],
  [421, "ipv6-three-router-policy"],
  [497, "mpls-qos-branches"],
  [509, "switch-vlan2-mac-table"],
  [510, "r1-secure-remote-access"],
  [566, "lan-primary-backup-isps"],
  [645, "switch-vlan200-two-pcs"],
  [662, "four-router-host-route"],
  [717, "ntp-router-mesh"],
  [723, "nat-router-lans-internet"],
  [760, "internet-router-pc-ipconfig"],
  [797, "cpe-dual-isp"],
  [834, "r14-r86-pc10-host-route"],
  [835, "r86-static-route-to-r14-17216-34"],
  [838, "ospf-four-router-two-area"],
  [840, "site-a-site-b-routing"],
  [848, "r1-r2-r3-multi-lan"],
  [912, "ospf-four-router-two-area"],
  [62, "stp-four-switch-five-link"],
  [1065, "four-router-protocol-mesh"],
  [1180, "ospf-seven-router-bandwidth"],
  [1225, "router-on-a-stick-vlan2-vlan3"],
  [51, "switch-vlan200-two-pcs"],
  [157, "vlan-switch-web-server"],
  [290, "dhcp-relay-r1-r2-server"],
  [1232, "workstation1-r1-switches-dns-server1"],
].map(([legacyIndex, diagram]) => ({
  legacyIndex,
  diagram,
  hideExhibitImage: true,
  hideAfterExhibit: true,
}));

export const CCNA_RECREATED_CANDIDATE_EXHIBIT_BANK_IDS_BY_LEGACY_INDEX = new Map([
  [1114, 798],
  [875, 557],
  [1154, 838],
]);

export const JSON_OBJECT_COUNT_EXHIBIT = textExhibit(`! Illustrative JSON reconstruction; the original payload is unavailable.
{
  "aaaUser": {
    "attributes": { "name": "user1" },
    "children": [
      {
        "aaaUserRole": {
          "attributes": { "name": "operator" },
          "children": [
            {
              "aaaUserRole": {
                "attributes": { "name": "read-only" }
              }
            }
          ]
        }
      }
    ]
  }
}`, "illustrative");

export const CCNA_RECREATED_CANDIDATE_EXHIBITS = new Map([
  [516, { hideAfterExhibit: true }],
  [517, { hideAfterExhibit: true }],
  [24, diagramExhibit("candidate-vlan-roles-24", "source-backed")],
  [29, diagramExhibit("candidate-acl-sources-29", "partial")],
  [66, diagramExhibit("candidate-voice-data-66", "partial")],
  [82, diagramExhibit("candidate-cdp-target-82", "partial")],
  [159, diagramExhibit("candidate-ipv6-wan-159", "partial")],
  [169, textExhibit(`Neighbor discovery task context
R5 Gi0/1: disable neighbor discovery
R5 Gi0/2: permit neighbor discovery
R6 Gi0/2: IP address not present in the live question record`, "partial")],
  [198, diagramExhibit("candidate-etherchannel-198", "partial")],
  [161, diagramExhibit("wireless-zone-overlap", "partial")],
  [260, diagramExhibit("candidate-wlc-260", "partial")],
  [281, diagramExhibit("candidate-wlc-281", "source-backed")],
  [285, diagramExhibit("candidate-wlc-285", "source-backed")],
  [294, diagramExhibit("candidate-wlc-294", "source-backed")],
  [303, textExhibit(`{
  "Routers": ["R1", "R2", "R3"],
  "Switches": ["SW1", "SW2", "SW3"]
}`)],
  [361, diagramExhibit("candidate-wlc-361", "source-backed")],
  [364, textExhibit(`! Illustrative JSON reconstruction; the original payload is unavailable.
{
  "aaaUser": {
    "attributes": { "name": "user1" },
    "children": [
      {
        "aaaUserRole": {
          "attributes": { "name": "operator" },
          "children": [
            {
              "aaaUserRole": {
                "attributes": { "name": "read-only" }
              }
            }
          ]
        }
      }
    ]
  }
}`, "illustrative")],
  [377, diagramExhibit("candidate-wlc-377", "source-backed")],
  [384, diagramExhibit("candidate-wlc-384", "source-backed")],
  [402, textExhibit(`{
  "myCar": {
    "name": "thunder",
    "wheels": ["good", "good", "pressureLow", "warning"],
    "gasLight": false
  },
  "oldCar": {
    "name": "sleepy",
    "wheels": ["pressureLow", "pressureLow", "pressureLow", "pressureLow"],
    "color": "rust"
    "gasLight": true
  },
  "newCar": {
    "name": "lightning",
    "wheels": ["pressureLow", "good", "pressureLow", "good"],
    "color": "blue"
    "gasLight": true
  }
}`, "source-backed", "In which structure does the word “warning” directly reside?")],
  [414, diagramExhibit("candidate-wlc-414", "source-backed")],
  [451, textExhibit(`! Illustrative one-object JSON; original content is unavailable.
{ "example": "one JSON object" }`, "illustrative")],
  [481, diagramExhibit("candidate-static-route", "illustrative")],
  [518, diagramExhibit("candidate-wlc-518", "source-backed")],
  [570, {
    diagram: "ospf-destination-segments-888",
    hideExhibitImage: true,
    hideAfterExhibit: true,
    exhibitQuality: "illustrative",
  }],
  [593, diagramExhibit("candidate-wlc-593", "source-backed")],
  [557, textExhibit(`Network topology - IP address assignment

R7 FastEthernet1/0
Subnet: 10.88.31.64/26 (255.255.255.192)
Range: 10.88.31.64-10.88.31.127
Broadcast: 10.88.31.127

R8 FastEthernet0/0
Subnet: 10.19.63.80/28 (255.255.255.240)
Range: 10.19.63.80-10.19.63.95
Broadcast: 10.19.63.95

R9 FastEthernet1/1
Subnet: 10.23.98.128/27 (255.255.255.224)
Range: 10.23.98.128-10.23.98.159
Broadcast: 10.23.98.159`, "source-backed")],
  [633, textExhibit(`R1#show interfaces GigabitEthernet1
GigabitEthernet1 is up, line protocol is up
  Hardware is CSR vNIC, address is 5000.0004.0000 (bia 5000.0004.0000)
  Internet address is 192.168.1.1/24
  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec,
  reliability 255/255, txload 1/255, rxload 1/255
  Encapsulation ARPA, loopback not set
  Keepalive set (10 sec)
  Full Duplex, 1000Mbps, link type is auto, media type is RJ45`,
  "source-backed",
  "Which format matches the Modified EUI-64 IPv6 interface address for the network 2001:db8::/64?")],
  [666, diagramExhibit("candidate-wlc-666", "source-backed")],
  [703, diagramExhibit("candidate-pc2-file-server-policy-703", "illustrative")],
  [712, diagramExhibit("candidate-wlc-712", "source-backed")],
  [760, diagramExhibit("candidate-wlc-760", "source-backed")],
  [794, diagramExhibit("candidate-wlc-794", "source-backed")],
  [798, textExhibit(`! Partial reconstruction; host IP and gateway values were not recoverable.
Windows host A network settings
IPv4 address:             not recoverable
Default gateway:          configured correctly
Preferred DNS server:     192.168.1.254
Alternate DNS server:     196.1.38.254
Expected DNS server:      196.1.38.132`, "partial")],
  [840, textExhibit(`Site B routing-table evidence
Destination 192.168.0.10 is in 192.168.0.0/24.
The route table does not contain 192.168.0.0/24 or a usable default route.
Traffic from Site B therefore cannot be delivered to Site A.`, "source-backed")],
  [624, textExhibit(`R1 OSPF neighbor requirements
Permit only R2 as a neighbor.
Set R1 OSPF priority to 0 so R1 cannot participate in DR/BDR election.
Set R1 router-id to 10.1.1.1.
Permit OSPF (protocol 89) from 10.100.1.2 and block other neighbors.`, "partial")],
  [870, textExhibit(`SW_1 and SW_12 trunk migration
The two companies use separate network vendors and currently use different trunk encapsulations.
Configure both switch sides for 802.1Q trunking and retain all VLANs across the merged link.
SWx(config-if)# switchport mode trunk
SWx(config-if)# switchport trunk encapsulation dot1q`, "source-backed")],
  [810, textExhibit(`{
  "Cisco Devices": [
    {
      "name": "ASA - Security Device",
      "name": "Cisco 1100 ASR Router",
      "name": "Cisco 6800 Switch"
    }
  ]
`,
  "source-backed",
  "What is missing from this output for it to be executed?")],
  [827, diagramExhibit("candidate-wlc-827", "source-backed")],
  [832, diagramExhibit("candidate-router2-route-sources-832", "illustrative")],
  [836, diagramExhibit("candidate-host-c-gateway", "source-backed")],
  [838, diagramExhibit("candidate-wlc-838", "source-backed")],
  [854, diagramExhibit("candidate-wlc-854", "source-backed")],
  [872, diagramExhibit("candidate-wlc-872", "source-backed")],
  [883, diagramExhibit("candidate-wlc-883", "source-backed")],
  [890, diagramExhibit("candidate-wlc-890", "source-backed")],
  [911, diagramExhibit("candidate-wlc-911", "source-backed")],
  [924, diagramExhibit("candidate-workstation-fqdn-924", "partial")],
  [955, diagramExhibit("candidate-wlc-955", "partial")],
  [992, diagramExhibit("candidate-wlc-992", "source-backed")],
  [1015, diagramExhibit("candidate-wlc-1015", "source-backed")],
  [1096, {
    ...textExhibit(`SW2
vtp domain cisco
vtp mode transparent
vtp password test
interface fastethernet0/1
 description connection to SW1
 switchport mode trunk
 switchport trunk encapsulation
 dot1q`),
    diagram: "vtp-transparent-frame-flow",
  }],
  [1197, {
    diagram: "r1-ssh-acl-pc1",
    hideExhibitImage: true,
    exhibitQuality: "source-backed",
  }],
  [1254, textExhibit(`%PM-4-ERR_DISABLE: psecure-violation error detected on Fa0/1, putting Fa0/1 in err-disable state
%PORT_SECURITY-2-PSECURE_VIOLATION: Security violation occurred, caused by MAC address 00AA.1AB9.D22F on port FastEthernet0/1
%LINKPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to down
%LINK-3-UPDOWN: Interface FastEthernet0/1, changed state to down`,
  "source-backed",
  "Which port security violation mode is configured on interface Fa0/1?")],
  [1330, textExhibit(`SW1#show running-config
ip arp inspection vlan 2-10
interface FastEthernet0/1
 ip arp inspection trust`,
  "partial",
  "If the network environment is operating normally, which type of device must be connected to interface FastEthernet 0/1?")],
]);
