const PORT_PRIORITY_ANSWERS = [64, 0, 16, 32, 48, 80, 96, 112].flatMap((priority) => [
	`span|ning-tree vl|an 20 port-p|riority ${priority}`,
	`span|ning-tree port-p|riority ${priority}`,
]);

export const ENCOR_SWITCHING_LABS = [
	{
		id: "vtp-spanning-tree-span",
		title: "VTP, Spanning-tree features and Local SPAN",
		summary: "Configure VTP roles, secure and prune advertisements, protect access ports, and mirror traffic with SPAN.",
		instructions: [
			"Set the case-sensitive VTP domain matekkcybercore on all four switches.",
			"Set VTP version 2 on all four switches.",
			"Configure SW1 as a VTP server so its VLAN changes are advertised.",
			"Configure SW2 as a VTP client so it synchronizes VLAN changes but cannot change VLANs locally.",
			"Configure SW3 and SW4 as transparent switches that forward VTP advertisements without synchronizing VLAN databases.",
			"Set the case-sensitive VTP password CCIE$way on all four switches.",
			"Enable VTP pruning on SW1 to restrict unnecessary flooded traffic.",
			"Configure SW1 VLAN 1 as 10.1.1.1/24 for management access.",
			"On SW3 and SW4, select FastEthernet0/1-10 and use switchport host to configure access ports, disable channel-group, and enable immediate STP forwarding.",
			"Enable global PortFast BPDU Guard on SW3 and SW4 so access ports shut down if they receive BPDUs.",
			"Mirror both directions of SW3 and SW4 FastEthernet0/1-10 traffic to FastEthernet0/15 using Local SPAN session 1.",
			"Set SW1's default gateway to 10.1.1.254.",
		],
		tasks: [
			{
				title: "1. VTP domain",
				rows: [{ prompt: "SW1,2,3,4(config)#", answers: ["vtp dom|ain matekkcybercore"] }],
			},
			{
				title: "2. VTP version",
				rows: [{ prompt: "SW1,2,3,4(config)#", answers: ["vtp ver|sion 2"] }],
			},
			{
				title: "3. SW1 creates VLANs",
				rows: [{ prompt: "SW1(config)#", answers: ["vtp mo|de ser|ver"] }],
			},
			{
				title: "4. SW2 listens only",
				rows: [{ prompt: "SW2(config)#", answers: ["vtp mo|de cl|ient"] }],
			},
			{
				title: "5. SW3 and SW4 pass through",
				rows: [{ prompt: "SW3,4(config)#", answers: ["vtp mo|de tr|ansparent"] }],
			},
			{
				title: "6. VTP password",
				rows: [{ prompt: "SW1,2,3,4(config)#", answers: ["vtp pass|word CCIE$way"] }],
			},
			{
				title: "7. Restrict flooding",
				rows: [{ prompt: "SW1(config)#", answers: ["vtp pru|ning"] }],
			},
			{
				title: "8. SW1 management IP",
				rows: [
					{ prompt: "SW1(config)#", answers: ["int|erface vlan 1"] },
					{ prompt: "SW1(config-if)#", answers: ["ip add|ress 10.1.1.1 255.255.255.0"] },
				],
			},
			{
				title: "9. Access ports (single command)",
				rows: [{ prompt: "SW3,4(config-if-range)#", answers: ["sw|itchport ho|st"] }],
			},
			{
				title: "10. BPDU guard (single command)",
				rows: [{ prompt: "SW3,4(config)#", answers: ["spa|nning-tree portf|ast bpdug|uard def|ault"] }],
			},
			{
				title: "11. Local SPAN",
				rows: [
					{
						prompt: "SW3,4(config)#",
						answers: [
							"mon|itor ses|sion 1 sou|rce int|erface fa|stethernet 0/1 - 10 both",
							"mon|itor ses|sion 1 sou|rce int|erface fa|stethernet 0/1 - 10",
							"mon|itor ses|sion 1 sou|rce int|erface fa0/1 - 10 both",
							"mon|itor ses|sion 1 sou|rce int|erface fa0/1 - 10",
						],
					},
					{
						prompt: "SW3,4(config)#",
						answers: [
							"mon|itor ses|sion 1 des|tination int|erface fa|stethernet 0/15",
							"mon|itor ses|sion 1 des|tination int|erface fa0/15",
						],
					},
				],
			},
			{
				title: "12. SW1 default gateway",
				rows: [{ prompt: "SW1(config)#", answers: ["ip def|ault-gateway 10.1.1.254"] }],
			},
		],
		topologyDescription: "SW1-SW4 · Trunk mesh · SW3/SW4 access ports and SPAN",
		packetTracerGuide: {
			devices: ["4 Cisco switches (SW1 through SW4) with FastEthernet interfaces."],
			cabling: [
				"Connect the four switches using the trunk links shown in the topology.",
				"Use FastEthernet0/1-10 for the SW3 and SW4 access/monitor-source ports; use FastEthernet0/15 as the SPAN destination.",
			],
			addressing: [
				"SW1 VLAN 1 management address: 10.1.1.1/24",
				"SW1 default gateway: 10.1.1.254",
			],
			startingConfiguration: ["The switch links and access ports are cabled before the worksheet begins."],
			notes: [
				"Use the exact case-sensitive VTP domain matekkcybercore, version 2, and the case-sensitive password CCIE$way.",
				"SW1 is the VTP server, SW2 is the client, and SW3/SW4 are transparent; enable pruning on SW1.",
				"On SW3/SW4, select FastEthernet0/1-10 before applying the access-port settings. Configure SPAN session 1 in both directions.",
			],
		},
		guideTasks: [
			"Set the case-sensitive VTP domain matekkcybercore on all four switches.",
			"Set VTP version 2 on all four switches.",
			"Configure SW1 as the VTP server so it advertises VLAN changes.",
			"Configure SW2 as a VTP client so it synchronizes VLAN changes without creating or changing VLANs locally.",
			"Configure SW3 and SW4 as transparent switches that forward VTP advertisements without synchronizing VLAN databases.",
			"Set the case-sensitive VTP password CCIE$way on all four switches.",
			"Enable VTP pruning on SW1 to restrict unnecessary flooded traffic.",
			"Configure SW1 VLAN 1 as 10.1.1.1/24 for management access.",
			"Select FastEthernet0/1-10 on SW3 and SW4, then use switchport host to configure access ports, disable channel-group, and enable immediate STP forwarding.",
			"Enable global PortFast BPDU Guard on SW3 and SW4.",
			"Mirror both directions from SW3/SW4 FastEthernet0/1-10 to FastEthernet0/15 using Local SPAN session 1.",
			"Set SW1's default gateway to 10.1.1.254.",
		],
	},
	{
		id: "mst-native-allowed-vlans",
		title: "MST, Native VLAN and Allowed VLANs",
		summary: "Build MST instances, choose root bridges, tag native traffic, and restrict trunk VLANs.",
		instructions: [
			"Create VLANs 10, 20, 30, and 40 on all switches.",
			"Configure MST name digitaltut, revision 1, and map VLANs 10/20 to instance 1 and VLANs 30/40 to instance 2. Set SW1/SW2 root roles, then enable MST mode.",
			"Enable tagging for native VLAN traffic on all switches.",
			"On the FastEthernet0/19-24 trunk ranges, configure dot1q encapsulation, trunk mode, and native VLAN 999.",
			"Allow only VLANs 10, 20, 30, and 40 on the trunks.",
		],
		tasks: [
			{
				title: "Task 1. VLANs",
				rows: [
					{ prompt: "SW1,2,3,4(config)#", answers: ["vlan range 10,20,30,40"] },
				],
			},
			{
				title: "Task 2. MST",
				rows: [
					{ prompt: "SW1,2(config)#", answers: ["spanning-t|ree mst conf|iguration"] },
					{ prompt: "SW1,2(config-mst)#", answers: ["na|me digitaltut"] },
					{ prompt: "SW1,2(config-mst)#", answers: ["rev|ision 1"] },
					{ prompt: "SW1,2(config-mst)#", answers: ["ins|tance 1 vlan 10,20"] },
					{ prompt: "SW1,2(config-mst)#", answers: ["ins|tance 2 vlan 30,40"] },
					{ prompt: "SW1(config)#", answers: ["spanning-t|ree mst 0 roo|t pri|mary"] },
					{ prompt: "SW1(config)#", answers: ["spanning-t|ree mst 1 roo|t pri|mary"] },
					{ prompt: "SW1(config)#", answers: ["spanning-t|ree mst 2 roo|t sec|ondary"] },
					{ prompt: "SW2(config)#", answers: ["spanning-t|ree mst 0 roo|t sec|ondary"] },
					{ prompt: "SW2(config)#", answers: ["spanning-t|ree mst 1 roo|t sec|ondary"] },
					{ prompt: "SW2(config)#", answers: ["spanning-t|ree mst 2 roo|t pri|mary"] },
					{ prompt: "SW1,2(config)#", answers: ["spanning-t|ree mo|de mst"] },
				],
			},
			{
				title: "Task 3. Tag native VLAN traffic",
				rows: [
					{ prompt: "SW1,2,3,4(config)#", answers: ["vlan dot1q tag native"] },
				],
			},
			{
				title: "Task 4. Native VLAN 999",
				rows: [
					{ prompt: "SW1,2,3,4(config-if-range)#", answers: ["sw|itchport tru|nk nat|ive vl|an 999"] },
				],
			},
			{
				title: "Task 5. Allowed VLANs",
				rows: [
					{ prompt: "SW1,2,3,4(config-if-range)#", answers: ["sw|itchport tru|nk all|owed vl|an 10,20,30,40"] },
				],
			},
		],
		topologyDescription: "SW1-SW4 · MST trunks on FastEthernet0/19-24",
		packetTracerGuide: {
			devices: ["4 Cisco switches (SW1 through SW4) with FastEthernet trunk ports."],
			cabling: ["Connect SW1-SW2, SW1-SW3, SW2-SW4, and the cross-links shown in the topology using FastEthernet0/19-24."],
			addressing: ["This switching lab does not require Layer 3 interface addresses."],
			startingConfiguration: ["Switch-to-switch cabling is in place; configure VLANs and spanning tree from the worksheet."],
			notes: [
				"On each switch, create VLANs 10, 20, 30, and 40 with vlan range 10,20,30,40.",
				"Map VLANs 10/20 to MST instance 1 and VLANs 30/40 to instance 2. SW1 is root for CIST and instance 1; SW2 is root for instance 2.",
				"Select FastEthernet0/19-24, use dot1q trunking, set native VLAN 999, and allow only VLANs 10, 20, 30, and 40.",
			],
		},
		guideTasks: [
			"Create VLANs 10, 20, 30, and 40 on all four switches.",
			"Configure MST region digitaltut, revision 1, instance mappings, root roles, and MST mode.",
			"Tag native VLAN traffic and configure VLAN 999 as the native VLAN on the trunks.",
			"Restrict the trunks to VLANs 10, 20, 30, and 40.",
		],
	},
	{
		id: "private-vlan",
		title: "Private VLAN",
		summary: "Configure primary, community, and isolated VLANs with promiscuous and host ports across four switches.",
		instructions: [
			"Set SW1-SW4 to VTP transparent mode.",
			"Create VLAN 15 as a community VLAN and VLAN 67 as an isolated VLAN on all switches.",
			"Create VLAN 45 as the primary VLAN and associate it with VLANs 15 and 67.",
			"Configure SW1 FastEthernet0/9 as a promiscuous port mapped to VLANs 15 and 67.",
			"Configure SW1/SW2 FastEthernet0/6 as community host ports associated with primary VLAN 45 and community VLAN 15.",
			"Configure SW3/SW4 FastEthernet0/7-8 as isolated host ports associated with primary VLAN 45 and isolated VLAN 67.",
			"Configure FastEthernet0/19-24 as dot1q trunks.",
		],
		tasks: [
			{
				title: "Task 1. VTP mode",
				rows: [
					{ prompt: "SW1,2,3,4(config)#", answers: ["vtp mo|de tra|nsparent"] },
				],
			},
			{
				title: "Task 2. Community VLAN 15",
				rows: [
					{ prompt: "SW1,2,3,4(config)#", answers: ["vlan 15"] },
					{ prompt: "SW1,2,3,4(config-vlan)#", answers: ["priv|ate-vlan comm|unity"] },
				],
			},
			{
				title: "Task 3. Isolated VLAN 67",
				rows: [
					{ prompt: "SW1,2,3,4(config)#", answers: ["vlan 67"] },
					{ prompt: "SW1,2,3,4(config-vlan)#", answers: ["priv|ate-vlan isol|ated"] },
				],
			},
			{
				title: "Task 4. Primary VLAN and promiscuous port",
				rows: [
					{ prompt: "SW1,2,3,4(config)#", answers: ["vlan 45"] },
					{ prompt: "SW1,2,3,4(config-vlan)#", answers: ["priv|ate-vlan prim|ary"] },
					{ prompt: "SW1,2,3,4(config-vlan)#", answers: ["priv|ate-vlan assoc|iation 15,67", "priv|ate-vlan assoc|iation 67,15"] },
					{ prompt: "SW1(config-if)#", answers: ["sw|itchport mo|de priv|ate-vlan prom|iscuous"] },
					{ prompt: "SW1(config-if)#", answers: ["sw|itchport priv|ate-vlan map|ping 45 15,67"] },
				],
			},
			{
				title: "Task 5. Community ports",
				rows: [
					{ prompt: "SW1,2(config-if)#", answers: ["sw|itchport mo|de priv|ate-vlan ho|st"] },
					{ prompt: "SW1,2(config-if)#", answers: ["sw|itchport priv|ate-vlan host-a|ssociation 45 15"] },
				],
			},
			{
				title: "Task 6. Isolated ports",
				rows: [
					{ prompt: "SW3,4(config-if-range)#", answers: ["sw|itchport mo|de priv|ate-vlan ho|st"] },
					{ prompt: "SW3,4(config-if-range)#", answers: ["sw|itchport priv|ate-vlan host-a|ssociation 45 67"] },
				],
			},
			{
				title: "Task 7. Trunking",
				rows: [
					{ prompt: "SW1,2,3,4(config-if)#", answers: ["sw|itchport tru|nk enc|apsulation dot1q"] },
					{ prompt: "SW1,2,3,4(config-if)#", answers: ["sw|itchport mo|de tru|nk"] },
				],
			},
		],
		topologyDescription: "SW1-SW4 · VLAN 45 primary · VLAN 15 community · VLAN 67 isolated",
		packetTracerGuide: {
			devices: ["4 Cisco switches (SW1 through SW4) with FastEthernet access and trunk ports."],
			cabling: ["Use the four-switch trunk mesh; reserve SW1 FastEthernet0/9 for the router/promiscuous connection."],
			addressing: ["No Layer 3 addresses are required for the private VLAN switching tasks."],
			startingConfiguration: ["Switch links are already connected. Configure VTP, private VLANs, host ports, and trunks."],
			notes: [
				"Configure VTP transparent mode, VLAN 15 as community, VLAN 67 as isolated, and VLAN 45 as primary.",
				"Associate VLANs 15 and 67 with primary VLAN 45. SW1 FastEthernet0/9 is the promiscuous port.",
				"Use SW1/SW2 FastEthernet0/6 for community hosts and SW3/SW4 FastEthernet0/7-8 for isolated hosts.",
			],
		},
		guideTasks: [
			"Set all switches to VTP transparent mode and create the community, isolated, and primary VLANs.",
			"Associate VLANs 15 and 67 with primary VLAN 45.",
			"Configure SW1 FastEthernet0/9 as the promiscuous port for both secondary VLANs.",
			"Configure the community and isolated host ports on the specified switches.",
			"Configure dot1q trunking on FastEthernet0/19-24.",
		],
	},
	{
		id: "rstp-etherchannel-trunking",
		title: "RSTP, EtherChannel and Trunking",
		summary: "Configure Rapid PVST, root protections, PortFast, an on-mode EtherChannel, and dynamic or static trunks.",
		instructions: [
			"Configure SW1 and SW2 for 802.1w Rapid PVST.",
			"Make SW1 root and SW2 secondary root for VLAN 10 without setting bridge priority manually.",
			"Configure root guard on FastEthernet0/19-22 of SW1 and SW2.",
			"Enable PortFast on SW1 FastEthernet0/1-6.",
			"Bundle SW1/SW2 FastEthernet0/23-24 in channel group 1 using mode on.",
			"Set dot1q trunk encapsulation on switch links.",
			"Set SW1 FastEthernet0/19 to trunk and SW3 FastEthernet0/19 to dynamic auto.",
			"Set SW2/SW4 FastEthernet0/19 to dynamic desirable.",
			"Set SW2/SW3 FastEthernet0/21 to trunk and disable DTP negotiation.",
		],
		tasks: [
			{
				title: "Task 1. Rapid PVST",
				rows: [
					{ prompt: "SW1,2(config)#", answers: ["spanning-t|ree mo|de rapid-pvst"] },
				],
			},
			{
				title: "Task 2. Root bridges",
				rows: [
					{ prompt: "SW1(config)#", answers: ["spanning-t|ree vl|an 10 roo|t pri|mary"] },
					{ prompt: "SW2(config)#", answers: ["spanning-t|ree vl|an 10 roo|t sec|ondary"] },
				],
			},
			{
				title: "Task 3. Root guard",
				rows: [
					{ prompt: "SW1,2(config-if)#", answers: ["spanning-t|ree gu|ard roo|t"] },
				],
			},
			{
				title: "Task 4. PortFast",
				rows: [
					{ prompt: "SW1(config-if-range)#", answers: ["spanning-t|ree portf|ast"] },
				],
			},
			{
				title: "Task 5. EtherChannel",
				rows: [
					{ prompt: "SW1,2(config-if-range)#", answers: ["channel-gr|oup 1 mo|de on"] },
				],
			},
			{
				title: "Task 6. Trunk encapsulation",
				rows: [
					{ prompt: "SW1,2,3,4(config-if-range)#", answers: ["sw|itchport tru|nk enc|apsulation dot1q"] },
				],
			},
			{
				title: "Task 7. Static and dynamic trunk modes",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["sw|itchport mo|de tru|nk"] },
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport mo|de dy|namic au|to"] },
				],
			},
			{
				title: "Task 8. Dynamic desirable",
				rows: [
					{ prompt: "SW2,4(config-if)#", answers: ["sw|itchport mo|de dy|namic des|irable"] },
				],
			},
			{
				title: "Task 9. Trunk without DTP",
				rows: [
					{ prompt: "SW2,3(config-if)#", answers: ["sw|itchport mo|de tru|nk"] },
					{ prompt: "SW2,3(config-if)#", answers: ["sw|itchport none|gotiate"] },
				],
			},
		],
		topologyDescription: "SW1-SW4 · Rapid PVST · EtherChannel on SW1/SW2",
		packetTracerGuide: {
			devices: ["4 Cisco switches (SW1 through SW4) with FastEthernet interfaces."],
			cabling: [
				"Connect SW1-SW2 on FastEthernet0/23-24 for EtherChannel.",
				"Connect SW1-SW3 on FastEthernet0/19, SW2-SW4 on FastEthernet0/19, and SW2-SW3 on FastEthernet0/21.",
				"Use FastEthernet0/19-22 as the root-guard link range on SW1 and SW2.",
			],
			addressing: ["This Layer 2 switching lab does not require IP addressing."],
			startingConfiguration: ["The switch links are cabled; configure spanning tree and trunking from the worksheet."],
			notes: [
				"Use Rapid PVST (802.1w); configure SW1 as the VLAN 10 root and SW2 as secondary using the root macros.",
				"Configure channel-group 1 mode on across SW1/SW2 FastEthernet0/23-24.",
				"Configure the requested static, dynamic auto, dynamic desirable, and non-negotiated trunk modes on the named ports.",
			],
		},
		guideTasks: [
			"Enable Rapid PVST and choose SW1/SW2 as primary and secondary roots for VLAN 10.",
			"Configure root guard on SW1/SW2 FastEthernet0/19-22 and PortFast on SW1 FastEthernet0/1-6.",
			"Bundle SW1/SW2 FastEthernet0/23-24 using channel-group 1 mode on.",
			"Use dot1q encapsulation and configure the requested static and dynamic trunk modes.",
			"Disable DTP negotiation on the SW2/SW3 FastEthernet0/21 trunks.",
		],
	},
	{
		id: "port-security",
		title: "Port Security",
		summary: "Secure a host-facing port with a static MAC, inactivity aging, err-disable recovery, and a tuned spanning-tree path.",
		instructions: [
			"On SW3 FastEthernet0/10, select access mode for a host-facing port.",
			"Assign SW3 FastEthernet0/10 to VLAN 20.",
			"Enable port security, allow up to 10 hosts, statically allow MAC 000f.abab.abab, and shut down the port and notify the administrator on a violation.",
			"Set port-security aging to 5 minutes and use inactivity aging.",
			"On SW3, recover from port-security violations after 600 seconds.",
			"Make SW1 the root bridge for VLAN 20 using the root macro.",
			"On SW1 FastEthernet0/24, set VLAN 20 port priority below the default so it becomes the preferred path.",
		],
		tasks: [
			{
				title: "Task 1. Access mode",
				rows: [
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport mo|de acc|ess"] },
				],
			},
			{
				title: "Task 2. VLAN 20",
				rows: [
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport acc|ess vl|an 20"] },
				],
			},
			{
				title: "Task 3. Port security policy",
				rows: [
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport port-s|ecurity"] },
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport port-s|ecurity max|imum 10"] },
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport port-s|ecurity mac-a|ddress 000f.abab.abab"] },
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport port-s|ecurity vio|lation shut|down"] },
				],
			},
			{
				title: "Task 4. Inactivity aging",
				rows: [
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport port-s|ecurity ag|ing ti|me 5"] },
					{ prompt: "SW3(config-if)#", answers: ["sw|itchport port-s|ecurity ag|ing ty|pe ina|ctivity"] },
				],
			},
			{
				title: "Task 5. Err-disable recovery",
				rows: [
					{ prompt: "SW3(config)#", answers: ["errd|isable rec|overy c|ause psec|ure-violation"] },
					{ prompt: "SW3(config)#", answers: ["errd|isable rec|overy int|erval 600"] },
				],
			},
			{
				title: "Task 6. Root bridge",
				rows: [
					{ prompt: "SW1(config)#", answers: ["span|ning-tree vl|an 20 roo|t pr|imary"] },
				],
			},
			{
				title: "Task 7. Prefer FastEthernet0/24",
				rows: [
					{ prompt: "SW1(config-if)#", answers: PORT_PRIORITY_ANSWERS },
				],
			},
		],
		topologyDescription: "SW1-SW2 · Fa0/23 and Fa0/24 · SW3 Fa0/10 to hub/AP · VLAN 20",
		packetTracerGuide: {
			devices: [
				"3 Cisco switches (SW1, SW2, and SW3) with FastEthernet interfaces.",
				"1 hub or wireless access point attached to SW3 FastEthernet0/10.",
			],
			cabling: [
				"Connect SW1 and SW2 using FastEthernet0/23 and FastEthernet0/24.",
				"Connect SW3 FastEthernet0/10 to the hub or access point.",
			],
			addressing: ["Assign SW3 FastEthernet0/10 to VLAN 20; Layer 3 addressing is not required."],
			startingConfiguration: ["The SW1/SW2 links and SW3 FastEthernet0/10 are available for configuration."],
			notes: [
				"Use the exact static secure MAC address 000f.abab.abab and a maximum of 10 secure hosts.",
				"Configure both inactivity aging commands and both err-disable recovery commands.",
				"On SW1 FastEthernet0/24, choose a VLAN 20 port priority below 128 in a multiple of 16; the displayed answer is 64.",
			],
		},
		guideTasks: [
			"Configure SW3 FastEthernet0/10 as an access port in VLAN 20.",
			"Enable port security with a maximum of 10 hosts, static MAC 000f.abab.abab, and shutdown violation reporting.",
			"Set inactivity aging to 5 minutes and configure port-security violation recovery after 600 seconds.",
			"Make SW1 the VLAN 20 root bridge.",
			"Lower the VLAN 20 port priority on SW1 FastEthernet0/24 so it is preferred over Fa0/23.",
		],
	},
	{
		id: "hsrp-ip-sla",
		title: "HSRP and IP SLA",
		summary: "Tune HSRP gateway failover with tracking, authentication and preemption, then schedule an IP SLA probe.",
		instructions: [
			"On SW1, track reachability of 8.8.8.0/24 using track object 1.",
			"Configure SW1 VLAN 30 with address 192.168.30.1/24.",
			"Set the HSRP group 1 virtual IP address to 192.168.30.254.",
			"Set SW1's HSRP priority to 120.",
			"Configure MD5 HSRP authentication with the case-sensitive password digitaltut.",
			"Enable preemption so SW1 resumes the active role when it recovers.",
			"Set HSRP hello and hold timers to 3 and 16 seconds on SW1 and SW2.",
			"Track object 1 on SW1 and decrement its HSRP priority by 30 when the route is unreachable.",
			"Enable aggressive UDLD on switch-to-switch FastEthernet0/19-24 links on all four switches.",
			"On SW2, create IP SLA 1 to ping 1.1.1.1 from source 2.2.2.2 every 300 seconds.",
			"Schedule IP SLA 1 to start now and run forever.",
		],
		tasks: [
			{
				title: "Task 1. Track object",
				rows: [
					{ prompt: "SW1(config)#", answers: ["tr|ack 1 ip route 8.8.8.0 255.255.255.0 reach|ability", "tr|ack 1 ip route 8.8.8.0/24 reach|ability"] },
				],
			},
			{
				title: "Task 2. SVI address",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["ip add|ress 192.168.30.1 255.255.255.0"] },
				],
			},
			{
				title: "Task 3. Virtual gateway",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["standby 1 ip 192.168.30.254"] },
				],
			},
			{
				title: "Task 4. Priority",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["standby 1 pri|ority 120"] },
				],
			},
			{
				title: "Task 5. Authentication",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["standby 1 auth|entication md5 key-s|tring digitaltut"] },
				],
			},
			{
				title: "Task 6. Preemption",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["standby 1 pree|mpt"] },
				],
			},
			{
				title: "Task 7. HSRP timers",
				rows: [
					{ prompt: "SW1,2(config-if)#", answers: ["standby 1 tim|ers 3 16"] },
				],
			},
			{
				title: "Task 8. Route tracking",
				rows: [
					{ prompt: "SW1(config-if)#", answers: ["standby 1 tr|ack 1 decr|ement 30"] },
				],
			},
			{
				title: "Task 9. UDLD",
				rows: [
					{ prompt: "SW1,2,3,4(config-if-range)#", answers: ["udld p|ort ag|gressive"] },
				],
			},
			{
				title: "Task 10. IP SLA probe",
				rows: [
					{ prompt: "SW2(config)#", answers: ["ip sla 1"] },
					{ prompt: "SW2(config-ip-sla)#", answers: ["icmp-e|cho 1.1.1.1 source-ip 2.2.2.2"] },
					{ prompt: "SW2(config-ip-sla-echo)#", answers: ["freq|uency 300"] },
				],
			},
			{
				title: "Task 11. Schedule IP SLA",
				rows: [
					{ prompt: "SW2(config)#", answers: ["ip sla sch|edule 1 start|-time now life for|ever", "ip sla sch|edule 1 life for|ever start|-time now"] },
				],
			},
		],
		topologyDescription: "SW1/SW2 · HSRP group 1 · VLAN 30 VIP 192.168.30.254 · SW3/SW4",
		packetTracerGuide: {
			devices: ["4 Cisco multilayer switches (SW1 through SW4) with HSRP, UDLD, and IP SLA support."],
			cabling: [
				"Connect SW1 and SW2 as the redundant VLAN 30 gateways.",
				"Connect all four switches over FastEthernet0/19-24 trunk links.",
			],
			addressing: [
				"VLAN 30 subnet: 192.168.30.0/24; HSRP virtual IP: 192.168.30.254",
				"SW1 VLAN 30: 192.168.30.1/24",
				"SW1 Loopback0: 1.1.1.1; SW2 Loopback0: 2.2.2.2",
				"IP SLA on SW2 pings 1.1.1.1 using source IP 2.2.2.2.",
			],
			startingConfiguration: [
				"VLAN 30 and HSRP group 1 with default settings are present on SW1 and SW2; SW1 is primary and SW2 is backup.",
				"SW1 and SW2 Loopback0 addresses and the switch-to-switch links are already configured.",
			],
			notes: [
				"Use track object 1 for the 8.8.8.0/24 route and decrement SW1's HSRP priority by 30 when it is unavailable.",
				"Set matching HSRP timers on SW1 and SW2. The exercise uses MD5 key digitaltut, which is case-sensitive.",
				"Enable aggressive UDLD on FastEthernet0/19-24 on every switch.",
				"Create IP SLA operation 1 on SW2, use frequency 300 seconds, then schedule it to start now and run forever.",
			],
		},
		guideTasks: [
			"Track the route to 8.8.8.0/24 on SW1 and configure its VLAN 30 interface address.",
			"Set HSRP group 1 VIP 192.168.30.254, priority 120, MD5 authentication, and preemption.",
			"Use matching hello/hold timers of 3/16 seconds and track object 1 with a priority decrement of 30.",
			"Enable aggressive UDLD on switch-to-switch links on all four switches.",
			"On SW2, configure IP SLA 1 to ping 1.1.1.1 from 2.2.2.2 every 300 seconds and schedule it to start now and run forever.",
		],
	},
	{
		id: "aaa-snmp-syslog-rspan",
		title: "AAA, SNMP, Syslog and RSPAN",
		summary: "Secure switch logins with RADIUS and local fallback, configure SNMP and syslog monitoring, and mirror traffic over RSPAN.",
		instructions: [
			"Enable AAA on SW3 and SW4.",
			"Configure the RADIUS server at 10.6.4.1 with the case-sensitive key digitaltut.",
			"Authenticate logins with RADIUS first and fall back to the local user database.",
			"Create local user localuser with an MD5 secret of localpass.",
			"On SW2, create read-only community publickey and read-write community secret$admin.",
			"Send SNMP traps to 192.168.12.22 using the read-only community.",
			"Send SW2 log messages to syslog server 10.6.4.200.",
			"Set SW2's log buffer to 10,000 bytes.",
			"Set the logging severity threshold to errors.",
			"Create RSPAN VLAN 40 on SW2 and SW4.",
			"On SW2, mirror Fa0/3 traffic to remote VLAN 40.",
			"On SW4, receive RSPAN VLAN 40 traffic and send it to the analyzer on Fa0/5.",
		],
		tasks: [
			{
				title: "Task 1. Enable AAA",
				rows: [
					{ prompt: "SW3,4(config)#", answers: ["aaa new|-model"] },
				],
			},
			{
				title: "Task 2. RADIUS server",
				rows: [
					{ prompt: "SW3,4(config)#", answers: ["radius|-server ho|st 10.6.4.1 key digitaltut"] },
				],
			},
			{
				title: "Task 3. Login authentication",
				rows: [
					{ prompt: "SW3,4(config)#", answers: ["aaa auth|entication log|in def|ault gro|up radius loc|al"] },
				],
			},
			{
				title: "Task 4. Local user fallback",
				rows: [
					{ prompt: "SW3,4(config)#", answers: ["user|name localuser sec|ret localpass", "user|name localuser sec|ret 0 localpass"] },
				],
			},
			{
				title: "Task 5. SNMP communities",
				rows: [
					{ prompt: "SW2(config)#", answers: ["snmp|-server com|munity publickey ro"] },
					{ prompt: "SW2(config)#", answers: ["snmp|-server com|munity secret$admin rw"] },
				],
			},
			{
				title: "Task 6. SNMP traps",
				rows: [
					{ prompt: "SW2(config)#", answers: [
						"snmp|-server ho|st 192.168.12.22 publickey",
						"snmp|-server tra|ps publickey",
						"snmp|-server ver|sion 2c publickey",
						"snmp|-server tra|ps ver|sion 2c publickey",
					] },
				],
			},
			{
				title: "Task 7. Syslog server",
				rows: [
					{ prompt: "SW2(config)#", answers: ["logg|ing 10.6.4.200", "logg|ing ho|st 10.6.4.200"] },
				],
			},
			{
				title: "Task 8. Log buffer",
				rows: [
					{ prompt: "SW2(config)#", answers: ["logg|ing buf|fered 10000"] },
				],
			},
			{
				title: "Task 9. Severity",
				rows: [
					{ prompt: "SW2(config)#", answers: ["logg|ing tr|ap err|ors", "logg|ing tr|ap 3"] },
				],
			},
			{
				title: "Task 10. RSPAN VLAN",
				rows: [
					{ prompt: "SW2,4(config)#", answers: ["vlan 40"] },
					{ prompt: "SW2,4(config-vlan)#", answers: ["remote|-span"] },
				],
			},
			{
				title: "Task 11. Source switch",
				rows: [
					{ prompt: "SW2(config)#", answers: [
						"mon|itor ses|sion 1 sou|rce int|erface fa0/3",
						"mon|itor ses|sion 1 sou|rce int|erface fa0/3 bo|th",
					] },
					{ prompt: "SW2(config)#", answers: ["mon|itor ses|sion 1 des|tination rem|ote vl|an 40"] },
				],
			},
			{
				title: "Task 12. Destination switch",
				rows: [
					{ prompt: "SW4(config)#", answers: ["mon|itor ses|sion 1 sou|rce rem|ote vl|an 40"] },
					{ prompt: "SW4(config)#", answers: ["mon|itor ses|sion 1 des|tination int|erface fa0/5"] },
				],
			},
		],
		topologyDescription: "SW2 Fa0/3 · RSPAN VLAN 40 · SW4 Fa0/5 analyzer · AAA/SNMP/Syslog servers",
		packetTracerGuide: {
			devices: [
				"3 Cisco switches (SW2, SW3, and SW4).",
				"AAA/RADIUS server at 10.6.4.1, syslog server at 10.6.4.200, and SNMP manager at 192.168.12.22.",
				"A traffic source connected to SW2 FastEthernet0/3 and an analyzer connected to SW4 FastEthernet0/5.",
			],
			cabling: [
				"Connect the RADIUS server to the network paths serving SW3 and SW4.",
				"Connect SW2 FastEthernet0/3 as the RSPAN source and carry remote-span VLAN 40 between SW2 and SW4.",
				"Connect the analyzer to SW4 FastEthernet0/5.",
			],
			addressing: [
				"RADIUS server: 10.6.4.1",
				"Syslog server: 10.6.4.200",
				"SNMP manager: 192.168.12.22",
				"RSPAN transport VLAN: 40",
			],
			startingConfiguration: ["Configure AAA, monitoring, and RSPAN on the indicated switches; server IP addressing is already assigned."],
			notes: [
				"Use RADIUS key digitaltut and local fallback user localuser with secret localpass; these values are case-sensitive.",
				"Configure publickey as read-only and secret$admin as read-write SNMP communities. Use the read-only community for traps.",
				"Set syslog severity to errors (level 3) and buffer size to 10,000 bytes.",
				"Configure VLAN 40 as a remote-span VLAN on both SW2 and SW4. Use monitor session 1 at each end.",
			],
		},
		guideTasks: [
			"Enable AAA on SW3/SW4, configure RADIUS at 10.6.4.1 with key digitaltut, and use RADIUS before local authentication.",
			"Create the local fallback user localuser with secret localpass.",
			"On SW2, configure the read-only and read-write SNMP communities and send traps to 192.168.12.22 using the read-only community.",
			"Send logs to 10.6.4.200, buffer 10,000 bytes, and filter at errors severity.",
			"Create remote-span VLAN 40 on SW2/SW4 and mirror SW2 FastEthernet0/3 to the analyzer on SW4 FastEthernet0/5.",
		],
	},
];

export const ENCOR_SWITCHING_LAB_IDS = ENCOR_SWITCHING_LABS.map(({ id }) => id);
