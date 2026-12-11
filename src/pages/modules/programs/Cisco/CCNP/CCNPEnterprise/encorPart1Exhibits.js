const red = "#b42318";

export const ENCOR_PART1_EXHIBITS = {
	2: {
		exhibit: `{
  "ip": {
    "access-list": {
      "ios-acl:extended": {
        "ios-acl:name": "ato",
        "ios-acl:[Blank 1]": {
          "ios-acl:sequence": "111111",
          "ios-acl:ace-rule": {
            "ios-acl:action": "[Blank 2]",
            "ios-acl:protocol": "[Blank 3]",
            "ios-acl:any": "",
            "ios-acl:[Blank 4]": ""
          }
        }
      }
    }
  }
}`,
	},
	4: {
		exhibitDiagram: {
			title: "Router B access-list topology",
			viewBox: { x: 0, y: 0, width: 1100, height: 440 },
			nodes: [
				{ id: "net-a", kind: "network", name: "10.100.1.0/24", x: 90, y: 110 },
				{ id: "router-a", kind: "router", name: "Router A", x: 350, y: 110 },
				{ id: "router-b", kind: "router", name: "Router B", x: 700, y: 110 },
				{ id: "net-b1", kind: "network", name: "10.100.2.0/24", x: 1000, y: 55 },
				{ id: "net-b2", kind: "network", name: "10.100.3.0/24", x: 1000, y: 180 },
				{ id: "router-c", kind: "router", name: "Router C", x: 350, y: 330 },
				{ id: "net-c", kind: "network", name: "10.100.4.0/24", x: 90, y: 330 },
			],
			links: [
				{ from: "net-a", to: "router-a", color: red },
				{ from: "router-a", to: "router-b", color: red, label: "192.168.2.0/24", fixedLabel: true, labelX: 525, labelY: 45 },
				{ from: "router-a", to: "router-c", color: red, label: "192.168.1.0/24", fixedLabel: true, labelX: 225, labelY: 220 },
				{ from: "router-c", to: "router-b", color: red, label: "192.168.3.0/24", fixedLabel: true, labelX: 525, labelY: 270 },
				{ from: "router-b", to: "net-b1", color: red },
				{ from: "router-b", to: "net-b2", color: red },
				{ from: "router-c", to: "net-c", color: red },
			],
			annotations: [
				{ x: 445, y: 88, text: "G0/0/0  .1", fontSize: 12, fontWeight: 700 },
				{ x: 620, y: 88, text: "G0/0/0  .2", fontSize: 12, fontWeight: 700 },
				{ x: 375, y: 220, text: "G0/0/1  .1", fontSize: 12, fontWeight: 700 },
				{ x: 375, y: 290, text: "G0/0/0  .2", fontSize: 12, fontWeight: 700 },
				{ x: 705, y: 220, text: "G0/0/1  .2", fontSize: 12, fontWeight: 700 },
				{ x: 920, y: 75, text: "G0/0/2", fontSize: 12, fontWeight: 700 },
				{ x: 920, y: 165, text: "G0/0/3", fontSize: 12, fontWeight: 700 },
			],
		},
	},
	6: {
		exhibit: `import json

data = {
    "measurement": "cpmCPUTotal1minRev",
    "collectionInterval": "default",
    "tagCount": "0",
    "policy": None,
    "devices": [{"model": "Cisco 3500 Series WLC", "ipv4": "10.10.20.52"}]
}

obj = json.[Blank 1]([Blank 2], [Blank 3])
print(obj)`,
	},
	15: {
		exhibit: `switch>enable
switch#configure terminal
switch(config-if)#interface GigabitEthernet1/10
switch(config-if)#switchport mode trunk
switch(config-if)#switchport trunk allowed vlan 10,20,30
switch(config-if)#exit
switch(config)#monitor session 1 type erspan-source
switch(config-mon-erspan-src)#description source1
switch(config-mon-erspan-src)#source vlan 10
switch(config-mon-erspan-src)#source vlan 20
switch(config-mon-erspan-src)#filter vlan 30
switch(config-mon-erspan-src)#destination
switch(config-mon-erspan-src-dst)#erspan-id 100
switch(config-mon-erspan-src-dst)#origin ip address 10.1.0.1
switch(config-mon-erspan-src-dst)#ip prec 5
switch(config-mon-erspan-src-dst)#ip ttl 32
switch(config-mon-erspan-src-dst)#mtu 1500
switch(config-mon-erspan-src-dst)#ip address 10.10.0.1
switch(config-mon-erspan-src-dst)#vrf 1
switch(config-mon-erspan-src-dst)#no shutdown
switch(config-mon-erspan-src-dst)#end`,
	},
	16: {
		exhibit: `event manager applet CONF_CHANGE
  [Blank 1] "SYS-5-CONFIG_I"
  action 1.0 cli command "[Blank 2]"
  action 2.0 cli command "show clock [Blank 3]:ConfSave.txt"
  action 3.0 syslog priority informational msg "Configuration changed"`,
	},
	17: {
		exhibitDiagram: {
			title: "OSPF areas and route summary topology",
			viewBox: { x: 0, y: 0, width: 1120, height: 560 },
			zones: [
				{ shape: "ellipse", x: 330, y: 270, rx: 285, ry: 225, fill: "#d8f4f4", stroke: "#49b8c2", label: "OSPF Area 1", labelX: 270, labelY: 90, fontSize: 18 },
				{ shape: "ellipse", x: 820, y: 270, rx: 225, ry: 165, fill: "#fff2a8", stroke: "#e5cf52", label: "OSPF Area 0", labelX: 830, labelY: 150, fontSize: 18 },
			],
			nodes: [
				{ id: "new-york", kind: "router", name: "New York", x: 300, y: 105 },
				{ id: "chicago", kind: "router", name: "Chicago", x: 120, y: 270 },
				{ id: "la", kind: "router", name: "LA", x: 300, y: 435 },
				{ id: "atlanta", kind: "router", name: "Atlanta", x: 565, y: 270, details: ["Lo3: 3.3.3.3/32"] },
				{ id: "dallas", kind: "router", name: "Dallas", x: 930, y: 270, details: ["Lo4: 4.4.4.4/32"] },
			],
			links: [
				{ from: "new-york", to: "chicago", color: red },
				{ from: "new-york", to: "atlanta", color: red },
				{ from: "chicago", to: "atlanta", color: red },
				{ from: "la", to: "atlanta", color: red },
				{ from: "atlanta", to: "dallas", color: red },
			],
			annotations: [
				{ x: 170, y: 160, text: "192.168.0.0/24", textAnchor: "middle", fontSize: 12 },
				{ x: 425, y: 145, text: "192.168.1.0/24", textAnchor: "middle", fontSize: 12 },
				{ x: 345, y: 292, text: "192.168.2.0/24", textAnchor: "middle", fontSize: 12 },
				{ x: 425, y: 390, text: "192.168.3.0/24", textAnchor: "middle", fontSize: 12 },
				{ x: 745, y: 245, text: "192.168.4.0/24", textAnchor: "middle", fontSize: 12 },
				{ x: 300, y: 145, text: "S0/0  F0/0", textAnchor: "middle", fontSize: 11 },
				{ x: 120, y: 310, text: "S0/0  F0/0", textAnchor: "middle", fontSize: 11 },
				{ x: 300, y: 475, text: "F0/0", textAnchor: "middle", fontSize: 11 },
			],
		},
		exhibit: `Dallas#show ip route ospf
3.0.0.0/32 is subnetted, 1 subnets
O    3.3.3.3 [110/40001] via 192.168.4.3, 00:33:32, FastEthernet0/0
O IA 192.168.0.0/24 [110/145535] via 192.168.4.3, 00:33:32, FastEthernet0/0
O IA 192.168.1.0/24 [110/80000] via 192.168.4.3, 00:33:32, FastEthernet0/0
O IA 192.168.2.0/24 [110/80000] via 192.168.4.3, 00:33:32, FastEthernet0/0
O IA 192.168.3.0/24 [110/44000] via 192.168.4.3, 00:33:32, FastEthernet0/0`,
	},
	20: {
		exhibitDiagram: {
			title: "HSRP active gateway topology",
			viewBox: { x: 0, y: 0, width: 1180, height: 440 },
			nodes: [
				{ id: "client", kind: "host", name: "PC", x: 80, y: 215, details: [".100"] },
				{ id: "gateway-switch", kind: "switch", name: "GW", x: 265, y: 215, details: ["172.30.110.1/24"] },
				{ id: "r1", kind: "router", name: "R1", x: 470, y: 125, details: ["172.30.110.2"] },
				{ id: "r2", kind: "router", name: "R2", x: 470, y: 300, details: ["172.30.110.3"] },
				{ id: "wan", kind: "network", name: "192.168.100.0/24", x: 700, y: 215 },
				{ id: "ext-router", kind: "router", name: "EXT-RTR", x: 900, y: 215 },
				{ id: "internet", kind: "network", shape: "cloud", name: "INTERNET", x: 1080, y: 215 },
			],
			links: [
				{ from: "client", to: "gateway-switch", color: red },
				{ from: "gateway-switch", to: "r1", color: red, label: "Fa0/0", fixedLabel: true, labelX: 360, labelY: 135 },
				{ from: "gateway-switch", to: "r2", color: red, label: "Fa0/0", fixedLabel: true, labelX: 360, labelY: 280 },
				{ from: "r1", to: "wan", color: red, label: "Fa0/1", fixedLabel: true, labelX: 580, labelY: 145 },
				{ from: "r2", to: "wan", color: red, label: "Fa0/1", fixedLabel: true, labelX: 580, labelY: 280 },
				{ from: "wan", to: "ext-router", color: red, label: "G0/0" },
				{ from: "ext-router", to: "internet", color: red },
			],
			annotations: [
				{ x: 470, y: 70, text: "Standby", textAnchor: "middle", fontSize: 13 },
				{ x: 470, y: 365, text: "Active", textAnchor: "middle", fontSize: 13 },
			],
		},
		exhibit: `R1
interface Fa0/0
 ip address 172.30.110.2
 standby 1 ip 172.30.110.1

R2
interface Fa0/0
 ip address 172.30.110.3
 standby 1 ip 172.30.110.1`,
	},
	25: {
		exhibitPanels: [
			`R2#show ip ospf neighbor

R2#show ip ospf interface fastEthernet1/1
FastEthernet1/1 is up, line protocol is up
 Internet Address 192.168.0.5/30, Area 0
 Process ID 1, Router ID 10.0.0.5, Network Type BROADCAST, Cost: 1
 Transmit Delay is 1 sec, State DR, Priority 1
 Designated Router (ID) 10.0.0.5, Interface address 192.168.0.5
 No backup designated router on this network
 Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
  oob-resync timeout 40
 Hello due in 00:00:00
 Supports Link-local Signaling (LLS)
 Cisco NSF helper support enabled
 IETF NSF helper support enabled
 Index 2/2, flood queue length 0
 Next 0x0(0)/0x0(0)
 Last flood scan length is 0, maximum is 0
 Last flood scan time is 0 msec, maximum is 0 msec
 Neighbor Count is 0, Adjacent neighbor count is 0
 Suppress hello for 0 neighbor(s)

R2#ping 192.168.0.6 df-bit size 1500
Type escape sequence to abort.
Sending 5, 1500-byte ICMP Echos to 192.168.0.6, timeout is 2 seconds
Packet sent with the DF bit set
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 8/12/16 ms`,
			`R3#show ip ospf neighbor

R3#show ip ospf interface fastEthernet1/1
FastEthernet1/1 is up, line protocol is up
 Internet Address 192.168.0.6/29, Area 0
 Process ID 1, Router ID 10.0.0.3, Network Type BROADCAST, Cost: 1
 Transmit Delay is 1 sec, State DR, Priority 1
 Designated Router (ID) 10.0.0.3, Interface address 192.168.0.6
 No backup designated router on this network
 Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
  oob-resync timeout 40
 Hello due in 00:00:05
 Supports Link-local Signaling (LLS)
 Cisco NSF helper support enabled
 IETF NSF helper support enabled
 Index 2/2, flood queue length 0
 Next 0x0(0)/0x0(0)
 Last flood scan length is 0, maximum is 0
 Last flood scan time is 0 msec, maximum is 0 msec
 Neighbor Count is 0, Adjacent neighbor count is 0
 Suppress hello for 0 neighbor(s)

R3#ping 192.168.0.5 df-bit size 1500
Type escape sequence to abort.
Sending 5, 1500-byte ICMP Echos to 192.168.0.5, timeout is 2 seconds
Packet sent with the DF bit set
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 8/12/16 ms`,
		],
	},
	26: {
		exhibitDiagram: {
			title: "Branch and central-site WAN topology",
			viewBox: { x: 0, y: 0, width: 1150, height: 560 },
			nodes: [
				{ id: "branch-r2", kind: "router", name: "R2", x: 200, y: 115 },
				{ id: "branch-sw", kind: "switch", name: "SW2", x: 200, y: 280 },
				{ id: "branch-phone1", kind: "phone", name: "Phone 1", x: 115, y: 385 },
				{ id: "branch-phone2", kind: "phone", name: "Phone 2", x: 285, y: 385 },
				{ id: "branch-pc1", kind: "host", name: "PC1", x: 115, y: 500 },
				{ id: "branch-pc2", kind: "host", name: "PC2", x: 285, y: 500 },
				{ id: "central-r1", kind: "router", name: "R1", x: 735, y: 115 },
				{ id: "central-sw", kind: "switch", name: "SW1", x: 735, y: 280 },
				{ id: "ftp-server", kind: "host", name: "FTP Server", x: 625, y: 405, details: ["172.16.1.0/24"] },
				{ id: "web-server", kind: "host", name: "Web Server", x: 845, y: 405 },
			],
			links: [
				{ from: "branch-r2", to: "branch-sw", color: red, label: "Gi0/1" },
				{ from: "branch-sw", to: "branch-phone1", color: red, label: "Gi0/2" },
				{ from: "branch-sw", to: "branch-phone2", color: red, label: "Gi0/3" },
				{ from: "branch-phone1", to: "branch-pc1", color: red },
				{ from: "branch-phone2", to: "branch-pc2", color: red },
				{ from: "branch-r2", to: "central-r1", color: red, offset: -18, label: "172.16.250.0/30", fixedLabel: true, labelX: 470, labelY: 65 },
				{ from: "branch-r2", to: "central-r1", color: red, offset: 18, label: "172.16.250.4/30", fixedLabel: true, labelX: 470, labelY: 160 },
				{ from: "central-r1", to: "central-sw", color: red, label: "Gi0/1" },
				{ from: "central-sw", to: "ftp-server", color: red, label: "Gi0/1" },
				{ from: "central-sw", to: "web-server", color: red, label: "Gi0/2" },
			],
			annotations: [
				{ x: 200, y: 215, text: "Branch", textAnchor: "middle", fontSize: 15, fontWeight: 700 },
				{ x: 735, y: 215, text: "Central Site", textAnchor: "middle", fontSize: 15, fontWeight: 700 },
				{ x: 200, y: 550, text: "172.16.40.0/24", textAnchor: "middle", fontSize: 13 },
				{ x: 445, y: 45, text: "R2 .2     R1 .1", textAnchor: "middle", fontSize: 11 },
				{ x: 445, y: 185, text: "R2 .6     R1 .5", textAnchor: "middle", fontSize: 11 },
			],
		},
		exhibit: `R2# traceroute 172.16.1.2

Type escape sequence to abort.
Tracing the route to 172.16.1.2

  1  172.16.250.1  2 msec
     172.16.250.5  5 msec
     172.16.250.1  2 msec
  2  172.16.250.1  2 msec
     172.16.250.5  5 msec
     172.16.250.1  2 msec
  3  172.16.1.2  6 msec 5 msec 5 msec

R2#show ip route
Codes: C - connected, S - static, I - IGRP, R - RIP, M - mobile, B - BGP
 D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
 N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
 E1 - OSPF external type 1, E2 - OSPF external type 2, E - EGP
 i - IS-IS, L1 - IS-IS level-1, L2 - IS-IS level-2, * - candidate default
 U - per-user static route, o - ODR
Gateway of last resort is not set
C 172.16.0.0/16 is directly connected, Loopback0
172.16.0.0/16 is variably subnetted, 2 subnets, 2 masks
C 172.16.40.0/24 is directly connected, GigabitEthernet0/1
D 172.16.1.0/24 [110/7445] via 172.16.250.1, 00:25:22, GigabitEthernet0/0
                  [110/7445] via 172.16.250.5, 00:25:22, GigabitEthernet0/4`,
	},
	27: {
		exhibitDiagram: {
			title: "VLAN 10 host and switch topology",
			viewBox: { x: 0, y: 0, width: 930, height: 450 },
			zones: [
				{ shape: "rect", x: 75, y: 180, width: 780, height: 220, rx: 12, fill: "#fbfbf7", stroke: "#cbd5e1", label: "VLAN 10", labelX: 465, labelY: 205, fontSize: 15 },
			],
			nodes: [
				{ id: "sw1", kind: "switch", name: "SW1", x: 260, y: 105 },
				{ id: "sw2", kind: "switch", name: "SW2", x: 670, y: 105 },
				{ id: "host-a", kind: "host", name: "HostA", x: 260, y: 300, details: ["10.1.1.10/24", "MAC: aaaa.bbbb.cccc"] },
				{ id: "host-b", kind: "host", name: "HostB", x: 670, y: 300, details: ["10.1.1.20/24", "MAC: aaaa.bbbb.dddd"] },
			],
			links: [
				{ from: "sw1", to: "sw2", color: red, label: "G0/1", fixedLabel: true, labelX: 465, labelY: 95 },
				{ from: "sw1", to: "host-a", color: red, label: "G0/2", fixedLabel: true, labelX: 300, labelY: 210 },
				{ from: "sw2", to: "host-b", color: red, label: "G0/2", fixedLabel: true, labelX: 630, labelY: 210 },
			],
		},
	},
	33: {
		exhibit: `<config xmlns:xc="urn:ietf:params:xml:ns:netconf:base:1.0">
  <native xmlns="http://cisco.com/ns/yang/Cisco-IOS-XE-native"
          xmlns:ios-bgp="http://cisco.com/ns/yang/Cisco-IOS-XE-bgp">
    <router>
      <ios-bgp:bgp>
        <ios-bgp:address-family>
          <ios-bgp:no-vrf>
            <ios-bgp:ipv4>
              <ios-bgp:af-name>unicast</ios-bgp:af-name>
              <ios-bgp:ipv4-unicast>
                <ios-bgp:network>
                  <ios-bgp:with-mask>
                    <ios-bgp:number>[Blank 1]</ios-bgp:number>
                    <ios-bgp:[Blank 2]>[Blank 3]</ios-bgp:mask>
                  </ios-bgp:with-mask>
                </ios-bgp:network>
              </ios-bgp:ipv4-unicast>
            </ios-bgp:ipv4>
          </ios-bgp:no-vrf>
        </ios-bgp:address-family>
      </ios-bgp:bgp>
    </router>
  </native>
</config>`,
	},
	56: {
		exhibit: `R1#show policy-map control-plane
Control Plane

Service-policy output: CoPP

Class-map: SNMP-Out (match-all)
 0 packets, 0 bytes
 5 minute offered rate 0000 bps, drop rate 0000 bps
 Match: access-group name SNMP
 police:
  cir 8000 bps, bc 1500 bytes
  conformed 0 packets, 0 bytes; action: transmit
  exceeded 0 packets, 0 bytes; action: drop
  conformed 0000 bps, exceed 0000 bps

Class-map: class-default (match-any)
 13858 packets, 1378745 bytes
 5 minute offered rate 0000 bps, drop rate 0000 bps
 Match: any`,
	},
	69: {
		exhibitDiagram: {
			title: "Inside and outside NAT topology",
			viewBox: { x: 0, y: 0, width: 980, height: 400 },
			nodes: [
				{ id: "inside", kind: "network", name: "Inside", x: 130, y: 220, details: ["10.1.1.10/24"] },
				{ id: "r1", kind: "router", name: "R1", x: 390, y: 220, details: ["Serial0/0", "209.165.201.1/27"] },
				{ id: "wan", kind: "network", shape: "cloud", name: "WAN", x: 650, y: 220 },
				{ id: "outside", kind: "host", name: "Outside", x: 870, y: 220, details: ["209.165.202.129/27"] },
			],
			links: [
				{ from: "inside", to: "r1", color: red, label: "Ethernet0/0" },
				{ from: "r1", to: "wan", color: red, label: "Serial0/0" },
				{ from: "wan", to: "outside", color: red },
			],
			annotations: [
				{ x: 245, y: 195, text: "ip nat inside", textAnchor: "middle", fontSize: 12 },
				{ x: 790, y: 195, text: "Outside", textAnchor: "middle", fontSize: 12 },
			],
		},
	},
	73: {
		exhibitDiagram: {
			title: "Static NAT interface topology",
			viewBox: { x: 0, y: 0, width: 900, height: 330 },
			nodes: [
				{ id: "inside-host", kind: "host", name: "Inside host", x: 115, y: 165, details: ["10.70.5.1"] },
				{ id: "r1", kind: "router", name: "R1", x: 460, y: 165 },
				{ id: "outside-host", kind: "host", name: "Outside host", x: 805, y: 165 },
			],
			links: [
				{ from: "inside-host", to: "r1", color: red, label: "Gi0/1", fixedLabel: true, labelX: 290, labelY: 145 },
				{ from: "r1", to: "outside-host", color: red, label: "Gi0/0", fixedLabel: true, labelX: 635, labelY: 145 },
			],
		},
	},
	75: {
		exhibitDiagram: {
			title: "OSPF Area 0 network topology",
			viewBox: { x: 0, y: 0, width: 1080, height: 430 },
			zones: [
				{ shape: "ellipse", x: 540, y: 165, rx: 340, ry: 105, fill: "#e7e7e7", stroke: "#9ca3af", label: "Area 0", labelX: 540, labelY: 160, fontSize: 18 },
			],
			nodes: [
				{ id: "left-lans", kind: "network", name: "192.168.1.0/24", x: 100, y: 300, details: ["192.168.2.0/24"] },
				{ id: "r1", kind: "router", name: "R1", x: 350, y: 300 },
				{ id: "r2", kind: "router", name: "R2", x: 730, y: 300 },
				{ id: "right-lans", kind: "network", name: "172.16.1.0/24", x: 980, y: 300, details: ["172.16.2.0/24"] },
			],
			links: [
				{ from: "left-lans", to: "r1", color: red, label: "Gi0/1" },
				{ from: "r1", to: "r2", color: red, label: "Area 0", fixedLabel: true, labelX: 540, labelY: 250 },
				{ from: "r2", to: "right-lans", color: red, label: "Gi0/1" },
			],
		},
	},
	77: {
		exhibitDiagram: {
			title: "Packet analyzer and server-farm topology",
			viewBox: { x: 0, y: 0, width: 1080, height: 520 },
			nodes: [
				{ id: "r1", kind: "router", name: "R1", x: 300, y: 100 },
				{ id: "r2", kind: "router", name: "R2", x: 770, y: 100 },
				{ id: "sw1", kind: "switch", name: "SW1", x: 300, y: 265 },
				{ id: "sw2", kind: "switch", name: "SW2", x: 770, y: 265 },
				{ id: "sniffer", kind: "network", name: "Sniffer", x: 100, y: 290 },
				{ id: "web", kind: "host", name: "WEB SERVER", x: 220, y: 410, details: ["10.0.1.20"] },
				{ id: "file", kind: "host", name: "FILE SERVER", x: 390, y: 410, details: ["10.0.1.21"] },
				{ id: "pc1", kind: "host", name: "PC1", x: 700, y: 410 },
				{ id: "pc2", kind: "host", name: "PC2", x: 840, y: 410 },
			],
			links: [
				{ from: "r1", to: "r2", color: red, label: "10.0.0.0/30", fixedLabel: true, labelX: 535, labelY: 70 },
				{ from: "r1", to: "sw1", color: red, label: "Gi0/1" },
				{ from: "r2", to: "sw2", color: red, label: "Gi0/1" },
				{ from: "sw1", to: "sniffer", color: red, label: "Gi0/1" },
				{ from: "sw1", to: "web", color: red, label: "Gi0/2" },
				{ from: "sw1", to: "file", color: red, label: "Gi0/3" },
				{ from: "sw2", to: "pc1", color: red, label: "Gi0/1" },
				{ from: "sw2", to: "pc2", color: red, label: "Gi0/3" },
			],
			annotations: [
				{ x: 305, y: 490, text: "Server Farm 10.0.1.0/24", textAnchor: "middle", fontSize: 13 },
				{ x: 770, y: 490, text: "Users 10.0.2.0/24", textAnchor: "middle", fontSize: 13 },
			],
		},
	},
	80: {
		exhibitDiagram: {
			title: "GRE tunnel endpoints and ISP links",
			viewBox: { x: 0, y: 0, width: 1180, height: 390 },
			nodes: [
				{ id: "hq", kind: "router", name: "HQ", x: 115, y: 250, details: ["G0/0 .130"] },
				{ id: "isp-a", kind: "router", name: "ISP A", x: 360, y: 150, details: ["G0/3 .129"] },
				{ id: "internet", kind: "network", shape: "cloud", name: "Internet", x: 590, y: 150 },
				{ id: "isp-b", kind: "router", name: "ISP B", x: 820, y: 150, details: ["G0/3 .133"] },
				{ id: "branch", kind: "router", name: "BR", x: 1060, y: 250, details: ["G0/0 .134"] },
			],
			links: [
				{ from: "hq", to: "isp-a", color: red, label: "209.165.202.128/30", fixedLabel: true, labelX: 245, labelY: 205 },
				{ from: "isp-a", to: "internet", color: red },
				{ from: "internet", to: "isp-b", color: red },
				{ from: "isp-b", to: "branch", color: red, label: "209.165.202.132/30", fixedLabel: true, labelX: 945, labelY: 205 },
			],
		},
	},
};
