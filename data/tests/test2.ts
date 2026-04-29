import type { Test } from "./types";

export const TEST2: Test = {
  id: "test-2",
  number: 2,
  title: "Test 2 — Scenario Practice",
  subtitle:
    "Scenario-heavy: 'a user reports / a tech needs to'. Picks the right tool, port, or protocol for each situation.",
  durationMinutes: 50,
  questions: [
    // Domain 1 (6)
    {
      id: "t2-q1",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "A small business has 8 computers that share files directly with each other without any dedicated server. Which networking model is in use?",
      options: ["Client-server", "Peer-to-peer", "Mainframe", "Anycast"],
      correct: 1,
      explanation:
        "Peer-to-peer networks have every host act as both client and server. They scale to small workgroups (~10 hosts) but lack centralized authentication.",
    },
    {
      id: "t2-q2",
      type: "multi",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "Which of the following are characteristics of a client-server network compared to peer-to-peer? (Select TWO.)",
      options: [
        "Centralized authentication and authorization.",
        "No dedicated server is required.",
        "Easier to scale to thousands of users.",
        "Costs less than peer-to-peer.",
      ],
      correct: [0, 2],
      pickN: 2,
      explanation:
        "Client-server centralizes authentication and scales well; the trade-off is higher cost (dedicated servers) compared to peer-to-peer.",
    },
    {
      id: "t2-q3",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "Inside a hypervisor, which component allows multiple VMs to communicate with each other and the physical NIC?",
      options: ["Virtual disk", "Virtual switch", "Hypervisor scheduler", "Virtual TPM"],
      correct: 1,
      explanation:
        "A virtual switch (vSwitch) is software inside the hypervisor; VM virtual NICs plug into it, and it uplinks to the physical NIC of the host.",
    },
    {
      id: "t2-q4",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "A startup wants to deploy a Node.js app without managing the underlying server, OS, or runtime. Which cloud model fits BEST?",
      options: ["IaaS", "PaaS", "SaaS", "On-prem"],
      correct: 1,
      explanation:
        "PaaS (Platform as a Service) provides a runtime; the developer just deploys code. With IaaS the customer manages the OS too.",
    },
    {
      id: "t2-q5",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "An employee working from a coffee shop needs to access internal file servers as if she were in the office. Which technology should she use?",
      options: [
        "RDP directly to the file server",
        "A client-to-site VPN",
        "Telnet to the firewall",
        "SMTP",
      ],
      correct: 1,
      explanation:
        "A client-to-site VPN (also called remote-access VPN) tunnels her laptop into the corporate network so she can browse internal shares as usual.",
    },
    {
      id: "t2-q6",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "Which protocol should REPLACE Telnet for secure command-line access to network devices?",
      options: ["FTP", "SSH", "SNMP v1", "RDP"],
      correct: 1,
      explanation:
        "SSH (port 22) provides encrypted command-line access. Telnet (port 23) is plaintext and should not be used.",
    },

    // Domain 2 (6)
    {
      id: "t2-q7",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "An admin wants to separate guest Wi-Fi traffic from internal traffic on the SAME physical switch. Which feature should they configure?",
      options: ["NAT", "VLAN", "QoS", "STP"],
      correct: 1,
      explanation:
        "VLANs create separate Layer-2 broadcast domains on the same switch. Guest devices and internal devices can plug into the same switch but never see each other.",
    },
    {
      id: "t2-q8",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "Which IP range is RESERVED for loopback testing?",
      options: ["169.254.0.0/16", "127.0.0.0/8", "10.0.0.0/8", "224.0.0.0/4"],
      correct: 1,
      explanation:
        "127.0.0.0/8 is the IPv4 loopback range; 127.0.0.1 is the most common loopback address. 169.254.0.0/16 is APIPA.",
    },
    {
      id: "t2-q9",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.2",
      question:
        "An office wants a dedicated WAN circuit with a guaranteed 1.544 Mbps. Which technology fits?",
      options: ["E1", "T1", "DSL", "POTS dial-up"],
      correct: 1,
      explanation:
        "T1 (North America) provides 1.544 Mbps over 24 channels. E1 (Europe) is 2.048 Mbps. DSL bandwidth is best-effort, not guaranteed.",
    },
    {
      id: "t2-q10",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which 802.11 standard operates ONLY in the 5 GHz band and supports gigabit-class speeds via wider channels and MU-MIMO?",
      options: ["802.11g", "802.11n", "802.11ac (Wi-Fi 5)", "802.11b"],
      correct: 2,
      explanation:
        "802.11ac (Wi-Fi 5) is 5 GHz only and supports up to ~6.9 Gbps. 802.11n is dual-band; 802.11g/b are 2.4 GHz only.",
    },
    {
      id: "t2-q11",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which authentication method allows each user to log into Wi-Fi with their OWN credentials, validated against a RADIUS server?",
      options: ["WPA2-Personal (PSK)", "WPA2-Enterprise (802.1X)", "Open authentication", "WEP"],
      correct: 1,
      explanation:
        "WPA2/WPA3-Enterprise uses 802.1X with EAP and a RADIUS server, so each user authenticates individually. PSK uses one shared password.",
    },
    {
      id: "t2-q12",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.4",
      question:
        "Which topology offers the HIGHEST fault tolerance because every node has a direct link to every other node?",
      options: ["Star", "Bus", "Full mesh", "Ring"],
      correct: 2,
      explanation:
        "Full mesh has links between every pair of nodes — failure of one link doesn't disrupt other paths. The cost is high (n × (n-1) / 2 links).",
    },

    // Domain 3 (9)
    {
      id: "t2-q13",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "A Layer-3 switch differs from a Layer-2 switch primarily in that it can:",
      options: [
        "Forward Ethernet frames at line rate.",
        "Route IP packets between VLANs/subnets.",
        "Perform PoE injection.",
        "Translate addresses with NAT.",
      ],
      correct: 1,
      explanation:
        "A Layer-3 switch can route between VLANs/subnets at line rate, often replacing a separate router for inter-VLAN routing.",
    },
    {
      id: "t2-q14",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Two computers connected to the same Ethernet hub are both transmitting at the same time. What happens?",
      options: [
        "The hub queues the frames in MAC order.",
        "A collision occurs; both stations detect it, back off, and retransmit.",
        "STP blocks one of the computers.",
        "Each frame is forwarded to its destination port only.",
      ],
      correct: 1,
      explanation:
        "Hubs share a single collision domain. Two simultaneous transmissions collide; CSMA/CD detects the collision and both stations back off and retry. Switches eliminate this because each port is its own collision domain.",
    },
    {
      id: "t2-q15",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which PoE standard delivers UP TO 30 W per port and is commonly used for advanced wireless access points and PTZ cameras?",
      options: ["802.3af (PoE)", "802.3at (PoE+)", "802.3bt (PoE++)", "802.1Q"],
      correct: 1,
      explanation:
        "802.3at (PoE+) supplies up to ~30 W per port. 802.3af is 15.4 W; 802.3bt (PoE++) goes 60–100 W. 802.1Q is VLAN tagging — unrelated.",
    },
    {
      id: "t2-q16",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "When a router has multiple matching routes for a destination, which is preferred FIRST?",
      options: [
        "The route with the lowest metric.",
        "The route with the lowest administrative distance.",
        "The route with the longest prefix match (most specific).",
        "The route added most recently.",
      ],
      correct: 2,
      explanation:
        "Best-route selection: longest prefix match → administrative distance → metric. Most specific route wins first.",
    },
    {
      id: "t2-q17",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which routing protocol uses HOP COUNT as its metric and considers a destination unreachable beyond 15 hops?",
      options: ["OSPF", "BGP", "EIGRP", "RIP"],
      correct: 3,
      explanation:
        "RIP uses hop count, max 15. OSPF uses bandwidth-based cost; EIGRP uses a composite; BGP uses path attributes.",
    },
    {
      id: "t2-q18",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which router feature lets you prioritize VoIP traffic over bulk file transfers when the link is congested?",
      options: ["NAT", "QoS", "STP", "DHCP relay"],
      correct: 1,
      explanation:
        "Quality of Service (QoS) classifies traffic and prioritizes delay-sensitive flows like VoIP and video over best-effort bulk transfers.",
    },
    {
      id: "t2-q19",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which cable category supports 10 Gbps Ethernet up to the FULL 100-meter run?",
      options: ["CAT5e", "CAT6", "CAT6a", "CAT3"],
      correct: 2,
      explanation:
        "CAT6a supports 10 Gbps to 100 m. CAT6 supports 10 Gbps but only to ~55 m. CAT5e is 1 Gbps to 100 m. CAT3 is voice grade.",
    },
    {
      id: "t2-q20",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "A technician makes a cable wired to 568A on one end and 568B on the other. What kind of cable is this?",
      options: ["Straight-through", "Crossover", "Rollover (console)", "Loopback"],
      correct: 1,
      explanation:
        "568A on one end + 568B on the other = crossover. Same standard on both ends = straight-through. Rollover (Cisco console) reverses pin order.",
    },
    {
      id: "t2-q21",
      type: "match",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Match each device to the OSI layer at which it primarily operates.",
      left: ["Hub", "Switch (unmanaged)", "Router", "Application-aware firewall"],
      right: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 7 (Application)"],
      explanation:
        "Hubs are L1 (signal repeaters), unmanaged switches are L2 (MAC forwarding), routers are L3 (IP forwarding), and application-aware firewalls inspect L7 content.",
    },

    // Domain 4 (10)
    {
      id: "t2-q22",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.1",
      question:
        "Which OSI layer is responsible for the physical addressing (MAC) of devices?",
      options: ["Physical (1)", "Data Link (2)", "Network (3)", "Transport (4)"],
      correct: 1,
      explanation:
        "MAC addresses live at Layer 2 (Data Link). Layer 3 uses logical addresses (IP). Layer 1 deals with bits and signaling.",
    },
    {
      id: "t2-q23",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.2",
      question:
        "Which transport protocol is connectionless, has no acknowledgements, and is preferred for DNS queries and VoIP?",
      options: ["TCP", "UDP", "ICMP", "ARP"],
      correct: 1,
      explanation:
        "UDP is connectionless and lightweight. TCP is connection-oriented and reliable. DNS, DHCP, and most real-time media use UDP.",
    },
    {
      id: "t2-q24",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "Which subnet mask is equivalent to a /28 prefix?",
      options: [
        "255.255.255.192",
        "255.255.255.224",
        "255.255.255.240",
        "255.255.255.248",
      ],
      correct: 2,
      explanation:
        "/28 = 28 ones in the mask = 255.255.255.240. /27 = .224, /29 = .248. /28 leaves 4 host bits → 14 usable hosts.",
    },
    {
      id: "t2-q25",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "Which of the following IPv4 addresses is PUBLIC (NOT in an RFC 1918 private range)?",
      options: ["10.0.0.55", "172.16.5.5", "172.32.5.5", "192.168.1.1"],
      correct: 2,
      explanation:
        "Private ranges: 10/8, 172.16/12 (172.16 to 172.31), 192.168/16. 172.32.x.x is OUTSIDE the 172.16/12 block and is therefore public — a classic exam trap.",
    },
    {
      id: "t2-q26",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.4",
      question:
        "What is the loopback address in IPv6?",
      options: ["fe80::1", "::1", "::0", "ff02::1"],
      correct: 1,
      explanation:
        "::1/128 is the IPv6 loopback. fe80::/10 is link-local; ff02::1 is the all-nodes multicast on the link; ::0 is the unspecified address.",
    },
    {
      id: "t2-q27",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.4",
      question:
        "Which transition technology uses BOTH IPv4 and IPv6 simultaneously on the same interface?",
      options: ["6to4 tunneling", "Teredo", "Dual stack", "ISATAP"],
      correct: 2,
      explanation:
        "Dual stack runs both protocols natively side by side. 6to4, Teredo, and ISATAP encapsulate IPv6 inside IPv4 to traverse legacy networks.",
    },
    {
      id: "t2-q28",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Which port does the SMTP protocol use to transfer outgoing email between mail servers?",
      options: ["TCP 25", "TCP 110", "TCP 143", "UDP 53"],
      correct: 0,
      explanation:
        "SMTP uses TCP 25. POP3 = 110, IMAP = 143, DNS = 53.",
    },
    {
      id: "t2-q29",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "Which DNS record type is used for REVERSE lookups (IP-to-name)?",
      options: ["A", "MX", "PTR", "CNAME"],
      correct: 2,
      explanation:
        "PTR records implement reverse lookups via the in-addr.arpa (IPv4) and ip6.arpa (IPv6) zones.",
    },
    {
      id: "t2-q30",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "A home router has been configured to expose port 8443 on its public IP to a private web server at 10.0.0.50:443. This feature is called:",
      options: ["Static NAT", "Port forwarding", "PAT (overload)", "DHCP reservation"],
      correct: 1,
      explanation:
        "Port forwarding (a form of destination NAT) maps an inbound public port to a specific private host:port. Static NAT typically maps whole IPs 1:1.",
    },
    {
      id: "t2-q31",
      type: "tf",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "FTP uses two ports by default — port 20 for data and port 21 for control.",
      correct: true,
      explanation:
        "Active-mode FTP uses TCP 21 for the command/control channel and TCP 20 for the data channel. (In passive mode the client picks an ephemeral data port.)",
    },

    // Domain 5 (9)
    {
      id: "t2-q32",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "After implementing a fix for a printer connectivity issue, what is the NEXT step in the troubleshooting methodology?",
      options: [
        "Identify the problem.",
        "Establish a theory of probable cause.",
        "Verify full system functionality.",
        "Re-image the workstation.",
      ],
      correct: 2,
      explanation:
        "After Implement, the next step is Verify functionality. Document findings comes last.",
    },
    {
      id: "t2-q33",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.2",
      question:
        "Which tool would you use to verify that all eight conductors of a CAT6 patch cable you just crimped are wired to the correct pins?",
      options: ["Multimeter", "Cable tester", "Toner & probe", "OTDR"],
      correct: 1,
      explanation:
        "A cable tester verifies pinout and continuity end-to-end. A multimeter only measures basic continuity. A toner is for tracing.",
    },
    {
      id: "t2-q34",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "After making DNS changes, you want to clear the local DNS cache on a Windows machine. Which command do you run?",
      options: [
        "ipconfig /release",
        "ipconfig /flushdns",
        "nslookup -refresh",
        "netstat -clear",
      ],
      correct: 1,
      explanation:
        "`ipconfig /flushdns` clears the local resolver cache. `/release` and `/renew` deal with DHCP leases. `nslookup` queries DNS but doesn't manage cache.",
    },
    {
      id: "t2-q35",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "A user can ping 8.8.8.8 successfully but cannot browse to www.google.com. Which service is MOST LIKELY failing?",
      options: ["Default gateway", "Local switch", "DNS", "DHCP"],
      correct: 2,
      explanation:
        "Reaching an IP works but the name fails — DNS resolution is broken. Verify DNS server reachability and run nslookup or ipconfig /all.",
    },
    {
      id: "t2-q36",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command displays the local ARP cache (IP-to-MAC mappings)?",
      options: ["arp -a", "netstat -an", "tracert", "ipconfig /all"],
      correct: 0,
      explanation:
        "`arp -a` lists current ARP cache entries on Windows and Linux. `netstat -an` shows TCP/UDP connections. `ipconfig /all` shows interface info.",
    },
    {
      id: "t2-q37",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command would you run to determine the path packets take to reach www.example.com?",
      options: ["tracert www.example.com", "ping -t www.example.com", "netstat -p tcp", "arp www.example.com"],
      correct: 0,
      explanation:
        "`tracert` lists each Layer-3 hop along the path, with RTT measurements. The Linux equivalent is `traceroute`.",
    },
    {
      id: "t2-q38",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "On Linux, which command is the modern replacement for `netstat -tan` to view TCP socket information?",
      options: ["ss -tan", "ip tcp", "traceroute -t", "arp -t"],
      correct: 0,
      explanation:
        "`ss` (socket statistics) is the modern replacement for `netstat`. `ss -tan` lists all TCP sockets in numeric form.",
    },
    {
      id: "t2-q39",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "A Linux user wants to perform a traceroute that does not require root privileges. Which command should they use?",
      options: ["traceroute", "tracepath", "ping", "ip route"],
      correct: 1,
      explanation:
        "`tracepath` runs without root because it uses UDP with non-privileged ports. Classic `traceroute` may need raw sockets that require root.",
    },
    {
      id: "t2-q40",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "A field technician should NOT do which of the following when working with a frustrated user?",
      options: [
        "Maintain a calm and professional tone.",
        "Repeat the user's complaint to confirm understanding.",
        "Blame the user for the issue or use technical jargon to confuse them.",
        "Set realistic expectations for resolution time.",
      ],
      correct: 2,
      explanation:
        "Professional conduct: don't blame, don't dazzle with jargon, set expectations, and be calm. The other options are correct etiquette.",
    },
  ],
};
