import type { Lesson } from "./types";

export const M4: Lesson[] = [
  {
    id: "4.1-osi",
    domainId: "protocols",
    subobjectiveId: "4.1",
    number: "4.1",
    title: "The OSI 7-layer model",
    summary:
      "The mental model the entire industry uses to describe networks. Memorize the 7 layers, in order, with the PDU and the example device/protocol at each layer.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "OSI model", definition: "Open Systems Interconnection — a 7-layer reference model from ISO." },
      { term: "PDU", definition: "Protocol Data Unit — the unit at a given layer (bits / frames / packets / segments / data)." },
      { term: "MAC address", definition: "Media Access Control — 48-bit Layer-2 hardware address (e.g., 00:1A:2B:3C:4D:5E)." },
      { term: "ARP", definition: "Address Resolution Protocol — maps IPv4 addresses to MAC addresses on a LAN." },
      { term: "Encapsulation", definition: "Each layer wraps the PDU above it with its own header (and sometimes trailer)." },
    ],
    blocks: [
      { type: "h2", text: "Layers, top to bottom" },
      {
        type: "table",
        headers: ["#", "Layer", "PDU", "Examples"],
        rows: [
          ["7", "Application", "Data", "HTTP, HTTPS, FTP, SMTP, DNS, DHCP, IMAP, POP3, RDP"],
          ["6", "Presentation", "Data", "TLS/SSL, JPEG, ASCII, encryption, compression, encoding"],
          ["5", "Session", "Data", "NetBIOS, RPC, PPTP, NFS — establishing/managing sessions"],
          ["4", "Transport", "Segment (TCP) / Datagram (UDP)", "TCP, UDP — ports"],
          ["3", "Network", "Packet", "IP (v4/v6), ICMP, IPsec, OSPF, ARP (between L2/L3) — routers"],
          ["2", "Data Link", "Frame", "Ethernet (802.3), Wi-Fi (802.11), PPP, MAC, ARP, switches, NICs, bridges"],
          ["1", "Physical", "Bits", "Cables, hubs, repeaters, connectors, signal voltage"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Mnemonics — pick one and stick to it",
        text:
          "Top-to-bottom: 'All People Seem To Need Data Processing' — Application, Presentation, Session, Transport, Network, Data Link, Physical. Bottom-to-top: 'Please Do Not Throw Sausage Pizza Away'.",
      },

      { type: "h3", text: "Devices at each layer (the classic exam table)" },
      {
        type: "table",
        headers: ["Device", "Layer"],
        rows: [
          ["Hub, repeater, cable, NIC PHY", "1 — Physical"],
          ["Switch, bridge, NIC MAC, wireless AP", "2 — Data Link"],
          ["Router, Layer 3 switch", "3 — Network"],
          ["Firewall (basic stateful)", "3 / 4"],
          ["Application-aware firewall, load balancer L7", "7 — Application"],
        ],
      },

      { type: "h3", text: "Encapsulation: how data moves down the stack" },
      {
        type: "p",
        text:
          "When you click 'send' in an email, here's what happens going DOWN the stack on the sender's machine:",
      },
      {
        type: "ol",
        items: [
          "Layer 7 builds the data (the email).",
          "Layer 6 may encrypt/compress (e.g., TLS).",
          "Layer 5 establishes a session.",
          "Layer 4 chunks into TCP segments and adds source/destination ports.",
          "Layer 3 wraps segments into IP packets with source/destination IP.",
          "Layer 2 wraps packets into Ethernet frames with source/destination MAC.",
          "Layer 1 sends bits on the wire.",
        ],
      },
      {
        type: "p",
        text:
          "On the receiving side, each layer strips its header and hands the payload up. This is called de-encapsulation.",
      },

      { type: "h3", text: "MAC addresses and ARP" },
      {
        type: "p",
        text:
          "Every NIC has a 48-bit MAC address burned into it (and often a configurable software MAC). The first 24 bits are the OUI (Organizationally Unique Identifier — identifies the manufacturer); the last 24 bits are the device serial. Format: 6 hex bytes separated by colons or dashes (00:1A:2B:3C:4D:5E).",
      },
      {
        type: "p",
        text:
          "ARP (Address Resolution Protocol) maps IPv4 → MAC on the local segment. When your PC needs to send a packet to 192.168.1.1 but doesn't know the MAC, it broadcasts: 'Who has 192.168.1.1?' The owner replies with its MAC, and the answer goes into the ARP cache.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Where does ARP live?",
        text:
          "ARP is awkward — it operates at the L2/L3 boundary. Most exams call it Layer 2 (because it deals with MAC) but Cisco materials sometimes show it at Layer 3 because it serves IP. ITS Networking treats it as Layer 2.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Layers top-to-bottom: Application, Presentation, Session, Transport, Network, Data Link, Physical.",
          "PDUs: bits → frames → packets → segments → data.",
          "Switch = L2, Router = L3, Hub = L1.",
          "MAC = 48 bits = 6 hex bytes; first 3 = OUI.",
          "ARP resolves IPv4 → MAC on the local LAN via broadcast.",
        ],
      },
    ],
  },

  {
    id: "4.2-tcpip",
    domainId: "protocols",
    subobjectiveId: "4.2",
    number: "4.2",
    title: "The TCP/IP model and the TCP three-way handshake",
    summary:
      "The TCP/IP model is what real networks actually run on. It has 4 layers, and each maps to one or more OSI layers. Know TCP vs UDP cold.",
    estimatedMinutes: 16,
    keyTerms: [
      { term: "TCP/IP model", definition: "4 layers: Network Access (Link), Internet, Transport, Application." },
      { term: "TCP", definition: "Transmission Control Protocol — connection-oriented, reliable, ordered." },
      { term: "UDP", definition: "User Datagram Protocol — connectionless, fire-and-forget, low overhead." },
      { term: "Three-way handshake", definition: "TCP connection setup: SYN, SYN-ACK, ACK." },
    ],
    blocks: [
      { type: "h2", text: "TCP/IP layers and OSI mapping" },
      {
        type: "table",
        headers: ["TCP/IP layer", "OSI layers it covers", "Example"],
        rows: [
          ["Application", "5, 6, 7", "HTTP, FTP, DNS, SMTP"],
          ["Transport", "4", "TCP, UDP"],
          ["Internet", "3", "IP, ICMP, ARP"],
          ["Network Access (Link)", "1, 2", "Ethernet, Wi-Fi, NIC drivers"],
        ],
      },

      { type: "h3", text: "TCP vs UDP" },
      {
        type: "table",
        headers: ["Feature", "TCP", "UDP"],
        rows: [
          ["Connection", "Connection-oriented (3-way handshake)", "Connectionless"],
          ["Reliability", "Acknowledged, retransmitted", "No acknowledgements"],
          ["Ordering", "Guaranteed in-order delivery", "May arrive out of order"],
          ["Flow control", "Yes (windowing)", "No"],
          ["Header size", "20 bytes", "8 bytes"],
          ["Use cases", "HTTP/HTTPS, FTP, SSH, SMTP, IMAP", "DNS queries, DHCP, VoIP, video streaming, online games"],
        ],
      },

      { type: "h3", text: "The TCP three-way handshake" },
      {
        type: "ol",
        items: [
          "SYN — client sends a segment with the SYN flag set, plus an initial sequence number.",
          "SYN-ACK — server replies with both SYN and ACK flags set, its own initial sequence number, and the ACK number = client's seq + 1.",
          "ACK — client sends ACK to confirm.",
        ],
      },
      {
        type: "p",
        text:
          "After the handshake, both sides agree on initial sequence numbers and the connection is ESTABLISHED. To close, TCP uses a four-way handshake (FIN, ACK, FIN, ACK).",
      },

      { type: "h3", text: "Sequence numbers and windowing" },
      {
        type: "p",
        text:
          "Each TCP byte gets a sequence number. The receiver acknowledges the next expected byte. The receive window tells the sender how much data it can have outstanding without an ACK — that's TCP's flow control mechanism.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "TCP/IP has 4 layers: Network Access, Internet, Transport, Application.",
          "TCP: handshake, reliable, ordered. UDP: no handshake, fast, lossy.",
          "Three-way handshake = SYN, SYN-ACK, ACK.",
          "DNS queries usually use UDP; HTTP/SMTP/SSH use TCP.",
        ],
      },
    ],
  },

  {
    id: "4.3-ipv4",
    domainId: "protocols",
    subobjectiveId: "4.3",
    number: "4.3",
    title: "IPv4: addressing, classes, subnetting, private ranges",
    summary:
      "IPv4 is 32-bit addressing, four octets in dotted decimal. You need the classes, the private/reserved ranges, and the basic subnetting math.",
    estimatedMinutes: 28,
    keyTerms: [
      { term: "IPv4 address", definition: "32 bits, written as four 0–255 decimals separated by dots." },
      { term: "Subnet mask", definition: "Splits the address into network bits (1s) and host bits (0s)." },
      { term: "CIDR", definition: "Classless Inter-Domain Routing — '/n' notation for prefix length." },
      { term: "Default gateway", definition: "The router IP a host uses to reach destinations outside its subnet." },
      { term: "Socket", definition: "An IP address + port number combination (e.g., 10.0.0.5:443)." },
      { term: "Broadcast address", definition: "Last address in a subnet — sent to every host on that subnet." },
      { term: "APIPA", definition: "169.254.0.0/16 — auto-assigned when DHCP fails. Means 'I can't talk to a DHCP server.'" },
    ],
    blocks: [
      { type: "h2", text: "Anatomy of an IPv4 address" },
      {
        type: "p",
        text:
          "An IPv4 address is 32 bits = 4 octets of 8 bits = four numbers from 0 to 255 in dotted decimal: 192.168.1.10. The subnet mask separates the address into a network portion and a host portion.",
      },
      {
        type: "ul",
        items: [
          "Network bits = number of leading 1s in the mask.",
          "Host bits = number of trailing 0s.",
          "First address in subnet = network address (host bits all 0).",
          "Last address in subnet = broadcast (host bits all 1).",
          "Usable hosts = 2^h − 2 (subtract network and broadcast).",
        ],
      },

      { type: "h3", text: "Address classes (classful)" },
      {
        type: "table",
        headers: ["Class", "First octet", "Default mask", "Use"],
        rows: [
          ["A", "1–126", "/8 (255.0.0.0)", "Very large networks. ~16M hosts/network."],
          ["B", "128–191", "/16 (255.255.0.0)", "Medium-large networks. ~65K hosts."],
          ["C", "192–223", "/24 (255.255.255.0)", "Small networks. 254 hosts."],
          ["D", "224–239", "—", "Multicast (no host portion)."],
          ["E", "240–255", "—", "Experimental / reserved."],
        ],
      },
      {
        type: "callout",
        variant: "warn",
        title: "127 is missing from the class A range",
        text:
          "127 is reserved for loopback (127.0.0.0/8). Class A is 1–126, NOT 1–127.",
      },

      { type: "h3", text: "Classless (CIDR)" },
      {
        type: "p",
        text:
          "Today no one uses class boundaries. Networks are described in CIDR: 192.168.1.0/24, 10.0.0.0/8, 172.16.5.0/22. The /n is the number of network bits.",
      },
      {
        type: "table",
        headers: ["CIDR", "Mask", "# of hosts", "# of /24s"],
        rows: [
          ["/16", "255.255.0.0", "65,534", "256"],
          ["/24", "255.255.255.0", "254", "1"],
          ["/25", "255.255.255.128", "126", "—"],
          ["/26", "255.255.255.192", "62", "—"],
          ["/27", "255.255.255.224", "30", "—"],
          ["/28", "255.255.255.240", "14", "—"],
          ["/29", "255.255.255.248", "6", "—"],
          ["/30", "255.255.255.252", "2", "Point-to-point links"],
        ],
      },

      { type: "h3", text: "Private addresses (RFC 1918) — memorize" },
      {
        type: "table",
        headers: ["Range", "Mask", "Notes"],
        rows: [
          ["10.0.0.0 – 10.255.255.255", "/8", "One huge Class A — most enterprises pick subsets."],
          ["172.16.0.0 – 172.31.255.255", "/12", "Common trap: 172.32.x.x is PUBLIC."],
          ["192.168.0.0 – 192.168.255.255", "/16", "Home routers default here."],
        ],
      },

      { type: "h3", text: "Other reserved IPv4" },
      {
        type: "ul",
        items: [
          "127.0.0.0/8 — loopback. ping 127.0.0.1 tests your TCP/IP stack.",
          "169.254.0.0/16 — APIPA / link-local. Auto-assigned when DHCP fails. Means: cannot reach DHCP server.",
          "0.0.0.0 — 'this network / unspecified'. Default route is 0.0.0.0/0.",
          "255.255.255.255 — limited broadcast (this segment only).",
        ],
      },

      { type: "h3", text: "Subnetting in 60 seconds" },
      {
        type: "p",
        text:
          "Borrow bits from the host portion to create more subnets, each smaller. Add bits to the mask = more subnets, fewer hosts each.",
      },
      {
        type: "ol",
        items: [
          "Decide how many hosts each subnet needs.",
          "Find the smallest 2^h − 2 ≥ that number. h = host bits required.",
          "Mask = 32 − h bits of 1s.",
          "The 'magic number' = 256 − octet value of the new mask. Subnets start at multiples of that number.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Magic number trick",
        text:
          "If your mask is 255.255.255.224 (/27), the last octet is 224 → magic = 32. Subnets jump by 32: .0, .32, .64, .96, .128, .160, .192, .224.",
      },

      { type: "h3", text: "Default gateway and sockets" },
      {
        type: "ul",
        items: [
          "Default gateway = the router IP for everything not on the local subnet. Configured per host.",
          "Socket = IP + port. e.g., 10.0.0.5:443 = HTTPS service on host 10.0.0.5.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Class A 1–126, B 128–191, C 192–223. 127 is loopback.",
          "Private: 10/8, 172.16/12 (NOT 172.32+), 192.168/16.",
          "APIPA 169.254/16 = DHCP failed.",
          "Hosts in a subnet = 2^h − 2. /27 = 30 hosts. /30 = 2 hosts.",
          "Magic number = 256 − last-octet-of-mask. Subnets jump by it.",
        ],
      },
    ],
  },

  {
    id: "4.4-ipv6",
    domainId: "protocols",
    subobjectiveId: "4.4",
    number: "4.4",
    title: "IPv6: 128-bit addressing, abbreviation, address types",
    summary:
      "IPv6 ditches NAT, uses 128-bit hex addresses, and adds new address types (link-local, multicast, anycast). Know the abbreviation rules and the type prefixes.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "IPv6 address", definition: "128 bits, written as 8 groups of 4 hex digits separated by colons." },
      { term: "Link-local", definition: "fe80::/10 — auto-configured, valid only on the local link, not routable." },
      { term: "Global unicast", definition: "Public Internet-routable IPv6 (currently 2000::/3)." },
      { term: "Multicast", definition: "ff00::/8. IPv6 has no broadcast — multicast does the job." },
      { term: "Loopback", definition: "::1 in IPv6 (vs 127.0.0.1 in IPv4)." },
      { term: "Dual stack", definition: "Run IPv4 and IPv6 at the same time on the same interface." },
      { term: "Tunneling (6to4, Teredo, ISATAP)", definition: "Encapsulate IPv6 inside IPv4 to traverse legacy networks." },
      { term: "EUI-64", definition: "Auto-derived host portion of an IPv6 address from a MAC address." },
    ],
    blocks: [
      { type: "h2", text: "Why IPv6?" },
      {
        type: "p",
        text:
          "IPv4 has only ~4.3 billion addresses; we ran out. IPv6 has 2^128 ≈ 3.4 × 10^38 — every grain of sand can have its own subnet. IPv6 also bakes in IPsec support, no longer needs NAT, and has stateless address auto-configuration (SLAAC).",
      },

      { type: "h3", text: "Format and abbreviation rules" },
      {
        type: "p",
        text:
          "An IPv6 address is 128 bits = 8 groups of 4 hex digits separated by colons. Example: 2001:0db8:0000:0000:0000:ff00:0042:8329.",
      },
      {
        type: "p",
        text:
          "Two compression rules:",
      },
      {
        type: "ol",
        items: [
          "Drop leading zeros within each group: 2001:db8:0:0:0:ff00:42:8329.",
          "Replace ONE longest run of consecutive all-zero groups with '::'. Result: 2001:db8::ff00:42:8329.",
        ],
      },
      {
        type: "callout",
        variant: "warn",
        title: "Only one '::' per address",
        text:
          "If you used '::' twice the parser couldn't know how many zeros each represents. Pick the longer run.",
      },

      { type: "h3", text: "Address types" },
      {
        type: "table",
        headers: ["Type", "Prefix", "Purpose"],
        rows: [
          ["Loopback", "::1/128", "Local host (like 127.0.0.1)."],
          ["Unspecified", "::/128", "All zeros — used while requesting an address."],
          ["Link-local", "fe80::/10", "Auto-configured, local link only, not routed."],
          ["Unique local", "fc00::/7", "Private IPv6 (rough equivalent of RFC 1918)."],
          ["Global unicast", "2000::/3", "Public Internet-routable."],
          ["Multicast", "ff00::/8", "Replaces broadcast — group communication."],
          ["Anycast", "(uses unicast prefix)", "Same address advertised from many places, routes to nearest."],
        ],
      },
      {
        type: "ul",
        items: [
          "ff02::1 — all nodes on the link.",
          "ff02::2 — all routers on the link.",
        ],
      },

      { type: "h3", text: "Subnet mask in IPv6" },
      {
        type: "p",
        text:
          "IPv6 always uses CIDR notation (/n). Most LAN subnets are /64 (because SLAAC and EUI-64 use the lower 64 bits for the host).",
      },

      { type: "h3", text: "Transition mechanisms" },
      {
        type: "ul",
        items: [
          "Dual stack — every host runs both IPv4 and IPv6. Preferred.",
          "6to4 — encapsulates IPv6 inside IPv4 packets so you can route IPv6 over an IPv4-only segment. Uses IPv4 multicast 192.88.99.1.",
          "Teredo — tunnels IPv6 through NAT (UDP-based). Microsoft origin.",
          "ISATAP — IPv6 over an IPv4 LAN, treats IPv4 as a virtual NBMA link.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "IPv6 = 128 bits, 8 hex groups. One '::' per address, longest zero-run.",
          "fe80::/10 = link-local (like APIPA). ::1 = loopback. ff00::/8 = multicast.",
          "ff02::1 = all nodes. ff02::2 = all routers.",
          "IPv6 has no broadcast — multicast replaces it.",
          "Dual stack > tunneling for transition.",
        ],
      },
    ],
  },

  {
    id: "4.5-ports",
    domainId: "protocols",
    subobjectiveId: "4.5",
    number: "4.5",
    title: "Well-known ports — memorize the table",
    summary:
      "The exam will test you on default port numbers. There is no shortcut — you must memorize them. This is the single highest-leverage 30 minutes of study.",
    estimatedMinutes: 18,
    keyTerms: [
      { term: "Well-known ports", definition: "0–1023, assigned by IANA to common services." },
      { term: "Registered ports", definition: "1024–49151, assigned to specific applications." },
      { term: "Dynamic / ephemeral ports", definition: "49152–65535, used as source ports for outbound connections." },
    ],
    blocks: [
      { type: "h2", text: "The required port table" },
      {
        type: "table",
        headers: ["Port", "Protocol", "Transport", "Notes"],
        rows: [
          ["20 / 21", "FTP", "TCP", "20 = data, 21 = control."],
          ["22", "SSH / SFTP / SCP", "TCP", "Encrypted shell and file transfer."],
          ["23", "Telnet", "TCP", "Plaintext shell — insecure."],
          ["25", "SMTP", "TCP", "Sending email."],
          ["53", "DNS", "UDP (queries) / TCP (zone transfer)", "Name resolution."],
          ["67 / 68", "DHCP", "UDP", "67 = server, 68 = client."],
          ["69", "TFTP", "UDP", "Trivial FTP — config file transfer."],
          ["80", "HTTP", "TCP", "Plain web."],
          ["110", "POP3", "TCP", "Old mail retrieval."],
          ["123", "NTP", "UDP", "Time sync."],
          ["143", "IMAP", "TCP", "Modern mail retrieval (server-stored)."],
          ["161 / 162", "SNMP", "UDP", "161 polling, 162 traps."],
          ["389", "LDAP", "TCP", "Directory services."],
          ["443", "HTTPS", "TCP", "TLS web."],
          ["445", "SMB", "TCP", "Windows file sharing."],
          ["636", "LDAPS", "TCP", "TLS-encrypted LDAP."],
          ["3389", "RDP", "TCP", "Remote Desktop."],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "How to memorize",
        text:
          "Drill with flashcards (Anki/Quizlet) for 10 minutes daily for three days. Cover the table, write from memory, score yourself. Don't move on until you score 100% twice in a row.",
      },

      { type: "h3", text: "Port-number ranges" },
      {
        type: "ul",
        items: [
          "0–1023 — well-known (system, IANA-assigned).",
          "1024–49151 — registered (vendor-assigned).",
          "49152–65535 — dynamic / ephemeral / private (random source ports).",
        ],
      },

      { type: "h3", text: "What a port number means" },
      {
        type: "p",
        text:
          "Ports identify a service on a host. When you visit https://google.com, your browser opens a TCP connection from your random ephemeral port to google's port 443. Google's reply comes back to your ephemeral port.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53.",
          "DHCP 67/68, TFTP 69, HTTP 80, POP3 110, NTP 123, IMAP 143.",
          "SNMP 161/162, LDAP 389, HTTPS 443, SMB 445, LDAPS 636, RDP 3389.",
          "Well-known < 1024. Ephemeral 49152+.",
        ],
      },
    ],
  },

  {
    id: "4.6-name-resolution",
    domainId: "protocols",
    subobjectiveId: "4.6",
    number: "4.6",
    title: "Name resolution: DNS records, HOSTS file, lookup process",
    summary:
      "DNS turns names into IPs. Know the record types, the resolution flow, and the legacy static methods (HOSTS, LMHOSTS).",
    estimatedMinutes: 20,
    keyTerms: [
      { term: "DNS", definition: "Domain Name System — distributed hierarchical name resolution." },
      { term: "HOSTS file", definition: "Static name→IP mapping checked before DNS. Path differs by OS." },
      { term: "LMHOSTS", definition: "Static NetBIOS name→IP mapping (Windows legacy)." },
      { term: "Recursive query", definition: "Client asks a resolver to chase the answer all the way." },
      { term: "Iterative query", definition: "Each server returns 'I don't know, ask this other server.'" },
      { term: "Forward lookup", definition: "Name → IP." },
      { term: "Reverse lookup", definition: "IP → name (uses PTR records)." },
    ],
    blocks: [
      { type: "h2", text: "How a name is resolved" },
      {
        type: "ol",
        items: [
          "Check the local DNS cache (per-OS, per-browser).",
          "Check the HOSTS file (and LMHOSTS for NetBIOS).",
          "Send a query to the configured DNS resolver (recursive).",
          "The recursive resolver iteratively queries the root → TLD → authoritative servers.",
          "The answer (with a TTL) is returned to the client and cached.",
        ],
      },
      {
        type: "p",
        text:
          "HOSTS file paths: Windows — C:\\Windows\\System32\\drivers\\etc\\hosts. Linux/macOS — /etc/hosts.",
      },

      { type: "h3", text: "DNS record types you must know" },
      {
        type: "table",
        headers: ["Record", "Maps", "Use"],
        rows: [
          ["A", "Name → IPv4", "Most common."],
          ["AAAA", "Name → IPv6", "Quad-A."],
          ["CNAME", "Name → Name (alias)", "www → root, store → shopify."],
          ["MX", "Domain → mail server", "Has a priority value (lower wins)."],
          ["PTR", "IP → Name", "Reverse lookups."],
          ["NS", "Zone → authoritative name servers", "Delegation."],
          ["SOA", "Start of Authority", "One per zone — version + timing info."],
          ["SRV", "Service location (host + port)", "VoIP, AD, XMPP."],
          ["TXT", "Free text", "SPF, DKIM, DMARC, domain verification."],
        ],
      },

      { type: "h3", text: "Recursive vs iterative" },
      {
        type: "ul",
        items: [
          "Recursive — client says 'go find this for me' to the resolver, which does all the work.",
          "Iterative — between resolver and authoritative servers. Each server returns the next server to ask, not the final answer.",
        ],
      },

      { type: "h3", text: "Forward vs reverse" },
      {
        type: "p",
        text:
          "Forward = name → IP, uses A or AAAA records. Reverse = IP → name, uses PTR records in the in-addr.arpa (IPv4) or ip6.arpa (IPv6) zones. Reverse lookups are used by mail servers to validate senders and by tools like nslookup with -type=ptr.",
      },

      { type: "h3", text: "WINS — legacy NetBIOS name resolution" },
      {
        type: "p",
        text:
          "WINS (Windows Internet Name Service) was Microsoft's flat-namespace name service for NetBIOS. Largely replaced by DNS. May still appear in older networks.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Lookup order: cache → HOSTS → DNS resolver → root/TLD/authoritative.",
          "A = IPv4, AAAA = IPv6, CNAME = alias, MX = mail (priority).",
          "PTR = reverse lookup. SOA = zone authority. SRV = service location.",
          "Recursive: I do the work. Iterative: I tell you who to ask next.",
        ],
      },
    ],
  },

  {
    id: "4.7-services",
    domainId: "protocols",
    subobjectiveId: "4.7",
    number: "4.7",
    title: "Network services: DHCP, NAT, PAT, firewalls, IPsec",
    summary:
      "DHCP hands out addresses. NAT translates them. Firewalls filter them. IPsec encrypts them. Know each one's purpose and the DHCP DORA process by heart.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "DHCP", definition: "Dynamic Host Configuration Protocol — assigns IP, mask, gateway, DNS automatically." },
      { term: "DORA", definition: "Discover, Offer, Request, Acknowledge — the 4 DHCP messages." },
      { term: "NAT", definition: "Network Address Translation." },
      { term: "PAT", definition: "Port Address Translation — many private IPs share one public via unique source ports." },
      { term: "Firewall", definition: "Filters traffic by rules. Stateful keeps a connection table; stateless does not." },
      { term: "IPsec", definition: "IP Security — encrypts/authenticates IP packets. AH (integrity) + ESP (encryption)." },
    ],
    blocks: [
      { type: "h2", text: "DHCP" },
      {
        type: "p",
        text:
          "DHCP gives every host a working network configuration without manual setup: an IP address, subnet mask, default gateway, DNS server, and time lease. Ports: 67 = server, 68 = client. Both UDP.",
      },
      { type: "h3", text: "DORA — the 4-step process" },
      {
        type: "ol",
        items: [
          "Discover — client broadcasts: 'Any DHCP server out there?' (Source 0.0.0.0:68 → Dest 255.255.255.255:67).",
          "Offer — server responds with a proposed IP and lease terms.",
          "Request — client broadcasts which offer it accepts (multiple servers might have replied).",
          "Acknowledge — chosen server confirms; client commits the address.",
        ],
      },
      {
        type: "ul",
        items: [
          "Scope — the range of IPs a DHCP server can hand out.",
          "Reservation — a fixed IP for a specific MAC.",
          "Exclusion — addresses inside a scope that DHCP must NOT hand out.",
          "Lease — duration the IP is valid for. Clients renew at 50% lease.",
          "DHCP relay (IP helper) — forwards DHCP broadcasts across routers when client and server are on different subnets.",
        ],
      },
      {
        type: "callout",
        variant: "warn",
        title: "If you see 169.254.x.x...",
        text:
          "...DHCP failed. APIPA kicked in. The host can talk to other APIPA hosts on the local segment but cannot reach a router or DNS.",
      },

      { type: "h3", text: "NAT and PAT" },
      {
        type: "p",
        text:
          "NAT rewrites IP addresses at the boundary between two networks (typically private/public). PAT (a.k.a. NAT overload) is the variant that lets many private hosts share ONE public IP by using unique source ports to track conversations.",
      },
      {
        type: "table",
        headers: ["Type", "Mapping", "Use"],
        rows: [
          ["Static NAT", "1 private ↔ 1 public, permanent", "Inbound services (e.g., a web server in DMZ)."],
          ["Dynamic NAT", "Pool of public IPs assigned on demand", "Bulk Internet access from a private LAN."],
          ["PAT (NAT overload)", "Many private ↔ 1 public, distinguished by port", "Home routers, most enterprises."],
          ["Port forwarding (DNAT)", "Public IP:port → private IP:port", "Expose a single internal service."],
        ],
      },

      { type: "h3", text: "Firewalls" },
      {
        type: "ul",
        items: [
          "Packet-filtering — looks at L3/L4 headers (IP, port, protocol). Stateless — every packet judged in isolation.",
          "Stateful — tracks connections; allows return traffic for connections it allowed outbound. Today's default.",
          "Application gateway / proxy — inspects L7 (HTTP, FTP) and can enforce content rules.",
          "NGFW — Next-Gen Firewall combines stateful + IPS + application awareness + TLS inspection.",
        ],
      },

      { type: "h3", text: "IPsec — encrypting IP" },
      {
        type: "ul",
        items: [
          "AH (Authentication Header) — integrity and authenticity, no encryption.",
          "ESP (Encapsulating Security Payload) — encryption + integrity. Used in nearly all VPNs.",
          "Transport mode — encrypts only the payload, leaves IP headers visible. Host-to-host.",
          "Tunnel mode — encrypts the entire original packet, adds new IP header. Site-to-site VPNs.",
          "IKE — Internet Key Exchange (UDP 500, NAT-T uses UDP 4500). Sets up the SA (Security Association).",
        ],
      },

      { type: "h3", text: "RRAS / software routing" },
      {
        type: "p",
        text:
          "Routing and Remote Access Service (RRAS) is Windows Server's role for software-based routing, NAT, and VPN concentration. Useful in labs and small offices; production usually prefers dedicated hardware.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "DHCP DORA: Discover (broadcast) → Offer → Request → Acknowledge. Ports 67 (server) / 68 (client).",
          "PAT lets many private hosts share one public IP. Port forwarding is destination NAT.",
          "Stateful firewalls track connections; stateless do not.",
          "IPsec: AH = integrity, ESP = encryption + integrity. Transport vs Tunnel.",
        ],
      },
    ],
  },
];
