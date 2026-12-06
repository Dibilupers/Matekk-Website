const red = "#b42318";

export const ENCOR_PART2_EXHIBITS = {
	4: {
		exhibitDiagram: {
			title: "HSRP router failover topology",
			viewBox: { x: 0, y: 0, width: 1000, height: 520 },
			nodes: [
				{ id: "wan", kind: "network", shape: "cloud", name: "Wide Area Network", x: 500, y: 70 },
				{ id: "r1", kind: "router", name: "R1", x: 280, y: 225 },
				{ id: "r2", kind: "router", name: "R2", x: 720, y: 225 },
				{ id: "switch-left", kind: "switch", name: "", x: 280, y: 430 },
				{ id: "switch-right", kind: "switch", name: "", x: 720, y: 430 },
			],
			links: [
				{ from: "wan", to: "r1", color: red, label: "Serial0/0.1", fixedLabel: true, labelX: 350, labelY: 145 },
				{ from: "wan", to: "r2", color: red, label: "Serial0/0.1", fixedLabel: true, labelX: 650, labelY: 145 },
				{ from: "r1", to: "switch-left", color: red },
				{ from: "r2", to: "switch-right", color: red },
				{ from: "r1", to: "switch-right", color: red },
				{ from: "r2", to: "switch-left", color: red },
			],
			annotations: [
				{ x: 205, y: 330, text: "Gi0/0", fontSize: 12, fontWeight: 700 },
				{ x: 795, y: 330, text: "Gi0/0", fontSize: 12, fontWeight: 700 },
				{ x: 205, y: 415, text: "Gi0/1", fontSize: 12, fontWeight: 700 },
				{ x: 795, y: 415, text: "Gi0/1", fontSize: 12, fontWeight: 700 },
			],
		},
		exhibitPanels: [
			`R1
track 26 interface Serial0/0.1 line-protocol
interface GigabitEthernet 0/0
 ip address 10.10.10.2 255.255.255.0
 standby 100 ip 10.10.10.1
 standby 100 priority 105
 standby 100 preempt
 standby 100 track 26`,
			`R2
interface GigabitEthernet0/0
 ip address 10.10.10.3 255.255.255.0
 standby 100 ip 10.10.10.1`,
		],
	},
	5: {
		exhibit: `from ncclient import manager

netconf_host = manager.connect(
    host='ios-xe-example.com',
    port=22,
    username='cisco',
    password='cisco',
    hostkey_verify=False,
    device_params={'name': 'iosxe'}
)
print(netconf_host.get_config('running'))
netconf_host.close_session()`,
	},
	6: {
		exhibit: `FastEthernet1/0/47 - Group 1 (version 2)
  State is Standby
    7 state changes, last state change 00:00:02
  Virtual IP address is 10.1.1.1
  Active virtual MAC address is 0000.0c9f.f001
  Local virtual MAC address is 0000.0c9f.f001 (v2 default)
  Hello time 3 sec, hold time 10 sec
    Next hello sent in 0.375 secs
  Authentication MD5, key-string "cisco"
  Preemption enabled, delay min 5 secs
  Active router is 10.1.1.2, priority 255 (expires in 9.396 sec)
  Standby router is local
  Priority 100 (default 100)
  IP redundancy name is "hsrp-Fa1/0/47-1" (default)`,
	},
	7: {
		exhibit: `10.0.32.0/24
10.0.33.0/24
10.0.34.0/24
10.0.35.0/24
10.0.36.0/24
10.0.37.0/24
10.0.38.0/24
10.0.39.0/24`,
	},
	8: {
		exhibit: `import requests
import json

url='https://switchIP.foo.com/ins'
switchuser='username'
switchpassword='password123'

myheaders=['content-type':'application/json-rpc']
payload=[
    {
        "jsonrpc": "2.0",
        "method": "cli",
        "params": {
            "cmd": "show clock",
            "version": 1
        },
        "id": 1
    }
]
response = requests.post(
    url,
    data=json.dumps(payload),
    headers=myheaders,
    auth=(switchuser, switchpassword)
)`,
		exhibitQuality: "partial",
	},
	9: {
		exhibit: `interface Ethernet0/0
 ip address 10.1.1.1 255.255.255.252
 ip nat outside
!
interface Ethernet0/0
 ip address 10.10.10.1 255.255.255.0
 ip nat inside
!
ip nat inside source static 10.10.10.10 10.0.3.10`,
	},
	10: {
		exhibitDiagram: {
			title: "Virtual switch connecting host NICs and virtual machines",
			viewBox: { x: 0, y: 0, width: 1000, height: 650 },
			zones: [
				{
					shape: "rect",
					x: 110,
					y: 100,
					width: 780,
					height: 480,
					rx: 8,
					fill: "none",
					stroke: "#667085",
					strokeWidth: 2,
					label: "Physical Host",
					labelX: 500,
					labelY: 565,
					fontSize: 16,
				},
			],
			nodes: [
				{ id: "vmnic0", kind: "host", name: "VMNIC0", x: 230, y: 185, scale: 0.8 },
				{ id: "vmnic1", kind: "host", name: "VMNIC1", x: 410, y: 185, scale: 0.8 },
				{ id: "vmnic2", kind: "host", name: "VMNIC2", x: 590, y: 185, scale: 0.8 },
				{ id: "vmnic3", kind: "host", name: "VMNIC3", x: 770, y: 185, scale: 0.8 },
				{ id: "vswitch", kind: "switch", name: "vSwitch", x: 500, y: 335, scale: 1.2 },
				{ id: "vm1", kind: "host", name: "VM1", x: 350, y: 490 },
				{ id: "vm2", kind: "host", name: "VM2", x: 650, y: 490 },
			],
			links: [
				{ from: "vmnic0", to: "vswitch", color: red },
				{ from: "vmnic1", to: "vswitch", color: red },
				{ from: "vmnic2", to: "vswitch", color: red },
				{ from: "vmnic3", to: "vswitch", color: red },
				{ from: "vswitch", to: "vm1", color: red },
				{ from: "vswitch", to: "vm2", color: red },
			],
			annotations: [
				{ x: 500, y: 65, text: "Physical Host NICs (VMNICs)", fontSize: 16, fontWeight: 700 },
				{ x: 300, y: 445, text: "vNIC", fontSize: 13, fontWeight: 700 },
				{ x: 700, y: 445, text: "vNIC", fontSize: 13, fontWeight: 700 },
			],
		},
	},
	12: {
		exhibit: `*Jun 28 19:24:50.462: %IPNAT-4-ADDR_ALLOC_FAILURE: Address allocation failed for 10.0.3.1,
  pool NAT might be exhausted
*Jun 28 19:24:50.462: NAT: translation failed (A), dropping packet s=10.0.3.1 d=203.0.113.8

CPE#show ip nat translation
Pro  Inside global       Inside local        Outside local       Outside global
tcp  198.51.100.5:61082  10.0.1.1:61082      203.0.113.8:23       203.0.113.8:23
---  198.51.100.5        10.0.1.1            ---                  ---
tcp  198.51.100.6:15350  10.0.2.1:15350      203.0.113.8:23       203.0.113.8:23
---  198.51.100.6        10.0.2.1            ---                  ---

CPE#show ip nat statistics
Total active translations: 4 (0 static, 4 dynamic, 2 extended)
Outside interfaces:
  Ethernet0/0
Inside interfaces:
  Ethernet0/1
Hits: 234  Misses: 0
CEF Translated packets: 234, CEF Punted packets: 7
Expired translations: 2
Dynamic mappings:
-- Inside Source
[Id: 1] access-list NAT pool NAT refcount 4
 pool NAT id 1, netmask 255.255.255.0
 start 198.51.100.5 end 198.51.100.6
 type generic, total addresses 2, allocated 2 (100%), misses 7
nat-limit statistics
 max entry: max allowed 0, used 0, missed 0
Outside global interfaces count: 1`,
	},
	14: {
		exhibit: `R2(config)#event manager applet script_1
R2(config-applet)#action 1 cli command "enable"
R2(config-applet)#action 2 cli command "config t"
R2(config-applet)#action 3 cli command "interface ge0/0"
R2(config-applet)#action 4 cli command "ip add 172.16.1.1 255.255.255.0"
R2(config-applet)#action 5 cli command "no sh"
R2(config-applet)#action 6 cli command "end"
R2(config-applet)#exit`,
	},
	16: {
		exhibit: `vlan 222 remote-span
!
vlan 223 remote-span
!
monitor session 1 source interface FastEthernet0/1 tx
monitor session 1 source interface FastEthernet0/2 rx
monitor session 1 source interface port-channel 5
monitor session 1 destination remote vlan 222`,
	},
	19: {
		exhibit: `import ncclient

with ncclient.manager.connect(
    host='192.168.1.1',
    port=830,
    username='root',
    password='test123',
    allow_agent=False
) as m:
    print(m.get_config('running').data_xml)`,
	},
	22: {
		exhibit: `R1#show policy-map control-plane
Control Plane Service-policy input: CoPP
  Class-map: telnet_copp (match-all)
    33 packets, 1998 bytes
    5 minute offered rate 0 bps, drop rate 0 bps
    Match: access-group 100
    police: cir 8000 bps, bc 1500 bytes
    conformed 33 packets, 1998 bytes; actions: transmit
    exceeded 0 packets, 0 bytes; actions: drop
  Class-map: class-default (match-any)
    59 packets, 5516 bytes
    5 minute offered rate 0 bps, drop rate 0 bps
    Match: any
R1#show access-lists 100
Extended IP access list 100
  10 deny tcp host 10.0.0.5 any eq 22 (13 matches)
  20 permit tcp any any eq 22 (2 matches)
  30 deny tcp host 10.0.0.5 any eq telnet (18 matches)
  40 permit tcp any any eq telnet (31 matches)
R1#`,
	},
	26: {
		exhibit: `client.connect (ip, port=22,username=usr,password=pswd)
stdin,stdout,stderr = client.exec_command('show ip bgp 192.168.10.100 bestpath\\n')
print(stdout)`,
	},
	27: {
		exhibit: `Device> enable
Device# configure terminal
Device(config)# monitor session 1 type erspan-source
Device(config-mon-erspan-src)# description source1
Device(config-mon-erspan-src)# source interface GigabitEthernet1/0/1 rx
Device(config-mon-erspan-src)# source interface GigabitEthernet1/0/4 - 8 tx
Device(config-mon-erspan-src)# source interface GigabitEthernet1/0/3
Device(config-mon-erspan-src)# destination
Device(config-mon-erspan-src-dst)# erspan-id 100
Device(config-mon-erspan-src-dst)# origin ip address 10.1.0.1
Device(config-mon-erspan-src-dst)# ip prec 5
Device(config-mon-erspan-src-dst)# ip ttl 32
Device(config-mon-erspan-src-dst)# mtu 1700
Device(config-mon-erspan-src-dst)# origin ip address 10.10.0.1
Device(config-mon-erspan-src-dst)# vrf 1
Device(config-mon-erspan-src-dst)# no shutdown
Device(config-mon-erspan-src-dst)# end`,
	},
	28: {
		exhibit: `aaa new-model
aaa authentication login default local group tacacs+`,
	},
	29: {
		exhibit: `Router2#show policy-map control-plane
Control Plane
Service-policy input:CISCO
Class-map:CISCO (match-all)
20 packets, 11280 bytes
5 minute offered rate 0 bps, drop rate 0 bps
Match:access-group 120
police:
8000 bps, 1500 limit, 1500 extended limit
conformed 15 packets, 6210 bytes; action:transmit
exceeded 5 packets, 5070 bytes; action:drop
violated 0 packets, 0 bytes; action:drop
conformed 0 bps, exceed 0 bps, violate 0 bps
Class-map:class-default (match-any)
105325 packets, 11415151 bytes
5 minute offered rate 0 bps, drop rate 0 bps
Match:any`,
	},
	35: {
		exhibit: `Frame 7: 114 bytes on wire (912 bits), 114 bytes captured (912 bits)
Ethernet II, Src: cc:03:25:a4:00:00, Dst: cc:00:25:a4:00:00
Internet Protocol Version 4, Src: 192.168.1.1, Dst: 192.168.3.1
  Version: 4
  Header length: 20 bytes
  Differentiated Services Field: 0x00
  Total Length: 100
  Identification: 0x0001 (1)
  Flags: 0x00
  Fragment offset: 0
  Time to live: 2
  Protocol: ICMP (1)
  Header checksum: 0x3645 [correct]
  Source: 192.168.1.1 (192.168.1.1)
  Destination: 192.168.3.1 (192.168.3.1)
Internet Control Message Protocol
  Type: 8 (Echo (ping) request)
  Code: 0
  Checksum: 0xa094 [correct]
  Identifier (BE): 0 (0x0000)
  Identifier (LE): 0 (0x0000)
  Sequence number (BE): 1 (0x0001)
  Sequence number (LE): 256 (0x0100)
  [No response seen]
  Data (72 bytes)`,
	},
	46: {
		exhibit: `<rpc-reply> [0,1] required
  <ok> [0,1] required
  <data> [0,1] required
  <rpc-error> [0,1] required
    <error-type> [0,1] required
    <error-tag> [0,1] required
    <error-severity> [0,1] required
    <error-app-tag> [0,1] required
    <error-path> [0,1] required
    <error-message> [0,1] required
    <error-info> [0,1] required
      <bad-attribute> [0,1] required
      <bad-element> [0,1] required
      <ok-element> [0,1] required
      <err-element> [0,1] required
      <noop-element> [0,1] required
      <bad-namespace> [0,1] required
      <session-id> [0,1] required`,
		exhibitQuality: "partial",
	},
	52: {
		exhibitDiagram: {
			title: "BGP AS 100 route selection topology",
			viewBox: { x: 0, y: 0, width: 1250, height: 650 },
			zones: [
				{
					shape: "rect",
					x: 90,
					y: 90,
					width: 450,
					height: 480,
					fill: "none",
					stroke: "#667085",
					strokeWidth: 2,
					label: "AS 100",
					labelX: 315,
					labelY: 125,
					fontSize: 16,
				},
				{
					shape: "ellipse",
					x: 830,
					y: 200,
					rx: 150,
					ry: 115,
					fill: "none",
					stroke: "#667085",
					strokeWidth: 2,
					label: "AS 200",
					labelX: 830,
					labelY: 105,
					fontSize: 16,
				},
				{
					shape: "ellipse",
					x: 830,
					y: 460,
					rx: 150,
					ry: 115,
					fill: "none",
					stroke: "#667085",
					strokeWidth: 2,
					label: "AS 300",
					labelX: 830,
					labelY: 365,
					fontSize: 16,
				},
			],
			nodes: [
				{ id: "br1", kind: "router", name: "BR1", x: 315, y: 220 },
				{ id: "br2", kind: "router", name: "BR2", x: 315, y: 455 },
				{ id: "pe1", kind: "router", name: "PE1", x: 830, y: 200 },
				{ id: "pe2", kind: "router", name: "PE2", x: 830, y: 460 },
				{ id: "prefix", kind: "network", name: "209.165.201.0/27", x: 1130, y: 330 },
			],
			links: [
				{ from: "br1", to: "br2", color: red, label: "172.24.109.0/30", fixedLabel: true, labelX: 200, labelY: 340 },
				{ from: "br1", to: "pe1", color: red, label: "209.165.202.132/30", fixedLabel: true, labelX: 575, labelY: 165 },
				{ from: "br2", to: "pe2", color: red, label: "209.165.200.228/30", fixedLabel: true, labelX: 575, labelY: 510 },
				{ from: "pe1", to: "prefix", color: red },
			],
			annotations: [
				{ x: 240, y: 215, text: "e0/0", fontSize: 12, fontWeight: 700 },
				{ x: 385, y: 215, text: "e0/1", fontSize: 12, fontWeight: 700 },
				{ x: 240, y: 450, text: "e0/0", fontSize: 12, fontWeight: 700 },
				{ x: 385, y: 450, text: "e0/1", fontSize: 12, fontWeight: 700 },
			],
		},
		exhibitPanels: [
			`BR1
router bgp 100
 neighbor 172.24.109.1 remote-as 100
 neighbor 172.24.109.1 next-hop self
 neighbor 209.165.202.134 remote-as 200`,
			`PE1
router bgp 200
 bgp log-neighbor-changes
 neighbor 209.165.202.133 remote-as 100`,
			`BR2
router bgp 100
 neighbor 172.24.109.2 remote-as 100
 neighbor 172.24.109.2 next-hop-self
 neighbor 209.165.200.230 remote-as 300`,
			`PE2
router bgp 300
 bgp log-neighbor-changes
 neighbor 209.165.200.229 remote-as 100`,
			`BR2#show ip route | include 209.165.201.0
209.165.201.0/27 is subnetted, 1 subnets
B 209.165.201.0 [20/0] via 209.165.200.230, 00:00:12`,
		],
	},
	11: {
		exhibit: `Router(config)#ntp master
Router(config)#ntp source loopback 0`,
	},
	57: {
		exhibit: "https://192.168.43.103/restconf/data/ietf-interfaces/interfaces/interface-Loopback100",
	},
	62: {
		exhibitDiagram: {
			title: "Router topology for the Telnet access-list question",
			viewBox: { x: 0, y: 0, width: 1000, height: 650 },
			nodes: [
				{ id: "net-a", kind: "network", shape: "cloud", name: "10.100.1.0/24", x: 80, y: 200 },
				{ id: "router-a", kind: "router", name: "Router A", x: 330, y: 200 },
				{ id: "router-b", kind: "router", name: "Router B", x: 700, y: 200 },
				{ id: "net-b", kind: "network", shape: "cloud", name: "10.100.2.0/24", x: 930, y: 200 },
				{ id: "router-c", kind: "router", name: "Router C", x: 330, y: 460 },
				{ id: "net-c", kind: "network", shape: "cloud", name: "10.100.3.0/24", x: 330, y: 605 },
			],
			links: [
				{ from: "net-a", to: "router-a", color: red },
				{ from: "router-a", to: "router-b", color: red, label: "192.168.2.0/24", fixedLabel: true, labelX: 515, labelY: 165 },
				{ from: "router-b", to: "net-b", color: red },
				{ from: "router-a", to: "router-c", color: red, label: "192.168.1.0/24", fixedLabel: true, labelX: 270, labelY: 330 },
				{ from: "router-c", to: "router-b", color: red, label: "192.168.3.0/24", fixedLabel: true, labelX: 515, labelY: 370 },
				{ from: "router-c", to: "net-c", color: red },
			],
			annotations: [
				{ x: 650, y: 245, text: "G0/0/0", fontSize: 12, fontWeight: 700 },
				{ x: 770, y: 245, text: "G0/0/2", fontSize: 12, fontWeight: 700 },
				{ x: 470, y: 200, text: ".1", fontSize: 12 },
				{ x: 570, y: 200, text: ".2", fontSize: 12 },
			],
		},
	},
	67: {
		exhibit: `Request URL: https://www.cisco.com/libs/granite/csrf/token.json
Request Method: GET
Status Code: 403
Remote Address: 23.207.65.173:443
Referrer Policy: strict-origin-when-cross-origin`,
	},
	69: {
		exhibit: `Router# configure terminal
Router(config)# interface GigabitEthernet0/1
Router(config-if)# ip address 10.0.0.3 255.255.255.0
Router(config-if)# standby 512 ip 10.0.0.1`,
	},
	78: {
		exhibitPanels: [
			`hostname CPE
!
ip dhcp excluded-address 192.168.10.0 192.168.10.10
!
ip dhcp pool LAN
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 192.0.2.254
!
interface Loopback0
 ip address 192.168.255.1 255.255.255.255
!
interface GigabitEthernet0/1
 description => LAN <=
 ip address 192.168.10.1 255.255.255.0`,
			`CPE# debug ip dhcp server packet
DHCP server packet debugging is on.
CPE#
*Sep 11 11:00:12.520: DHCPD: inconsistent relay information.
*Sep 11 11:00:12.520: DHCPD: relay information option exists, but giaddr is zero.`,
		],
	},
	79: {
		exhibitDiagram: {
			title: "Inside web server and Internet NAT topology",
			viewBox: { x: 0, y: 0, width: 1000, height: 360 },
			nodes: [
				{ id: "server", kind: "host", name: "Web Server\n10.1.1.100/24", x: 150, y: 180 },
				{ id: "router", kind: "router", name: "R1", x: 500, y: 180 },
				{ id: "internet", kind: "network", shape: "cloud", name: "Internet", x: 850, y: 180 },
			],
			links: [
				{ from: "server", to: "router", color: red, label: "192.168.1.0/24", fixedLabel: true, labelX: 320, labelY: 235 },
				{ from: "router", to: "internet", color: red, label: "172.16.1.3/31", fixedLabel: true, labelX: 690, labelY: 235 },
			],
			annotations: [
				{ x: 420, y: 120, text: "Gi0/0\nInside", fontSize: 13, fontWeight: 700 },
				{ x: 580, y: 120, text: "Gi0/1\nOutside", fontSize: 13, fontWeight: 700 },
			],
		},
	},
	80: {
		exhibitPanels: [
			`Option A
sampler SAMPLER-1
 mode random 1-out-of 2
 flow FLOW-MONITOR-1

interface GigabitEthernet0/0/0
 ip flow monitor SAMPLER-1 input`,
			`Option B
sampler SAMPLER-1
 no mode random 1-out-of 2
 mode percent 50

interface GigabitEthernet0/0/0
 ip flow monitor FLOW-MONITOR-1 sampler SAMPLER-1 input`,
			`Option C
interface GigabitEthernet0/0/0
 ip flow monitor FLOW-MONITOR-1 sampler SAMPLER-1 input`,
			`Option D
flow monitor FLOW-MONITOR-1
 record v4_r1
 sampler SAMPLER-1

interface GigabitEthernet0/0/0
 ip flow monitor FLOW-MONITOR-1 sampler SAMPLER-1 input`,
		],
	},
	82: {
		exhibitDiagram: {
			title: "EBGP peering between R1 and R2",
			viewBox: { x: 0, y: 0, width: 1000, height: 650 },
			nodes: [
				{ id: "r3", kind: "router", name: "R3", x: 220, y: 400 },
				{ id: "r1", kind: "router", name: "R1", x: 400, y: 260 },
				{ id: "r2", kind: "router", name: "R2", x: 680, y: 260 },
				{ id: "r4", kind: "router", name: "R4", x: 840, y: 120 },
			],
			links: [
				{ from: "r1", to: "r2", color: red, label: "EBGP\n131.108.1.0/24", fixedLabel: true, labelX: 540, labelY: 220 },
				{ from: "r1", to: "r3", color: red },
				{ from: "r2", to: "r4", color: red },
			],
			annotations: [
				{ x: 260, y: 180, text: "AS 300", fontSize: 16, fontWeight: 700 },
				{ x: 790, y: 70, text: "AS 320", fontSize: 16, fontWeight: 700 },
			],
		},
		exhibitPanels: [
			`Router R1
interface Ethernet0
 ip address 131.108.1.1 255.255.255.0
interface Loopback1
 ip address 1.1.1.1 255.255.255.255`,
			`Router R2
interface Ethernet0
 ip address 131.108.1.2 255.255.255.0
interface Loopback1
 ip address 2.2.2.2 255.255.255.255

R2# debug ip bgp
BGP debugging is on
Feb 26 15:45:12: BGP: 131.108.1.11 open active, local address 131.108.1.2
Feb 26 15:45:42: BGP: 131.108.1.11 open failed: Connection timed out; remote host not responding`,
		],
	},
};
