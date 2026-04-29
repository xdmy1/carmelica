import type { Test } from "./types";

export const TEST4: Test = {
  id: "test-4",
  number: 4,
  title: "Test 4 — Numbers, Ports & Subnetting",
  subtitle:
    "Heavy on the calculation-style and recall questions: ports, subnets, address types. Train recall under timer pressure.",
  durationMinutes: 50,
  questions: [
    // Domain 1 (6)
    {
      id: "t4-q1",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "Which type of network communication MUST stop at the boundary of the broadcast domain (a router)?",
      options: ["Unicast", "Multicast (basic)", "Broadcast", "Anycast"],
      correct: 2,
      explanation:
        "Routers do not forward Layer-2 broadcast frames. Broadcasts are bounded by the broadcast domain. Routed multicast can cross routers when configured.",
    },
    {
      id: "t4-q2",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "Which is NOT typically considered an IoT device?",
      options: [
        "A smart thermostat",
        "A network-connected security camera",
        "A traditional desktop PC running standard office software",
        "A smart light bulb",
      ],
      correct: 2,
      explanation:
        "IoT refers to dedicated, often resource-limited devices designed to network everyday things. A general-purpose PC is not typically labelled IoT.",
    },
    {
      id: "t4-q3",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "Which cloud SERVICE model gives the customer responsibility for managing the operating system?",
      options: ["IaaS", "PaaS", "SaaS", "FaaS"],
      correct: 0,
      explanation:
        "With IaaS, the customer manages the OS and everything above. The provider only manages hardware, virtualization, and networking. PaaS removes the OS responsibility.",
    },
    {
      id: "t4-q4",
      type: "tf",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "A Type 1 hypervisor (bare-metal) runs as an application inside a host operating system.",
      correct: false,
      explanation:
        "Type 1 hypervisors run DIRECTLY on hardware — that's what 'bare-metal' means. Type 2 hypervisors (VirtualBox, Workstation) run inside a host OS.",
    },
    {
      id: "t4-q5",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "Which port does SSH use by default?",
      options: ["TCP 21", "TCP 22", "TCP 23", "TCP 25"],
      correct: 1,
      explanation:
        "SSH uses TCP 22. Telnet is 23. FTP control is 21. SMTP is 25.",
    },
    {
      id: "t4-q6",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "Which VPN protocol pair is commonly used together to provide both tunneling and strong encryption (the 'L2TP over IPsec' pattern)?",
      options: [
        "L2TP for tunneling + IPsec for encryption",
        "PPTP for encryption + RDP for tunneling",
        "SMTP for tunneling + IMAP for encryption",
        "IPv6 for tunneling + DHCP for encryption",
      ],
      correct: 0,
      explanation:
        "L2TP creates the tunnel but provides no encryption on its own — IPsec adds the encryption (transport or tunnel mode). PPTP is older and weaker.",
    },

    // Domain 2 (6)
    {
      id: "t4-q7",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "Which subnet mask corresponds to a /22 network?",
      options: [
        "255.255.252.0",
        "255.255.254.0",
        "255.255.255.0",
        "255.255.255.128",
      ],
      correct: 0,
      explanation:
        "A /22 mask is 22 ones. The third octet has 6 ones (192+128+...): 11111100 = 252. So /22 = 255.255.252.0.",
    },
    {
      id: "t4-q8",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "Which is the BROADCAST address for a host with IP 10.0.5.42 and mask 255.255.255.0 (/24)?",
      options: ["10.0.5.0", "10.0.5.1", "10.0.5.255", "10.0.255.255"],
      correct: 2,
      explanation:
        "A /24 means 256 addresses. The broadcast is the LAST address — 10.0.5.255. The network address is 10.0.5.0.",
    },
    {
      id: "t4-q9",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.2",
      question:
        "What is the line rate of a STANDARD T1 leased line?",
      options: ["64 kbps", "1.544 Mbps", "2.048 Mbps", "44.736 Mbps"],
      correct: 1,
      explanation:
        "T1 = 1.544 Mbps (24 channels × 64 kbps + framing). E1 = 2.048 Mbps. T3 = 44.736 Mbps.",
    },
    {
      id: "t4-q10",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "What is the maximum theoretical throughput of an 802.11ac (Wi-Fi 5) network?",
      options: ["54 Mbps", "150 Mbps", "600 Mbps", "Approximately 6.9 Gbps"],
      correct: 3,
      explanation:
        "802.11ac caps near 6.9 Gbps with wide channels and MU-MIMO. 802.11n is up to 600 Mbps; 802.11g is 54 Mbps.",
    },
    {
      id: "t4-q11",
      type: "multi",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which of the following are LEGITIMATE 802.11 wireless security options that should be considered today? (Select TWO.)",
      options: ["WEP", "WPA-TKIP", "WPA2-AES", "WPA3"],
      correct: [2, 3],
      pickN: 2,
      explanation:
        "WPA2-AES and WPA3 remain the only acceptable choices today. WEP is broken and WPA-TKIP is deprecated.",
    },
    {
      id: "t4-q12",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.4",
      question:
        "In a FULL-MESH topology with 5 nodes, how many direct links are required?",
      options: ["5", "8", "10", "20"],
      correct: 2,
      explanation:
        "Number of links in a full mesh = n × (n − 1) / 2 = 5 × 4 / 2 = 10.",
    },

    // Domain 3 (9)
    {
      id: "t4-q13",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "An admin wants to ensure that even if one of two switch uplinks fails, the network continues to function. Which Layer-2 protocol prevents loops while keeping the redundant link available?",
      options: ["RIP", "OSPF", "STP", "BGP"],
      correct: 2,
      explanation:
        "STP (or RSTP) blocks the redundant link while the primary is up; if the primary fails, STP unblocks the redundant link. RIP/OSPF/BGP are Layer-3 routing protocols.",
    },
    {
      id: "t4-q14",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which feature lets a single physical switch CONFIGURE virtual broadcast domains, segregating departments?",
      options: ["Port mirroring", "VLAN", "STP", "QoS"],
      correct: 1,
      explanation:
        "VLANs split a switch into multiple broadcast domains. Port mirroring duplicates traffic for analysis. STP prevents loops. QoS prioritizes traffic.",
    },
    {
      id: "t4-q15",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which port type on a switch is FORWARDING and accepts tagged frames for many VLANs?",
      options: ["Access port", "Trunk port", "Console port", "Mirror port"],
      correct: 1,
      explanation:
        "A trunk port carries multiple VLANs (802.1Q tagging). Access carries one VLAN with untagged frames. Console is for CLI management. Mirror copies traffic.",
    },
    {
      id: "t4-q16",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Two routes match a packet's destination — a /24 from RIP and a /28 from OSPF. Which route does the router use?",
      options: [
        "The /24 from RIP, because RIP has lower AD.",
        "The /28 from OSPF, because of longest prefix match.",
        "The /24, because OSPF metric is higher.",
        "Both routes are load-balanced.",
      ],
      correct: 1,
      explanation:
        "Longest prefix match wins FIRST in best-route selection. /28 is more specific than /24, so OSPF's /28 is used regardless of administrative distance.",
    },
    {
      id: "t4-q17",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which IGP is OPEN STANDARD and uses link-state SPF (Dijkstra's algorithm)?",
      options: ["EIGRP", "OSPF", "BGP", "RIP"],
      correct: 1,
      explanation:
        "OSPF is an open standard, link-state, runs Dijkstra's SPF. EIGRP was Cisco-proprietary (now open). RIP is distance-vector. BGP is path-vector EGP.",
    },
    {
      id: "t4-q18",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "What is the maximum distance for 1000BASE-LX over single-mode fiber, approximately?",
      options: ["100 m", "550 m", "5 km", "10 km"],
      correct: 3,
      explanation:
        "1000BASE-LX over single-mode fiber typically reaches up to 10 km (and longer with specific transceivers). 1000BASE-SX over multi-mode tops out near 550 m.",
    },
    {
      id: "t4-q19",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which type of cable jacket is REQUIRED in air-handling spaces above ceilings (return-air plenums) for fire safety?",
      options: ["Riser-rated (CMR)", "PVC general-purpose (CM)", "Plenum-rated (CMP)", "Outdoor-rated (CMX)"],
      correct: 2,
      explanation:
        "Plenum-rated (CMP) cables produce less smoke and toxic gas in a fire and are required by code in return-air plenum spaces.",
    },
    {
      id: "t4-q20",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "How many usable host addresses are available in a /24 IPv4 subnet?",
      options: ["256", "254", "126", "62"],
      correct: 1,
      explanation:
        "/24 = 8 host bits = 2^8 − 2 = 254 usable hosts. Subtract 1 for network and 1 for broadcast.",
    },
    {
      id: "t4-q21",
      type: "match",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Match each cable category to its TYPICAL maximum supported speed at 100 m.",
      left: ["CAT5", "CAT5e", "CAT6", "CAT6a"],
      right: ["100 Mbps", "1 Gbps", "1 Gbps (10 Gbps to ~55 m)", "10 Gbps"],
      explanation:
        "CAT5 = 100 Mbps. CAT5e = 1 Gbps. CAT6 = 1 Gbps to 100 m, 10 Gbps only to ~55 m. CAT6a = 10 Gbps to the full 100 m.",
    },

    // Domain 4 (10)
    {
      id: "t4-q22",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.1",
      question:
        "Which OSI layer manages SESSIONS such as setup, maintenance, and teardown of conversations between applications?",
      options: ["Layer 4 (Transport)", "Layer 5 (Session)", "Layer 6 (Presentation)", "Layer 7 (Application)"],
      correct: 1,
      explanation:
        "Session management is — by name — the Session layer (5). Examples: NetBIOS, RPC, PPTP.",
    },
    {
      id: "t4-q23",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.2",
      question:
        "Which TCP/IP layer maps to OSI Layer 3?",
      options: ["Network Access (Link)", "Internet", "Transport", "Application"],
      correct: 1,
      explanation:
        "The TCP/IP Internet layer (IP, ICMP, ARP) maps to OSI Layer 3 (Network). Network Access maps to OSI 1+2; Application covers 5/6/7.",
    },
    {
      id: "t4-q24",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "What is the FIRST usable host address in the 192.168.10.16/28 subnet?",
      options: ["192.168.10.15", "192.168.10.16", "192.168.10.17", "192.168.10.18"],
      correct: 2,
      explanation:
        "/28 has 16 addresses per subnet. Network = .16, broadcast = .31, usable hosts = .17 through .30.",
    },
    {
      id: "t4-q25",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "Which IPv4 ranges are PRIVATE per RFC 1918? (Choose the one TRUE statement.)",
      options: [
        "10.0.0.0/8, 192.168.0.0/16, and 172.16.0.0/12",
        "10.0.0.0/16, 192.168.0.0/24, and 172.0.0.0/8",
        "169.254.0.0/16 and 127.0.0.0/8",
        "Only 192.168.0.0/16",
      ],
      correct: 0,
      explanation:
        "The three RFC 1918 private blocks are 10/8, 172.16/12 (172.16–172.31), and 192.168/16. 169.254 is APIPA; 127 is loopback.",
    },
    {
      id: "t4-q26",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.4",
      question:
        "Which IPv6 address is the ALL-ROUTERS multicast on the link?",
      options: ["ff02::1", "ff02::2", "::1", "fe80::"],
      correct: 1,
      explanation:
        "ff02::2 = all routers on the local link. ff02::1 = all nodes on the link. ::1 = loopback. fe80::/10 = link-local.",
    },
    {
      id: "t4-q27",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Which port range is reserved for DYNAMIC / EPHEMERAL ports in TCP/UDP?",
      options: ["0–1023", "1024–49151", "49152–65535", "1–65535"],
      correct: 2,
      explanation:
        "Well-known: 0–1023. Registered: 1024–49151. Dynamic/ephemeral: 49152–65535 — the range OSes pick from for source ports.",
    },
    {
      id: "t4-q28",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Which two ports does DHCP use? (Pick the correct PAIR.)",
      options: ["TCP 67 / TCP 68", "UDP 67 / UDP 68", "UDP 53 / UDP 67", "TCP 53 / TCP 68"],
      correct: 1,
      explanation:
        "DHCP runs over UDP. Server listens on 67; client listens on 68.",
    },
    {
      id: "t4-q29",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "Which DNS record points an email-receiving domain to its mail server, and includes a priority value (lower = preferred)?",
      options: ["A", "MX", "TXT", "SRV"],
      correct: 1,
      explanation:
        "MX (Mail Exchange) records direct email and have a numeric preference. SRV records map services more generally; TXT carries free text.",
    },
    {
      id: "t4-q30",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "Which transitional cloud-service technology is sometimes called 'overlay' on existing IPv4 NAT to allow IPv6 connectivity?",
      options: ["Teredo", "IPv4 PAT", "DHCP relay", "DNS recursion"],
      correct: 0,
      explanation:
        "Teredo (originally Microsoft) tunnels IPv6 through UDP-encapsulated IPv4, including across NAT, to bridge legacy networks. 6to4 and ISATAP are also transition mechanisms.",
    },
    {
      id: "t4-q31",
      type: "tf",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "A DHCP relay agent (also called an IP helper) forwards client DHCP broadcasts across a router so a centralized DHCP server in a different subnet can respond.",
      correct: true,
      explanation:
        "Correct. Without a relay, broadcasts cannot cross the router. The relay re-sends the request to the configured DHCP server.",
    },

    // Domain 5 (9)
    {
      id: "t4-q32",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "Which troubleshooting approach is MOST appropriate when an end user reports that a specific web application is misbehaving but other Internet sites work?",
      options: [
        "Bottom-up (start at Physical)",
        "Top-down (start at Application)",
        "Substitution",
        "Replace the user's NIC immediately",
      ],
      correct: 1,
      explanation:
        "If basic connectivity works but ONE app is broken, start at Layer 7 (the application). Bottom-up is for total connectivity loss.",
    },
    {
      id: "t4-q33",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.2",
      question:
        "Which tool measures voltage and resistance and is commonly used to verify power supplies and continuity?",
      options: ["Multimeter", "Cable tester", "Toner & probe", "TDR"],
      correct: 0,
      explanation:
        "A multimeter measures voltage, resistance, and continuity. A cable tester checks pinout. A toner finds cables. A TDR locates breaks.",
    },
    {
      id: "t4-q34",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command would you use to view a host's MAC address?",
      options: ["ipconfig (basic)", "ipconfig /all", "ping -mac", "tracert"],
      correct: 1,
      explanation:
        "`ipconfig /all` shows MAC (physical address), DHCP server, DNS, lease info. Plain `ipconfig` only shows IP/mask/gateway.",
    },
    {
      id: "t4-q35",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "What does the Windows command `ping 127.0.0.1` test?",
      options: [
        "Connectivity to the default gateway.",
        "Connectivity to the DNS server.",
        "Functionality of the local TCP/IP stack.",
        "Internet routing.",
      ],
      correct: 2,
      explanation:
        "127.0.0.1 is the loopback. Pinging it tests that the local TCP/IP stack responds, regardless of physical link or external routing.",
    },
    {
      id: "t4-q36",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which command would you use to view DNS resolver cache entries on Windows?",
      options: ["ipconfig /flushdns", "ipconfig /displaydns", "nslookup -cache", "dig --cache"],
      correct: 1,
      explanation:
        "`ipconfig /displaydns` lists current DNS resolver cache entries. `/flushdns` clears them.",
    },
    {
      id: "t4-q37",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "Which Linux command shows the link state and basic configuration of all network interfaces (the modern replacement for ifconfig)?",
      options: ["ip addr show", "ifconfig", "ip link show", "iwconfig"],
      correct: 0,
      explanation:
        "`ip addr show` (or `ip a`) is the modern way to see addresses. `ip link show` shows link/state but not IPs. `iwconfig` is wireless-specific. `ifconfig` is deprecated.",
    },
    {
      id: "t4-q38",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "Which dig flag returns ONLY the bare-minimum answer in a single short line (useful for scripting)?",
      options: ["dig +short example.com", "dig +trace example.com", "dig -v", "dig --quick"],
      correct: 0,
      explanation:
        "`dig +short` prints only the answer (typically just an IP). `dig +trace` follows the full delegation chain.",
    },
    {
      id: "t4-q39",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "A user reports that 'the Internet is slow' from her computer. As the FIRST troubleshooting step, you should:",
      options: [
        "Run `ping -t` to a public IP and watch for loss.",
        "Reboot the local switch in the IDF.",
        "Identify the problem — interview the user and gather facts.",
        "Replace the user's NIC.",
      ],
      correct: 2,
      explanation:
        "Step 1 is always Identify the problem. Tools and substitutions come after you understand the symptom.",
    },
    {
      id: "t4-q40",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows tool can show what executable is using which TCP/UDP port (admin)?",
      options: ["arp -a", "ipconfig /all", "netstat -b", "nslookup"],
      correct: 2,
      explanation:
        "`netstat -b` (admin) lists each connection along with the executable that owns it.",
    },
  ],
};
