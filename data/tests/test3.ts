import type { Test } from "./types";

export const TEST3: Test = {
  id: "test-3",
  number: 3,
  title: "Test 3 — Compare and Contrast",
  subtitle:
    "Sibling distractors. Picks between similar protocols, ports, layers, and tools — the classic exam trap.",
  durationMinutes: 50,
  questions: [
    // Domain 1 (6)
    {
      id: "t3-q1",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "How does an extranet differ from an intranet?",
      options: [
        "An extranet is the public Internet; an intranet is private.",
        "An extranet extends a private network to selected external partners; an intranet stays internal.",
        "Extranets only carry IPv6 traffic.",
        "Extranets use peer-to-peer; intranets use client-server.",
      ],
      correct: 1,
      explanation:
        "An intranet is restricted to one organization. An extranet extends that intranet to specific trusted parties (vendors, partners) under controlled access.",
    },
    {
      id: "t3-q2",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "An IPTV system streams live video to subscribers. The same packets reach all subscribers efficiently. Which transmission type is in use?",
      options: ["Unicast", "Broadcast", "Multicast", "Anycast"],
      correct: 2,
      explanation:
        "Multicast sends one stream that the network duplicates only where subscribers exist. Unicast would require a separate copy per viewer; broadcast can't cross routers.",
    },
    {
      id: "t3-q3",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "Which is an example of a TYPE 2 hypervisor?",
      options: ["VMware ESXi", "Microsoft Hyper-V Server", "Oracle VirtualBox", "Citrix XenServer"],
      correct: 2,
      explanation:
        "VirtualBox runs as an application on top of an existing OS — that makes it Type 2. ESXi, Hyper-V Server, and XenServer are Type 1 (bare-metal).",
    },
    {
      id: "t3-q4",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "Which cloud deployment model COMBINES public and private infrastructure linked together?",
      options: ["Public", "Private", "Hybrid", "Community"],
      correct: 2,
      explanation:
        "Hybrid cloud links a private (on-prem or hosted) cloud to a public cloud, often via a VPN or dedicated link. It supports cloud bursting.",
    },
    {
      id: "t3-q5",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "Which port does Microsoft Remote Desktop Protocol use by default?",
      options: ["TCP 22", "TCP 1723", "TCP 3389", "UDP 3389"],
      correct: 2,
      explanation:
        "RDP defaults to TCP 3389 (with optional UDP 3389 for media). PPTP uses TCP 1723. SSH uses TCP 22.",
    },
    {
      id: "t3-q6",
      type: "tf",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "When split tunneling is ENABLED on a VPN, only traffic destined for the corporate network goes through the VPN tunnel.",
      correct: true,
      explanation:
        "Correct. Split tunneling routes corporate traffic via VPN and leaves non-corporate traffic to the local Internet. With full tunnel, ALL traffic goes through the VPN gateway.",
    },

    // Domain 2 (6)
    {
      id: "t3-q7",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "Which IPv4 address would indicate that a DHCP server failed and APIPA assigned an address?",
      options: ["10.0.0.5", "127.0.0.1", "169.254.10.20", "224.0.0.1"],
      correct: 2,
      explanation:
        "169.254.0.0/16 is the APIPA / link-local range. Windows assigns it automatically when DHCP fails. The host can talk to other APIPA hosts on the segment but not beyond.",
    },
    {
      id: "t3-q8",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.2",
      question:
        "Which WAN technology uses the existing telephone copper plant to deliver asymmetric broadband (faster down than up)?",
      options: ["Cable (DOCSIS)", "ADSL", "T1", "ISDN BRI"],
      correct: 1,
      explanation:
        "ADSL (Asymmetric DSL) uses ordinary phone lines and provides faster download than upload. SDSL is symmetric. Cable runs over coax; T1 is leased copper digital.",
    },
    {
      id: "t3-q9",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "In the 2.4 GHz band in North America, which channels are NON-OVERLAPPING?",
      options: ["1, 2, 3", "1, 6, 11", "5, 7, 9", "2, 7, 12"],
      correct: 1,
      explanation:
        "2.4 GHz Wi-Fi has 11 channels in North America; only 1, 6, and 11 are non-overlapping at 20 MHz width.",
    },
    {
      id: "t3-q10",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which wireless mode connects two clients DIRECTLY without an access point?",
      options: ["Infrastructure (BSS)", "Ad hoc (IBSS)", "Mesh", "Repeater"],
      correct: 1,
      explanation:
        "Ad hoc (IBSS) is peer-to-peer wireless. Infrastructure mode requires an access point.",
    },
    {
      id: "t3-q11",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.4",
      question:
        "In modern switched Ethernet, the PHYSICAL topology is a star but the LOGICAL legacy topology is most often described as:",
      options: ["Ring", "Bus", "Mesh", "Tree"],
      correct: 1,
      explanation:
        "Original 10BASE-T treated all hosts as if on a shared bus, even though every host plugs into a central hub/switch (star physical layout). Today switches break this — each port is its own collision domain.",
    },
    {
      id: "t3-q12",
      type: "tf",
      domainId: "infrastructures",
      subobjectiveId: "2.4",
      question:
        "Wi-Fi (802.11) uses CSMA/CA rather than CSMA/CD because wireless stations cannot reliably detect collisions while transmitting.",
      correct: true,
      explanation:
        "Correct. Wi-Fi cannot detect collisions over the air, so it uses Carrier Sense Multiple Access with Collision AVOIDANCE — RTS/CTS handshakes and randomized back-off.",
    },

    // Domain 3 (9)
    {
      id: "t3-q13",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which statement BEST describes the difference between a hub and a switch?",
      options: [
        "A hub uses MAC tables; a switch does not.",
        "A switch operates at Layer 2 and forwards frames only out the destination port; a hub repeats every signal to every port.",
        "A switch is half-duplex by default; a hub is full-duplex.",
        "Hubs route between subnets; switches do not.",
      ],
      correct: 1,
      explanation:
        "Switches use the MAC table to forward selectively at Layer 2. Hubs simply repeat at Layer 1. A hub has one collision domain across all ports; a switch has one PER port.",
    },
    {
      id: "t3-q14",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which standard is used by switches to TAG frames belonging to specific VLANs across trunks between switches?",
      options: ["802.3", "802.1Q", "802.11", "802.1X"],
      correct: 1,
      explanation:
        "IEEE 802.1Q adds a 4-byte VLAN tag to Ethernet frames. 802.3 is Ethernet itself. 802.11 is Wi-Fi. 802.1X is port-based authentication.",
    },
    {
      id: "t3-q15",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which technology helps recover convergence in a redundant Layer-2 topology by FASTER state transitions than classic STP?",
      options: ["RIP", "RSTP (802.1w)", "OSPF", "EIGRP"],
      correct: 1,
      explanation:
        "Rapid Spanning Tree Protocol (RSTP, 802.1w) converges in ~6 seconds compared to 30–50 for classic STP. OSPF/EIGRP/RIP are Layer-3 routing protocols.",
    },
    {
      id: "t3-q16",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which routing protocol is a LINK-STATE protocol that uses cost based on bandwidth and is the dominant IGP in enterprise networks?",
      options: ["RIPv2", "OSPF", "BGP", "EIGRP"],
      correct: 1,
      explanation:
        "OSPF (Open Shortest Path First) is link-state and uses cost (bandwidth-based). RIP is distance-vector. BGP is path-vector. EIGRP is hybrid (Cisco).",
    },
    {
      id: "t3-q17",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which type of route is used as a 'gateway of last resort' for any destination not in the routing table?",
      options: ["Connected route", "Static host route", "Default route (0.0.0.0/0)", "Multicast route"],
      correct: 2,
      explanation:
        "0.0.0.0/0 (the default route) catches any destination not matched by a more specific route. Home routers typically have one default route pointing to the ISP.",
    },
    {
      id: "t3-q18",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "What is administrative distance used for?",
      options: [
        "It is the bandwidth assigned to a routing protocol.",
        "It ranks routing sources to choose between equally specific routes from different protocols.",
        "It is the maximum hop count for RIP.",
        "It is the number of VLANs a router can route between.",
      ],
      correct: 1,
      explanation:
        "AD is a router's preference for one routing source over another when routes are equally specific. Lower AD wins (e.g., static = 1 < OSPF = 110 < RIP = 120).",
    },
    {
      id: "t3-q19",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which fiber connector has a SMALL FORM FACTOR with a push-pull tab and is commonly used on modern SFP modules?",
      options: ["SC", "LC", "ST", "FC"],
      correct: 1,
      explanation:
        "LC (Lucent Connector) is the small-form-factor connector used on most SFP/SFP+ modules. SC is the older 'square push-pull'. ST is round bayonet. FC is threaded.",
    },
    {
      id: "t3-q20",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which copper Ethernet limitation is the MAIN reason CAT6 cannot run 10 Gbps to the full 100-meter length?",
      options: [
        "EMI from cordless phones",
        "Crosstalk and signal attenuation at high frequencies",
        "Power-over-Ethernet voltage drop",
        "Lack of shielding mandate",
      ],
      correct: 1,
      explanation:
        "10G over CAT6 is limited to ~55 m primarily by crosstalk (NEXT/FEXT) and attenuation at the higher signaling frequencies. CAT6a tightens twist rate and adds optional shielding to extend the run to 100 m.",
    },
    {
      id: "t3-q21",
      type: "multi",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which of the following are advantages of fiber-optic over copper twisted pair? (Select THREE.)",
      options: [
        "Immunity to electromagnetic interference (EMI).",
        "Lower cost per meter.",
        "Longer maximum distances.",
        "Higher bandwidth/throughput potential.",
        "Easier termination by hand in the field.",
      ],
      correct: [0, 2, 3],
      pickN: 3,
      explanation:
        "Fiber wins on EMI immunity, distance, and bandwidth. It loses on cost and is harder to terminate. The latter two are why copper is still common at the desk.",
    },

    // Domain 4 (10)
    {
      id: "t3-q22",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.1",
      question:
        "At which OSI layer does TLS/SSL operate, encrypting data BEFORE it is segmented for transport?",
      options: [
        "Layer 4 (Transport)",
        "Layer 5 (Session)",
        "Layer 6 (Presentation)",
        "Layer 7 (Application)",
      ],
      correct: 2,
      explanation:
        "TLS/SSL is generally placed at Layer 6 (Presentation) because it handles encryption/encoding. Some materials place it at L5/L4 boundary; ITS Networking treats encryption as Presentation.",
    },
    {
      id: "t3-q23",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.2",
      question:
        "Which is a DIFFERENCE between TCP and UDP?",
      options: [
        "TCP is connectionless; UDP is connection-oriented.",
        "TCP includes a three-way handshake; UDP does not.",
        "UDP guarantees ordered delivery; TCP does not.",
        "Both have identical header sizes.",
      ],
      correct: 1,
      explanation:
        "TCP performs a three-way handshake to establish a session, then guarantees ordered, retransmitted delivery. UDP is fire-and-forget.",
    },
    {
      id: "t3-q24",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "Which IPv4 address is the BROADCAST address for the 192.168.1.0/24 subnet?",
      options: ["192.168.1.0", "192.168.1.1", "192.168.1.254", "192.168.1.255"],
      correct: 3,
      explanation:
        "In 192.168.1.0/24, hosts run from .1 to .254 and the broadcast address is the LAST address — .255. The first (.0) is the network address.",
    },
    {
      id: "t3-q25",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "How many usable host addresses are available in a /30 subnet, commonly used for point-to-point links?",
      options: ["0", "1", "2", "4"],
      correct: 2,
      explanation:
        "/30 leaves 2 host bits → 2² − 2 = 2 usable hosts. Perfect for two-router point-to-point links.",
    },
    {
      id: "t3-q26",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.4",
      question:
        "Which is the FULL form of the abbreviated IPv6 address 2001:db8::1?",
      options: [
        "2001:0db8:0000:0000:0000:0000:0000:0001",
        "2001:0db8:0001:0000:0000:0000:0000:0000",
        "2001:0db8::0001:0000:0000:0000",
        "2001:db8:0:0:0:0:0:0:1",
      ],
      correct: 0,
      explanation:
        "Each '::' represents one or more all-zero groups. 2001:db8::1 expands to 2001:0db8:0000:0000:0000:0000:0000:0001.",
    },
    {
      id: "t3-q27",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "DNS uses which transport protocol and port for STANDARD query/response?",
      options: ["TCP 53", "UDP 53", "TCP 80", "UDP 67"],
      correct: 1,
      explanation:
        "DNS queries normally use UDP 53. TCP 53 is used for zone transfers and very large responses (DNSSEC).",
    },
    {
      id: "t3-q28",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Which port does the IMAP protocol use to fetch mail from a server?",
      options: ["110", "143", "443", "25"],
      correct: 1,
      explanation:
        "IMAP listens on TCP 143. POP3 = 110, SMTP = 25, HTTPS = 443.",
    },
    {
      id: "t3-q29",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "Which DNS record points a name to ANOTHER name (an alias)?",
      options: ["A", "PTR", "CNAME", "TXT"],
      correct: 2,
      explanation:
        "CNAME = Canonical Name. It maps one name to another. A maps to IPv4. PTR maps IP to name. TXT carries free text (SPF, DKIM, etc.).",
    },
    {
      id: "t3-q30",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "Which NAT variant is BEST for sharing a single public IP across hundreds of internal hosts?",
      options: ["Static NAT", "Dynamic NAT", "PAT (NAT overload)", "Port forwarding"],
      correct: 2,
      explanation:
        "PAT (Port Address Translation, also called NAT overload) lets many private IPs share one public IP by tracking unique source ports. Static NAT is 1:1.",
    },
    {
      id: "t3-q31",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "In IPsec, which header provides BOTH integrity AND encryption of the payload?",
      options: ["AH", "ESP", "IKE", "GRE"],
      correct: 1,
      explanation:
        "ESP (Encapsulating Security Payload) provides both confidentiality (encryption) and integrity. AH (Authentication Header) provides integrity only — no encryption. IKE sets up keys.",
    },

    // Domain 5 (9)
    {
      id: "t3-q32",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "A technician walks up to a host that has no link light, no IP address, and no responses to ping. Which troubleshooting approach is BEST suited?",
      options: [
        "Top-down (start at Application layer)",
        "Bottom-up (start at the Physical layer)",
        "Substitution (immediately swap the motherboard)",
        "Document and escalate without investigation",
      ],
      correct: 1,
      explanation:
        "When the symptom is total failure with no link, start at Layer 1 — cable, port, NIC. Top-down is for app symptoms.",
    },
    {
      id: "t3-q33",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.2",
      question:
        "Which tool would you connect to a NIC to send transmit signals back into its receive pair, allowing diagnostic software to test the NIC in isolation?",
      options: ["Tone probe", "Loopback plug", "TDR", "Multimeter"],
      correct: 1,
      explanation:
        "A loopback plug folds TX onto RX so the NIC can talk to itself for diagnostic purposes.",
    },
    {
      id: "t3-q34",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command would BEST help diagnose intermittent packet loss between you and a remote web server, by reporting per-hop loss?",
      options: ["ping", "tracert", "pathping", "telnet"],
      correct: 2,
      explanation:
        "pathping = tracert + sustained pings to each intermediate hop. The output shows the percentage loss for each hop, so you can find where loss starts.",
    },
    {
      id: "t3-q35",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "A workstation cannot obtain a DHCP lease and currently has 169.254.x.x. Which command should you try FIRST to attempt to acquire a real address?",
      options: [
        "ipconfig /release then ipconfig /renew",
        "ping 8.8.8.8",
        "tracert default-gateway",
        "nslookup",
      ],
      correct: 0,
      explanation:
        "Releasing the APIPA address and renewing forces the client to broadcast a DHCP Discover. If a server is now reachable, the client will get a real IP.",
    },
    {
      id: "t3-q36",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command would you use to test whether port 443 is open on a remote host without using a graphical browser?",
      options: ["ping host", "telnet host 443 (or Test-NetConnection)", "arp host", "nslookup host"],
      correct: 1,
      explanation:
        "Telnet to a port is the classic 'is the port open' test. PowerShell's Test-NetConnection is the modern equivalent.",
    },
    {
      id: "t3-q37",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "On Linux, you want to view the routing table without using deprecated tools. Which command should you use?",
      options: ["route print", "ip route show", "netstat -rn", "ifconfig route"],
      correct: 1,
      explanation:
        "`ip route show` is the modern iproute2 command. `route print` is Windows. `netstat -rn` works but is legacy.",
    },
    {
      id: "t3-q38",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "Which Linux command performs a quick DNS lookup, displaying name, IP, and IPv6 in a friendly format?",
      options: ["dig", "host", "tracepath", "nmap"],
      correct: 1,
      explanation:
        "`host name.example` is the quickest DNS lookup tool on Linux. dig is more verbose; tracepath is for path tracing.",
    },
    {
      id: "t3-q39",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command displays the LISTENING ports and active TCP connections in numeric form?",
      options: ["netstat -an", "ipconfig /all", "tracert", "nbtstat -n"],
      correct: 0,
      explanation:
        "`netstat -a -n` lists all sockets (including listening) in numeric form. `ipconfig` is for interface info; nbtstat is NetBIOS-specific.",
    },
    {
      id: "t3-q40",
      type: "tf",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "Documenting findings, actions, and outcomes is the FINAL step in the structured troubleshooting methodology.",
      correct: true,
      explanation:
        "Yes — documentation is the final step. It helps the team handle future occurrences and supports professional accountability.",
    },
  ],
};
