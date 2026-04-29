import type { Test } from "./types";

export const TEST1: Test = {
  id: "test-1",
  number: 1,
  title: "Test 1 — Foundation Sweep",
  subtitle:
    "Covers all 5 domains with definition-style questions. Aim 70%+ on first try, 80%+ on second.",
  durationMinutes: 50,
  questions: [
    // Domain 1 — Fundamentals (6)
    {
      id: "t1-q1",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "An organization shares a portion of its internal network with external partners while restricting access to internal employees only. What type of network configuration is this?",
      options: ["Internet", "Intranet", "Extranet", "DMZ"],
      correct: 2,
      explanation:
        "An extranet extends a company's intranet to trusted external parties (suppliers, partners, customers). The Internet is public; an intranet is internal-only; a DMZ is a perimeter network for public-facing services.",
    },
    {
      id: "t1-q2",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "Which transmission type sends data from one host to a single specific destination?",
      options: ["Broadcast", "Multicast", "Unicast", "Anycast"],
      correct: 2,
      explanation:
        "Unicast = one-to-one. Multicast = one-to-group. Broadcast = one-to-all on a segment. Anycast routes to the nearest of many advertised endpoints.",
    },
    {
      id: "t1-q3",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "Which describes a Type 1 (bare-metal) hypervisor?",
      options: [
        "Runs as an application on top of a host operating system.",
        "Runs directly on the host hardware without an underlying OS.",
        "Only manages container workloads.",
        "Is the same as a virtual switch.",
      ],
      correct: 1,
      explanation:
        "Type 1 hypervisors (ESXi, Hyper-V Server, Xen, KVM) install directly on the hardware. Type 2 hypervisors (VirtualBox, VMware Workstation) run inside a host OS.",
    },
    {
      id: "t1-q4",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "A company rents a managed application like Microsoft 365 from a provider. Which cloud service model is this?",
      options: ["IaaS", "PaaS", "SaaS", "FaaS"],
      correct: 2,
      explanation:
        "SaaS (Software as a Service) delivers a finished application. With IaaS the customer manages OS+apps; with PaaS the customer manages just apps.",
    },
    {
      id: "t1-q5",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "A user at home needs to administer their corporate desktop as if they were sitting in the office. Which protocol is most appropriate?",
      options: ["FTP", "SMTP", "RDP", "SNMP"],
      correct: 2,
      explanation:
        "Remote Desktop Protocol (RDP, TCP 3389) provides full graphical control of a remote Windows desktop. The other protocols serve different purposes.",
    },
    {
      id: "t1-q6",
      type: "tf",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "A site-to-site VPN connects two networks together using an encrypted tunnel over the public Internet.",
      correct: true,
      explanation:
        "Correct. Site-to-site VPNs are typically built between firewalls/VPN gateways using IPsec, turning the public Internet into a virtual private WAN.",
    },

    // Domain 2 — Infrastructures (6)
    {
      id: "t1-q7",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "A network segment that hosts public-facing servers (web, mail) while shielding the internal LAN is called a:",
      options: ["VLAN", "DMZ (perimeter network)", "WAN", "Intranet"],
      correct: 1,
      explanation:
        "A DMZ (or perimeter network) sits between the Internet and the internal LAN. The firewall allows the Internet to reach the DMZ on specific ports but limits the DMZ from initiating connections inward.",
    },
    {
      id: "t1-q8",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "A switch port that carries traffic for multiple VLANs and uses 802.1Q tagging is called:",
      options: ["Access port", "Trunk port", "Console port", "Routed port"],
      correct: 1,
      explanation:
        "A trunk port carries multiple VLANs by tagging frames with their VLAN ID using 802.1Q. An access port belongs to a single VLAN and carries untagged frames.",
    },
    {
      id: "t1-q9",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.2",
      question:
        "Which WAN technology has the HIGHEST round-trip latency due to the distance signals must travel?",
      options: ["DSL", "Cable (DOCSIS)", "Geostationary satellite", "Fiber"],
      correct: 2,
      explanation:
        "Geostationary satellites orbit ~35,786 km above the equator. The signal must travel up and down, giving round-trip latencies around 600 ms — much higher than terrestrial links.",
    },
    {
      id: "t1-q10",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which Wi-Fi standard operates in BOTH the 2.4 GHz and 5 GHz bands and supports MIMO?",
      options: ["802.11a", "802.11b", "802.11ac (Wi-Fi 5)", "802.11n (Wi-Fi 4)"],
      correct: 3,
      explanation:
        "802.11n was the first standard to operate in both 2.4 and 5 GHz with MIMO, up to ~600 Mbps. 802.11ac is 5 GHz only.",
    },
    {
      id: "t1-q11",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which wireless security protocol is considered cryptographically broken and should NOT be used?",
      options: ["WPA3", "WPA2-AES", "WEP", "802.1X"],
      correct: 2,
      explanation:
        "WEP (Wired Equivalent Privacy) has been broken since the early 2000s. The order from weakest to strongest is WEP < WPA < WPA2 < WPA3.",
    },
    {
      id: "t1-q12",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.4",
      question:
        "Which physical topology is the MOST common in modern Ethernet LANs?",
      options: ["Bus", "Ring", "Star", "Mesh"],
      correct: 2,
      explanation:
        "A star topology — every host connects to a central switch — is the dominant physical layout for switched Ethernet today.",
    },

    // Domain 3 — Hardware (9)
    {
      id: "t1-q13",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "At which OSI layer does an unmanaged Ethernet switch operate primarily?",
      options: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)"],
      correct: 1,
      explanation:
        "Switches forward frames based on MAC addresses, which are Layer-2 (Data Link) addresses. Layer-3 switches additionally route IP packets at Layer 3.",
    },
    {
      id: "t1-q14",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which protocol prevents loops in a switched network with redundant links?",
      options: ["RIP", "STP (Spanning Tree Protocol)", "OSPF", "ARP"],
      correct: 1,
      explanation:
        "STP (802.1D, modernized as RSTP/802.1w) detects redundant Layer-2 paths and blocks them until needed. RIP and OSPF are Layer-3 routing protocols.",
    },
    {
      id: "t1-q15",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which device is BEST described as Layer 1 only — repeats every signal to every port?",
      options: ["Switch", "Router", "Hub", "Bridge"],
      correct: 2,
      explanation:
        "A hub is a Layer-1 multi-port repeater. It does not learn MAC addresses, has a single collision domain, and is obsolete in favor of switches.",
    },
    {
      id: "t1-q16",
      type: "multi",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which of the following are TRUE about a switch's MAC address table? (Select TWO.)",
      options: [
        "It is built from the destination MAC of incoming frames.",
        "It is built from the source MAC of incoming frames.",
        "Entries time out after a configurable aging period.",
        "It contains IP-to-MAC mappings.",
      ],
      correct: [1, 2],
      pickN: 2,
      explanation:
        "Switches learn MAC addresses from the SOURCE field of incoming frames and age the entries (often ~5 minutes). IP-to-MAC mappings are kept in the ARP cache, not the MAC table.",
    },
    {
      id: "t1-q17",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which of the following is an EGP (Exterior Gateway Protocol) used to route between autonomous systems on the Internet?",
      options: ["RIP", "OSPF", "EIGRP", "BGP"],
      correct: 3,
      explanation:
        "BGP is the only widely deployed EGP. RIP, OSPF, and EIGRP are IGPs used inside a single organization.",
    },
    {
      id: "t1-q18",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "A home router that allows many internal devices to share one public IP address by using unique source ports is performing:",
      options: ["Static NAT", "Dynamic NAT", "PAT (NAT overload)", "DNS resolution"],
      correct: 2,
      explanation:
        "PAT (Port Address Translation, also called NAT overload) lets many private IPs share one public IP using unique source ports. Static NAT is 1:1; dynamic NAT pools multiple public IPs.",
    },
    {
      id: "t1-q19",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "What is the maximum cable distance for 1000BASE-T Ethernet over CAT5e?",
      options: ["55 meters", "100 meters", "200 meters", "550 meters"],
      correct: 1,
      explanation:
        "CAT5e and above support 1 Gbps Ethernet to 100 meters. CAT6 supports 10 Gbps but only to ~55 m; CAT6a extends 10 G to the full 100 m.",
    },
    {
      id: "t1-q20",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which type of fiber-optic cable uses a laser source and supports the LONGEST distances?",
      options: ["Multi-mode fiber (MMF)", "Single-mode fiber (SMF)", "Coaxial RG-6", "STP CAT7"],
      correct: 1,
      explanation:
        "Single-mode fiber has a tiny core (~9 μm), uses a laser source, and supports tens of kilometers. Multi-mode uses LED/VCSEL and tops out around 550 m at 1 Gbps.",
    },
    {
      id: "t1-q21",
      type: "tf",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Fiber-optic cable is susceptible to electromagnetic interference (EMI).",
      correct: false,
      explanation:
        "Fiber carries light through glass; it is immune to EMI. Copper cabling (UTP, STP) is the medium susceptible to EMI.",
    },

    // Domain 4 — Protocols and Services (10)
    {
      id: "t1-q22",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.1",
      question:
        "At which OSI layer does a router operate?",
      options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"],
      correct: 2,
      explanation:
        "Routers forward IP packets based on Layer-3 information (destination IP). Switches operate at Layer 2; hubs at Layer 1.",
    },
    {
      id: "t1-q23",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.1",
      question:
        "Which Protocol Data Unit (PDU) corresponds to OSI Layer 2?",
      options: ["Bits", "Frames", "Packets", "Segments"],
      correct: 1,
      explanation:
        "Layer 2 = frames. Layer 1 = bits, Layer 3 = packets, Layer 4 = segments (TCP) / datagrams (UDP).",
    },
    {
      id: "t1-q24",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.2",
      question:
        "Which two messages establish a TCP connection (place them in a single answer)?",
      options: [
        "ACK, FIN, ACK",
        "SYN, SYN-ACK, ACK",
        "GET, RESPONSE, ACK",
        "DISCOVER, OFFER, REQUEST",
      ],
      correct: 1,
      explanation:
        "TCP's three-way handshake is SYN → SYN-ACK → ACK. The four DHCP messages are DISCOVER/OFFER/REQUEST/ACK — different protocol entirely.",
    },
    {
      id: "t1-q25",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "Which IPv4 range is RESERVED for private use as defined in RFC 1918?",
      options: ["100.64.0.0/10", "172.16.0.0/12", "169.254.0.0/16", "127.0.0.0/8"],
      correct: 1,
      explanation:
        "172.16.0.0/12 (172.16 – 172.31) is one of three RFC 1918 private ranges. 169.254/16 is APIPA, 127/8 is loopback, 100.64/10 is the carrier-grade NAT range.",
    },
    {
      id: "t1-q26",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "How many usable host addresses are available in a /27 subnet?",
      options: ["14", "30", "62", "126"],
      correct: 1,
      explanation:
        "A /27 leaves 32 - 27 = 5 host bits → 2^5 - 2 = 30 usable hosts (subtract network and broadcast).",
    },
    {
      id: "t1-q27",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.4",
      question:
        "Which IPv6 address range is reserved for link-local addresses, similar in purpose to IPv4 APIPA?",
      options: ["::1/128", "fe80::/10", "ff00::/8", "2000::/3"],
      correct: 1,
      explanation:
        "fe80::/10 is the link-local prefix in IPv6. ::1 is loopback, ff00::/8 is multicast, 2000::/3 is global unicast.",
    },
    {
      id: "t1-q28",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Which port is used by HTTPS by default?",
      options: ["80", "143", "443", "3389"],
      correct: 2,
      explanation:
        "HTTPS uses TCP 443. HTTP is 80, IMAP is 143, RDP is 3389.",
    },
    {
      id: "t1-q29",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "Which DNS record type maps a hostname to an IPv6 address?",
      options: ["A", "AAAA", "CNAME", "MX"],
      correct: 1,
      explanation:
        "AAAA (quad-A) records map a name to an IPv6 address. A records map to IPv4. CNAME is an alias to another name. MX points to a mail server.",
    },
    {
      id: "t1-q30",
      type: "order",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "Place the four DHCP messages in the correct DORA order, from first to last.",
      items: ["Discover", "Offer", "Request", "Acknowledge"],
      explanation:
        "DHCP DORA: the client broadcasts Discover; one or more servers respond with Offer; the client broadcasts a Request choosing one offer; the chosen server sends Acknowledge to confirm the lease.",
    },
    {
      id: "t1-q31",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "Which firewall type tracks the state of TCP connections so it can permit return traffic for connections that started inside?",
      options: [
        "Stateless packet filter",
        "Stateful inspection firewall",
        "Layer-1 hub",
        "DNS forwarder",
      ],
      correct: 1,
      explanation:
        "A stateful inspection firewall maintains a connection table so return packets matching an existing flow are allowed automatically. Stateless filters judge each packet in isolation.",
    },

    // Domain 5 — Troubleshooting (9)
    {
      id: "t1-q32",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "A user reports they can't reach the Internet. According to the standard troubleshooting process, what should you do FIRST?",
      options: [
        "Reboot the user's computer.",
        "Identify the problem (interview the user, gather facts).",
        "Replace the network cable.",
        "Re-image the user's machine.",
      ],
      correct: 1,
      explanation:
        "Step 1 of the structured methodology is always to IDENTIFY the problem — gather information, ask what changed, reproduce the issue. Don't jump to fixes.",
    },
    {
      id: "t1-q33",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.2",
      question:
        "Which tool injects a tone onto a cable so a probe can find the cable on the other end?",
      options: ["Cable tester", "Multimeter", "Tone generator and probe (toner)", "Loopback plug"],
      correct: 2,
      explanation:
        "A tone generator with a probe (sometimes called a 'fox and hound') is used to identify which cable in a bundle goes where.",
    },
    {
      id: "t1-q34",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.2",
      question:
        "A technician needs to find the distance to a break in a fiber-optic cable. Which tool is most appropriate?",
      options: ["TDR", "OTDR", "Multimeter", "Crimper"],
      correct: 1,
      explanation:
        "OTDR (Optical Time-Domain Reflectometer) is used for fiber. TDR is the same idea for copper.",
    },
    {
      id: "t1-q35",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command displays the IP configuration, default gateway, MAC address, DHCP server, and DNS servers for ALL adapters?",
      options: ["ipconfig", "ipconfig /all", "ping /all", "netstat -an"],
      correct: 1,
      explanation:
        "ipconfig /all expands the basic ipconfig output to include MAC, DHCP server, DNS, lease times, and more.",
    },
    {
      id: "t1-q36",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows tool combines the functionality of tracert and ping to show packet loss per hop over time?",
      options: ["nslookup", "pathping", "telnet", "arp"],
      correct: 1,
      explanation:
        "pathping = tracert + sustained ping. Excellent for finding the hop where loss is occurring on intermittent issues.",
    },
    {
      id: "t1-q37",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "A workstation has IP 169.254.42.13. What does this MOST LIKELY indicate?",
      options: [
        "The network is using IPv6.",
        "The workstation has a static private IP.",
        "DHCP failed to respond and APIPA assigned a link-local address.",
        "The router rejected the host's MAC.",
      ],
      correct: 2,
      explanation:
        "169.254.0.0/16 is the APIPA range. Windows assigns it automatically when a DHCP server cannot be reached. Symptom: local-only connectivity, no Internet.",
    },
    {
      id: "t1-q38",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "On a modern Linux system, which command shows interface IP addresses (the modern replacement for ifconfig)?",
      options: ["ip addr show", "netsh interface", "show ip", "iwconfig"],
      correct: 0,
      explanation:
        "`ip addr show` (often shortened to `ip a`) is part of the iproute2 suite and replaces the older ifconfig.",
    },
    {
      id: "t1-q39",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "Which Linux tool performs a detailed DNS query and is preferred for diagnostics?",
      options: ["dig", "ip", "ss", "traceroute"],
      correct: 0,
      explanation:
        "`dig` provides verbose DNS query output (TTL, flags, authority section). `host` is a simpler alternative.",
    },
    {
      id: "t1-q40",
      type: "tf",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Successfully pinging 127.0.0.1 confirms that the local TCP/IP stack is functional, even if the network cable is unplugged.",
      correct: true,
      explanation:
        "127.0.0.1 is the loopback address. It tests the local IP stack without sending any traffic on the wire, so the result is independent of physical link state.",
    },
  ],
};
