import type { Test } from "./types";

export const TEST5: Test = {
  id: "test-5",
  number: 5,
  title: "Test 5 — Final Mock Exam",
  subtitle:
    "Treat this as the real thing. 50-minute timer, all question types, balanced domain weights. Goal: 80%+.",
  durationMinutes: 50,
  questions: [
    // Domain 1 (6)
    {
      id: "t5-q1",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "Which type of network is owned and operated by a single organization for its own employees?",
      options: ["Internet", "Intranet", "Extranet", "DMZ"],
      correct: 1,
      explanation:
        "An intranet is internal to one organization. The Internet is global/public. An extranet extends limited access to partners. A DMZ is a perimeter zone.",
    },
    {
      id: "t5-q2",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "An organization wants to ENCRYPT and ISOLATE its IoT devices from production servers but use the same Wi-Fi access points. Which combination is BEST?",
      options: [
        "Place IoT on a separate VLAN/SSID with WPA3.",
        "Connect IoT to the public Internet only (no internal access).",
        "Disable Wi-Fi entirely and use Bluetooth for IoT.",
        "Use APIPA for all IoT addresses.",
      ],
      correct: 0,
      explanation:
        "Best practice for IoT is a dedicated SSID/VLAN with strong encryption (WPA3) so devices are segmented from production assets while sharing physical APs.",
    },
    {
      id: "t5-q3",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.2",
      question:
        "Which is BEST described as Software as a Service (SaaS)?",
      options: [
        "Renting a virtual machine in Azure to install Windows Server on.",
        "Deploying a Node.js app to Heroku without managing the OS.",
        "Using Google Workspace (Docs/Drive/Gmail) over the Web.",
        "Operating Active Directory on-prem in your own datacenter.",
      ],
      correct: 2,
      explanation:
        "SaaS = finished application accessed by users. Google Workspace fits. The first is IaaS, the second PaaS, the fourth is on-prem.",
    },
    {
      id: "t5-q4",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "Which type of VPN is configured PERMANENTLY between two firewalls so traffic between two offices is encrypted automatically?",
      options: ["Client-to-site VPN", "Site-to-site VPN", "RDP", "SMB share"],
      correct: 1,
      explanation:
        "Site-to-site VPNs are configured between gateways and stay up. Client-to-site VPNs are dialed by individual user clients.",
    },
    {
      id: "t5-q5",
      type: "single",
      domainId: "fundamentals",
      subobjectiveId: "1.3",
      question:
        "Which feature of RDP requires the client to authenticate BEFORE the remote desktop session is opened, reducing exposure to brute-force attacks?",
      options: ["NLA (Network Level Authentication)", "Clipboard redirection", "Smartcard pass-through", "Drive redirection"],
      correct: 0,
      explanation:
        "Network Level Authentication forces credentials before establishing the session, so an attacker cannot probe the desktop without valid credentials.",
    },
    {
      id: "t5-q6",
      type: "tf",
      domainId: "fundamentals",
      subobjectiveId: "1.1",
      question:
        "A peer-to-peer network typically scales BETTER than a client-server network for organizations of 1,000+ users.",
      correct: false,
      explanation:
        "False. Client-server scales better; centralized authentication, backups, and policy distribution become essential at scale. P2P is suitable for small workgroups.",
    },

    // Domain 2 (6)
    {
      id: "t5-q7",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "Which IP address is the loopback in IPv4?",
      options: ["169.254.0.1", "127.0.0.1", "192.168.0.1", "10.0.0.1"],
      correct: 1,
      explanation:
        "127.0.0.1 is the loopback address. 169.254.0.0/16 is APIPA. 192.168.x and 10.x are private addresses.",
    },
    {
      id: "t5-q8",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.2",
      question:
        "Which generation of cellular data is the most recent and capable of multi-gigabit throughput in the right conditions?",
      options: ["3G", "4G LTE", "5G", "EDGE"],
      correct: 2,
      explanation:
        "5G can provide multi-gigabit speeds in mmWave bands. 4G LTE peaks at 100s of Mbps. 3G is much slower; EDGE was 2G+.",
    },
    {
      id: "t5-q9",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "Which 802.11 standard introduced MULTI-USER MIMO (MU-MIMO) on 5 GHz to serve multiple clients in parallel?",
      options: ["802.11n", "802.11g", "802.11ac (Wi-Fi 5)", "802.11b"],
      correct: 2,
      explanation:
        "MU-MIMO arrived with 802.11ac Wave 2 (5 GHz only). 802.11ax (Wi-Fi 6) extends MU-MIMO to uplink and across both bands.",
    },
    {
      id: "t5-q10",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.3",
      question:
        "A wireless point-to-point bridge typically connects:",
      options: [
        "Two clients in ad hoc mode.",
        "Two LAN segments via a long-distance directional radio link.",
        "A laptop to its smartphone hotspot.",
        "An IoT sensor to a Bluetooth headset.",
      ],
      correct: 1,
      explanation:
        "Wireless bridges link two LANs over a directional radio link (often dish/yagi antennas), forming a point-to-point connection.",
    },
    {
      id: "t5-q11",
      type: "single",
      domainId: "infrastructures",
      subobjectiveId: "2.4",
      question:
        "In a CENTRAL switch architecture where every host connects to one switch, which topology is in use?",
      options: ["Bus", "Ring", "Star", "Mesh"],
      correct: 2,
      explanation:
        "A star topology has every host connect to a single central device (switch).",
    },
    {
      id: "t5-q12",
      type: "tf",
      domainId: "infrastructures",
      subobjectiveId: "2.1",
      question:
        "172.16.5.5 is in a private RFC 1918 range; 172.32.5.5 is NOT.",
      correct: true,
      explanation:
        "True. The private 172 block is 172.16.0.0 to 172.31.255.255 (a /12). 172.32.x.x is outside that block — it is a public address.",
    },

    // Domain 3 (9)
    {
      id: "t5-q13",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which device decreases the size of a BROADCAST domain?",
      options: ["Hub", "Unmanaged switch", "Bridge", "Router"],
      correct: 3,
      explanation:
        "Routers BREAK broadcast domains. Switches break collision domains but pass broadcasts within a VLAN. Hubs share one broadcast and one collision domain.",
    },
    {
      id: "t5-q14",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which standard is used for port-based AUTHENTICATION on Ethernet switches and Wi-Fi APs?",
      options: ["802.1Q", "802.1X", "802.3af", "802.11n"],
      correct: 1,
      explanation:
        "802.1X provides port-based authentication using EAP and a RADIUS server. 802.1Q is VLAN tagging. 802.3af is PoE. 802.11n is Wi-Fi.",
    },
    {
      id: "t5-q15",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "What is the MAIN difference between a managed and unmanaged switch?",
      options: [
        "Managed switches are faster.",
        "Managed switches expose configuration (CLI/web/SNMP) for VLANs, STP, ACLs.",
        "Unmanaged switches support PoE; managed do not.",
        "Managed switches can route IP packets; unmanaged cannot — that's the only difference.",
      ],
      correct: 1,
      explanation:
        "Managed switches let admins configure VLANs, STP/RSTP, ACLs, port security, mirroring, etc. Speed and PoE are independent of management.",
    },
    {
      id: "t5-q16",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which administrative distance is associated with a STATIC route on most major router platforms?",
      options: ["0", "1", "90", "120"],
      correct: 1,
      explanation:
        "Directly connected routes have AD 0; static routes have AD 1; EIGRP 90; OSPF 110; RIP 120. Lower AD wins.",
    },
    {
      id: "t5-q17",
      type: "multi",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "Which of the following are TRUE about NAT? (Select TWO.)",
      options: [
        "NAT translates source/destination addresses at the boundary between two networks.",
        "PAT (NAT overload) lets many private hosts share one public IP using unique ports.",
        "NAT requires a Layer 2 hub to function.",
        "NAT eliminates the need for IPv6.",
      ],
      correct: [0, 1],
      pickN: 2,
      explanation:
        "NAT rewrites IPs at network boundaries; PAT shares one public IP across many private hosts using unique source ports. NAT does not require a hub or eliminate the need for IPv6.",
    },
    {
      id: "t5-q18",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which copper cable category is the FIRST that supports 1 Gbps Ethernet to the full 100-meter distance?",
      options: ["CAT3", "CAT5", "CAT5e", "CAT6"],
      correct: 2,
      explanation:
        "CAT5e was specified for 1 Gbps to 100 m. CAT5 is rated for 100 Mbps. CAT6 also supports 1 Gbps (and 10 Gbps to 55 m).",
    },
    {
      id: "t5-q19",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.3",
      question:
        "Which fiber type uses a LARGER core (50 or 62.5 μm) and is intended for distances UP TO ~550 m at 1 Gbps?",
      options: ["Single-mode fiber", "Multi-mode fiber", "Coaxial RG-6", "STP CAT7"],
      correct: 1,
      explanation:
        "Multi-mode fiber has a larger core, uses LED/VCSEL light, and is suited for shorter intra-building runs.",
    },
    {
      id: "t5-q20",
      type: "single",
      domainId: "hardware",
      subobjectiveId: "3.1",
      question:
        "Which broadcast/collision domain statement is TRUE for a 24-port unmanaged switch?",
      options: [
        "1 broadcast domain, 1 collision domain.",
        "1 broadcast domain, 24 collision domains.",
        "24 broadcast domains, 1 collision domain.",
        "24 broadcast domains, 24 collision domains.",
      ],
      correct: 1,
      explanation:
        "Each switch port is its own collision domain (24 total), but all ports share a single broadcast domain (one VLAN). Routers or VLANs are needed to split broadcasts.",
    },
    {
      id: "t5-q21",
      type: "tf",
      domainId: "hardware",
      subobjectiveId: "3.2",
      question:
        "BGP is the routing protocol that runs the Internet between autonomous systems.",
      correct: true,
      explanation:
        "Correct. BGP is the de-facto EGP that interconnects autonomous systems on the Internet.",
    },

    // Domain 4 (10)
    {
      id: "t5-q22",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.1",
      question:
        "Which OSI layer's PDU is a SEGMENT (TCP) or DATAGRAM (UDP)?",
      options: ["Layer 2", "Layer 3", "Layer 4", "Layer 7"],
      correct: 2,
      explanation:
        "Layer 4 (Transport) PDU = segment for TCP and datagram for UDP.",
    },
    {
      id: "t5-q23",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.2",
      question:
        "Which TCP feature controls how much data the sender can have in flight before requiring an acknowledgement?",
      options: ["Sliding window", "Fragmentation", "Three-way handshake", "FIN-ACK"],
      correct: 0,
      explanation:
        "TCP uses a sliding window. The receiver advertises a window size; the sender keeps that many unacknowledged bytes outstanding.",
    },
    {
      id: "t5-q24",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "What is the CIDR equivalent of subnet mask 255.255.255.224?",
      options: ["/26", "/27", "/28", "/29"],
      correct: 1,
      explanation:
        "/27 = 27 ones = 255.255.255.224. /26 = 192. /28 = 240. /29 = 248.",
    },
    {
      id: "t5-q25",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.3",
      question:
        "An IPv4 address starts with 224. Which class is it?",
      options: ["A", "B", "C", "D (multicast)"],
      correct: 3,
      explanation:
        "Class D is 224–239 and is reserved for multicast. Class A 1–126; B 128–191; C 192–223; E 240–255.",
    },
    {
      id: "t5-q26",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.4",
      question:
        "Which IPv6 type ELIMINATES the need for IPv4-style broadcasts?",
      options: ["Loopback", "Link-local", "Multicast", "Anycast"],
      correct: 2,
      explanation:
        "IPv6 has no broadcast. Multicast (ff00::/8) replaces it for one-to-many communication.",
    },
    {
      id: "t5-q27",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Which transport-protocol/port combination is correct for SNMP polling?",
      options: ["TCP 161", "UDP 161", "TCP 162", "UDP 25"],
      correct: 1,
      explanation:
        "SNMP uses UDP. 161 for the agent (polling); 162 for traps (asynchronous notifications).",
    },
    {
      id: "t5-q28",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "What is the order of name resolution sources a Windows client checks?",
      options: [
        "DNS first, then HOSTS, then cache.",
        "Cache → HOSTS → DNS resolver → root/TLD/authoritative.",
        "Routing table → DNS → HOSTS.",
        "WINS → ARP → DHCP.",
      ],
      correct: 1,
      explanation:
        "Cache → HOSTS file → configured DNS resolver, which then iteratively walks root → TLD → authoritative as needed.",
    },
    {
      id: "t5-q29",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "Which DNS record at the apex of a zone contains zone-authority information including the primary name server, the contact email, and refresh timers?",
      options: ["NS", "MX", "SOA", "TXT"],
      correct: 2,
      explanation:
        "The SOA (Start of Authority) record holds zone-authority metadata. NS records list the authoritative name servers.",
    },
    {
      id: "t5-q30",
      type: "single",
      domainId: "protocols",
      subobjectiveId: "4.7",
      question:
        "In a residential router, which feature MUST be configured if you want a friend to reach your home web server (10.0.0.10:80) from the Internet?",
      options: [
        "Stateless packet filter",
        "Port forwarding",
        "Dynamic NAT pool",
        "DHCP relay",
      ],
      correct: 1,
      explanation:
        "Port forwarding (a destination NAT) maps an inbound public port (often 80) to a private host:port (10.0.0.10:80) so external traffic reaches the internal server.",
    },
    {
      id: "t5-q31",
      type: "order",
      domainId: "protocols",
      subobjectiveId: "4.6",
      question:
        "Place the steps of a recursive DNS query in order, FIRST to LAST.",
      items: [
        "Client checks local DNS cache.",
        "Client checks the HOSTS file.",
        "Client sends a recursive query to its configured resolver.",
        "Resolver iteratively queries root → TLD → authoritative servers.",
        "Resolver returns the final answer to the client.",
      ],
      explanation:
        "The OS goes cache → HOSTS file → configured resolver. The resolver then walks the public DNS tree (recursive walk: root, TLD, authoritative) and returns the answer.",
    },

    // Domain 5 (9)
    {
      id: "t5-q32",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "What is the LAST step in the structured troubleshooting methodology?",
      options: [
        "Verify full system functionality.",
        "Document findings, actions, and outcomes.",
        "Establish a theory of probable cause.",
        "Implement the solution.",
      ],
      correct: 1,
      explanation:
        "The methodology ends with documentation. After verifying functionality, you document so the next person benefits.",
    },
    {
      id: "t5-q33",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.2",
      question:
        "A technician needs to TRACE a specific drop from the user's wall plate back to the patch panel in a messy MDF. Which tool is BEST?",
      options: ["Multimeter", "Tone generator and probe", "OTDR", "Loopback plug"],
      correct: 1,
      explanation:
        "A toner injects a tone on one end; the probe finds the matching cable on the other. Perfect for tracing.",
    },
    {
      id: "t5-q34",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "A laptop on Wi-Fi can ping 1.1.1.1 but cannot resolve any name. Which command would help VERIFY whether the configured DNS server itself is responding?",
      options: ["nslookup example.com", "ipconfig /release", "tracert 1.1.1.1", "arp -a"],
      correct: 0,
      explanation:
        "`nslookup` queries DNS directly. If it returns a server-not-responding error, you know the configured DNS server is the problem.",
    },
    {
      id: "t5-q35",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which Windows command BEST shows the local routing table?",
      options: ["route print", "tracert", "nslookup", "ipconfig /all"],
      correct: 0,
      explanation:
        "`route print` (or equivalently `netstat -r`) shows the local routing table. `tracert` shows the path to a specific host.",
    },
    {
      id: "t5-q36",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.3",
      question:
        "Which command would you use to refresh the DHCP lease on a specific Windows interface?",
      options: ["ipconfig /renew", "ipconfig /flushdns", "ipconfig /registerdns", "netstat -r"],
      correct: 0,
      explanation:
        "`ipconfig /renew` renews the DHCP lease. `/release` gives it back; you typically combine release + renew.",
    },
    {
      id: "t5-q37",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "Which Linux command displays IPv6 neighbor entries (the IPv6 equivalent of an ARP cache)?",
      options: ["ip neigh show", "ip route show", "netstat -an", "dig"],
      correct: 0,
      explanation:
        "`ip neigh show` (or `ip -6 neighbor`) lists the IPv6 neighbor cache (and IPv4 ARP entries).",
    },
    {
      id: "t5-q38",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.4",
      question:
        "On Linux, you suspect a server has hung TCP connections. Which command lists ALL TCP sockets in numeric form, including listeners?",
      options: ["ss -tan", "tracepath", "host", "ip route"],
      correct: 0,
      explanation:
        "`ss -tan` lists all (a) TCP (t) sockets in numeric (n) form. The classic equivalent is `netstat -tan`.",
    },
    {
      id: "t5-q39",
      type: "single",
      domainId: "troubleshooting",
      subobjectiveId: "5.1",
      question:
        "After implementing a fix, what is the BEST way to verify the issue is resolved?",
      options: [
        "Have the user reproduce the original failing scenario successfully.",
        "Reboot the server and walk away.",
        "Send an email saying it's fixed.",
        "Update the documentation immediately without testing.",
      ],
      correct: 0,
      explanation:
        "Verification means demonstrating that the original failing scenario now succeeds — typically by repeating it with the user. Documentation comes after verification.",
    },
    {
      id: "t5-q40",
      type: "match",
      domainId: "protocols",
      subobjectiveId: "4.5",
      question:
        "Match each well-known service to its default TCP/UDP port.",
      left: ["HTTPS", "SSH", "DNS (queries)", "RDP"],
      right: ["TCP 443", "TCP 22", "UDP 53", "TCP 3389"],
      explanation:
        "HTTPS = TCP 443. SSH = TCP 22. DNS queries = UDP 53. RDP = TCP 3389.",
    },
  ],
};
