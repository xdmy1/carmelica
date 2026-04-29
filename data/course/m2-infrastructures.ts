import type { Lesson } from "./types";

export const M2: Lesson[] = [
  {
    id: "2.1-lans",
    domainId: "infrastructures",
    subobjectiveId: "2.1",
    number: "2.1",
    title: "LAN characteristics: DMZ, VLANs, wired vs wireless",
    summary:
      "A Local Area Network covers a small geographic area — a home, an office, a campus building. You'll need to know perimeter networks (DMZ), VLAN segmentation, and the trade-offs between wired and wireless LANs.",
    estimatedMinutes: 18,
    keyTerms: [
      { term: "LAN", definition: "Local Area Network — devices within a small area, usually one building." },
      { term: "DMZ (perimeter network)", definition: "A subnet that exposes services to the Internet while keeping the internal LAN protected." },
      { term: "VLAN", definition: "Virtual LAN — a logical Layer-2 segment created by a switch using 802.1Q tags." },
      { term: "WLAN", definition: "Wireless LAN — a LAN that uses Wi-Fi (802.11) instead of cables." },
      { term: "Trunk port", definition: "A switch port that carries traffic for multiple VLANs (uses 802.1Q tagging)." },
      { term: "Access port", definition: "A switch port that belongs to a single VLAN (no tagging on egress)." },
      { term: "Loopback", definition: "127.0.0.1 (IPv4) / ::1 (IPv6) — refers to the local host itself, used for testing." },
      { term: "APIPA", definition: "Automatic Private IP Addressing — 169.254.0.0/16, assigned when DHCP fails." },
    ],
    blocks: [
      { type: "h2", text: "What makes something a LAN?" },
      {
        type: "p",
        text:
          "A LAN is a network where all devices share the same broadcast domain at Layer 2 — that is, an ARP request from one host can reach every other host without crossing a router. Most LANs today are switched Ethernet plus Wi-Fi.",
      },
      {
        type: "ul",
        items: [
          "Geographic scope — a single building or campus.",
          "Owned and operated by a single organization.",
          "High bandwidth (usually 1–10 Gbps) and low latency (sub-millisecond).",
          "Uses private IP addresses internally; one or more public IPs at the edge.",
        ],
      },

      { type: "h3", text: "Wired LAN vs wireless LAN" },
      {
        type: "table",
        headers: ["Property", "Wired (Ethernet)", "Wireless (Wi-Fi)"],
        rows: [
          ["Medium", "Twisted pair copper, fiber", "Radio (2.4, 5, 6 GHz)"],
          ["Speed", "Up to 100 Gbps", "Up to ~9.6 Gbps (Wi-Fi 6E theoretical)"],
          ["Latency", "Very low, predictable", "Higher, variable"],
          ["Mobility", "None (cable required)", "Roam freely within coverage"],
          ["Security", "Physical access required to tap", "Anyone in range can attempt to join"],
          ["Reliability", "Excellent", "Susceptible to interference"],
        ],
      },

      { type: "h3", text: "DMZ — perimeter network" },
      {
        type: "p",
        text:
          "A DMZ (demilitarized zone, also called a perimeter network) is a subnet between your trusted internal LAN and the Internet. Internet-facing servers — web, mail, public DNS, jump-hosts — live in the DMZ. The firewall lets the Internet reach the DMZ on specific ports but does NOT let the DMZ initiate connections deep into the LAN. If an attacker compromises a DMZ server, they cannot pivot directly to internal databases.",
      },
      {
        type: "ul",
        items: [
          "Three-leg DMZ — single firewall with three interfaces: Internet, DMZ, LAN.",
          "Back-to-back DMZ — two firewalls (different vendors ideally), DMZ in the middle.",
          "Public-facing services in DMZ; sensitive data only on internal LAN.",
        ],
      },

      { type: "h3", text: "VLANs — Virtual LANs" },
      {
        type: "p",
        text:
          "A managed switch can split its physical ports into multiple logical broadcast domains called VLANs. Devices on VLAN 10 cannot reach devices on VLAN 20 unless a router (or Layer 3 switch) bridges them — even though both groups plug into the same chassis.",
      },
      {
        type: "ul",
        items: [
          "Why use them: separate departments, isolate IoT and guest devices, keep voice traffic on its own VLAN for QoS.",
          "Tagging standard: IEEE 802.1Q adds a 4-byte tag to Ethernet frames identifying the VLAN ID.",
          "Access port — belongs to one VLAN. End devices (PCs, printers) plug here. Frames are untagged on the wire.",
          "Trunk port — carries traffic for many VLANs between switches/routers. Frames are tagged with their VLAN ID.",
          "Native VLAN — the one VLAN on a trunk that is sent untagged. Default is VLAN 1; change it for security.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Why segment with VLANs?",
        text:
          "Smaller broadcast domains = less broadcast noise per host, better security, easier to apply different ACLs per group.",
      },

      { type: "h3", text: "Reserved IP ranges to remember" },
      {
        type: "table",
        headers: ["Range", "Name", "Purpose"],
        rows: [
          ["10.0.0.0/8", "Class A private (RFC 1918)", "Large private networks"],
          ["172.16.0.0/12", "Class B private (RFC 1918)", "Medium private networks (172.16.x – 172.31.x)"],
          ["192.168.0.0/16", "Class C private (RFC 1918)", "Home and small office routers"],
          ["169.254.0.0/16", "APIPA / link-local", "Auto-assigned when DHCP fails"],
          ["127.0.0.0/8", "Loopback", "127.0.0.1 = this host"],
          ["224.0.0.0/4", "Multicast", "Class D, group communication"],
        ],
      },
      {
        type: "callout",
        variant: "warn",
        title: "Common trap",
        text:
          "Only 172.16.0.0 to 172.31.255.255 is private. 172.32.x.x is public. The exam loves this distractor.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "DMZ = layer between Internet and LAN, hosts public-facing servers.",
          "VLAN tagging = 802.1Q. Access port = 1 VLAN, untagged. Trunk port = many VLANs, tagged.",
          "Three private ranges: 10/8, 172.16/12, 192.168/16. APIPA = 169.254/16 when DHCP fails.",
          "Loopback = 127.0.0.1 / ::1.",
        ],
      },
    ],
  },

  {
    id: "2.2-wans",
    domainId: "infrastructures",
    subobjectiveId: "2.2",
    number: "2.2",
    title: "WAN characteristics: DSL, cable, cellular, satellite, leased lines",
    summary:
      "Wide Area Networks span cities, countries, continents. Know the menu of WAN access technologies and their typical speed/availability trade-offs.",
    estimatedMinutes: 16,
    keyTerms: [
      { term: "WAN", definition: "Wide Area Network — links LANs across long distances, usually via a service provider." },
      { term: "Leased line", definition: "Dedicated point-to-point WAN circuit with guaranteed bandwidth (T1, T3, etc.)." },
      { term: "DSL", definition: "Digital Subscriber Line — broadband over phone lines (ADSL, VDSL)." },
      { term: "DOCSIS", definition: "Data Over Cable Service Interface Specification — broadband over cable TV plant." },
      { term: "Site-to-site VPN", definition: "Encrypted tunnel between two WAN routers/firewalls — turns the Internet into a 'WAN link'." },
    ],
    blocks: [
      { type: "h2", text: "WAN vs LAN" },
      {
        type: "p",
        text:
          "A WAN connects multiple LANs over a long distance — across cities, countries, or continents. WAN links are almost always leased from a service provider (ISP, telco), and are typically slower, higher-latency, and more expensive per Mbps than LAN connections.",
      },

      { type: "h3", text: "Common WAN access technologies" },
      {
        type: "table",
        headers: ["Technology", "Typical speed", "Notes"],
        rows: [
          ["Dial-up (PSTN)", "Up to 56 kbps", "Legacy modems on phone lines."],
          ["ISDN BRI", "128 kbps (2B + D)", "Legacy digital phone."],
          ["ISDN PRI", "1.544 Mbps (NA, 23B+D)", "Trunk to PBX systems."],
          ["T1 (NA)", "1.544 Mbps", "24 channels of 64 kbps. Leased line."],
          ["T3 (NA)", "44.736 Mbps", "Equivalent to 28 T1s."],
          ["E1 (Europe)", "2.048 Mbps", "European equivalent of T1."],
          ["E3 (Europe)", "34.368 Mbps", "European equivalent of T3."],
          ["DSL (ADSL)", "1–24 Mbps down / 0.5–3 Mbps up", "Asymmetric over copper phone lines."],
          ["DSL (VDSL)", "Up to 100 Mbps", "Higher-speed DSL, shorter range."],
          ["Cable (DOCSIS)", "100 Mbps – 10 Gbps", "Shared with neighbors on the same cable plant."],
          ["Fiber to the home", "100 Mbps – 10 Gbps", "Best per-dollar performance today."],
          ["Satellite", "10–500 Mbps", "High latency (~600 ms GEO, ~30 ms LEO/Starlink)."],
          ["3G cellular", "0.5–7 Mbps", "Legacy mobile broadband."],
          ["4G LTE", "10–100+ Mbps", "Modern mobile broadband."],
          ["5G", "100 Mbps – 10 Gbps", "Sub-6 GHz and mmWave."],
        ],
      },

      { type: "h3", text: "Site-to-site over the Internet (VPN)" },
      {
        type: "p",
        text:
          "Instead of paying for a private leased line, many businesses use a site-to-site VPN: each office has an Internet connection, and the firewalls build an IPsec tunnel between them. The encrypted tunnel turns the public Internet into a private WAN — cheaper, but with no guaranteed bandwidth.",
      },

      { type: "h3", text: "Choosing a WAN technology" },
      {
        type: "ul",
        items: [
          "Need predictable performance? — leased line (T1/T3, MPLS, dedicated fiber).",
          "Need cheap consumer-grade Internet? — DSL or cable.",
          "Need mobility or rural reach? — cellular or satellite.",
          "Need to link two offices cheaply? — Internet + site-to-site VPN.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "T1 = 1.544 Mbps. T3 = 44.736 Mbps. E1 ≈ 2 Mbps. E3 ≈ 34 Mbps.",
          "ADSL = asymmetric (faster down). VDSL is faster but shorter range.",
          "Satellite is high-bandwidth but the latency hurts real-time apps.",
          "Cellular generations: 3G < 4G/LTE < 5G in speed.",
          "Site-to-site VPN turns the Internet into a virtual WAN.",
        ],
      },
    ],
  },

  {
    id: "2.3-wireless",
    domainId: "infrastructures",
    subobjectiveId: "2.3",
    number: "2.3",
    title: "Wireless networking: 802.11, Bluetooth, security, interference",
    summary:
      "Memorize the 802.11 letter table cold (a/b/g/n/ac/ax) — the exam will ask. Know the security ladder WEP < WPA < WPA2 < WPA3, and understand why 2.4 GHz overlaps and 5 GHz doesn't.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "802.11", definition: "IEEE family of standards for Wi-Fi." },
      { term: "WEP", definition: "Wired Equivalent Privacy — broken, do not use." },
      { term: "WPA", definition: "Wi-Fi Protected Access — TKIP, transitional." },
      { term: "WPA2", definition: "AES/CCMP, current minimum acceptable for production." },
      { term: "WPA3", definition: "Newest, uses SAE (dragonfly handshake) and forward secrecy." },
      { term: "802.1X", definition: "Port-based authentication (EAP) with a RADIUS server. Enterprise Wi-Fi." },
      { term: "BSS", definition: "Basic Service Set — one AP and its associated clients." },
      { term: "ESS", definition: "Extended Service Set — multiple APs with the same SSID, allowing roaming." },
      { term: "Ad hoc / IBSS", definition: "Peer-to-peer wireless without an access point." },
    ],
    blocks: [
      { type: "h2", text: "The 802.11 standards table — memorize cold" },
      {
        type: "table",
        headers: ["Standard", "Year", "Band(s)", "Max throughput", "Notes"],
        rows: [
          ["802.11a", "1999", "5 GHz", "54 Mbps", "OFDM. Less interference."],
          ["802.11b", "1999", "2.4 GHz", "11 Mbps", "DSSS. Most interference."],
          ["802.11g", "2003", "2.4 GHz", "54 Mbps", "Backward compatible with b."],
          ["802.11n (Wi-Fi 4)", "2009", "2.4 + 5 GHz", "Up to 600 Mbps", "MIMO, channel bonding."],
          ["802.11ac (Wi-Fi 5)", "2013", "5 GHz only", "Up to 6.9 Gbps", "MU-MIMO, wider channels."],
          ["802.11ax (Wi-Fi 6)", "2019", "2.4 + 5 GHz (Wi-Fi 6E adds 6 GHz)", "Up to 9.6 Gbps", "OFDMA, BSS coloring."],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Don't confuse n and ac",
        text:
          "n is dual-band 2.4 + 5 GHz, max 600 Mbps. ac is 5 GHz only, gigabit+. The exam loves this comparison.",
      },

      { type: "h3", text: "Bands and channels" },
      {
        type: "ul",
        items: [
          "2.4 GHz — long range, low speed, three non-overlapping channels (1, 6, 11) in North America. Crowded — microwaves, Bluetooth, baby monitors all share this band.",
          "5 GHz — shorter range, higher speed, ~24 non-overlapping channels (varies by region). Much less interference.",
          "6 GHz (Wi-Fi 6E / Wi-Fi 7) — newest band, even cleaner, requires modern client devices.",
        ],
      },

      { type: "h3", text: "Wireless security" },
      {
        type: "p",
        text:
          "Wi-Fi without encryption is open — anyone in range can sniff traffic. The security ladder, weakest to strongest:",
      },
      {
        type: "ol",
        items: [
          "Open / no encryption — only acceptable for guest captive-portal networks.",
          "WEP — Wired Equivalent Privacy. Broken since 2001. Do NOT use.",
          "WPA (TKIP) — transitional, also vulnerable.",
          "WPA2 (AES/CCMP) — production standard since 2004.",
          "WPA3 (SAE / dragonfly handshake) — current best, mandatory for new APs.",
        ],
      },
      {
        type: "p",
        text:
          "On WPA2/WPA3, you can pick Personal (one shared password, PSK) or Enterprise (each user authenticates against a RADIUS server using 802.1X / EAP).",
      },

      { type: "h3", text: "Wireless modes" },
      {
        type: "ul",
        items: [
          "Infrastructure mode (BSS / ESS) — clients talk to access points. The standard office/home setup.",
          "Ad hoc / IBSS — clients talk peer-to-peer with no access point. Useful for emergency or temporary direct connections.",
          "Wireless bridge — two APs link two wired LANs over the air.",
          "Repeater / extender — re-broadcasts the AP's signal to extend range (halves throughput).",
          "Mesh — APs cooperate to provide coverage and dynamically route between each other.",
        ],
      },

      { type: "h3", text: "Bluetooth" },
      {
        type: "p",
        text:
          "Bluetooth is a wireless PAN (Personal Area Network) using 2.4 GHz. Short range (~10 m for Class 2 devices, ~100 m for Class 1), low power, used for headphones, keyboards, small data exchange. Bluetooth Low Energy (BLE) targets battery-powered IoT.",
      },

      { type: "h3", text: "Wireless interference sources" },
      {
        type: "ul",
        items: [
          "Microwave ovens (2.4 GHz)",
          "Cordless phones, baby monitors",
          "Bluetooth devices (also 2.4 GHz)",
          "Other Wi-Fi APs on overlapping channels",
          "Physical obstacles — concrete, metal, water (people)",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "a = 5 GHz, 54 Mbps. b = 2.4, 11 Mbps. g = 2.4, 54 Mbps. n = both, 600 Mbps. ac = 5 GHz, gigabit+. ax = both + 6 GHz, ~9.6 Gbps.",
          "WEP < WPA < WPA2 < WPA3 in security. Always pick the highest both ends support.",
          "802.1X / RADIUS / EAP = Enterprise mode (per-user auth). PSK = Personal mode (shared password).",
          "2.4 GHz non-overlapping channels: 1, 6, 11.",
        ],
      },
    ],
  },

  {
    id: "2.4-topologies",
    domainId: "infrastructures",
    subobjectiveId: "2.4",
    number: "2.4",
    title: "Network topologies and access methods",
    summary:
      "Topology is how the cabling and devices are arranged. Logical topology can differ from the physical one (modern switched Ethernet is physically a star, logically a bus).",
    estimatedMinutes: 12,
    keyTerms: [
      { term: "Star topology", definition: "All hosts connect to a central device (switch). Most common today." },
      { term: "Mesh topology", definition: "Hosts interconnect — full mesh = every-to-every, partial = some-to-some." },
      { term: "Ring topology", definition: "Each host connects to two neighbors, forming a circle. Token Ring, FDDI." },
      { term: "Bus topology", definition: "All hosts share one cable. Legacy 10BASE2/5 coax." },
      { term: "Hybrid topology", definition: "Combination — e.g., star-of-stars (tree) used in enterprise." },
      { term: "CSMA/CD", definition: "Carrier Sense Multiple Access with Collision Detection — Ethernet's old shared-media access method." },
      { term: "CSMA/CA", definition: "Carrier Sense Multiple Access with Collision Avoidance — used by Wi-Fi (cannot detect collisions over the air)." },
    ],
    blocks: [
      { type: "h2", text: "Topology zoo" },
      {
        type: "table",
        headers: ["Topology", "Reliability", "Cost", "Where you'll see it"],
        rows: [
          ["Star", "Good (one cable fails = one host down)", "Low–medium", "Almost every modern Ethernet/Wi-Fi LAN"],
          ["Mesh (full)", "Excellent (multiple redundant paths)", "Very high", "Wireless mesh, backbone WANs"],
          ["Ring", "Fair (one break = whole ring down without dual-ring)", "Medium", "FDDI, Token Ring (legacy), some MAN deployments"],
          ["Bus", "Poor (one cable fault = whole net down)", "Very low", "Legacy 10BASE2/5 coax (museum)"],
          ["Hybrid (tree / star-of-stars)", "Good with redundant uplinks", "Medium", "Enterprise campus networks"],
        ],
      },

      { type: "h3", text: "Logical vs physical topology" },
      {
        type: "p",
        text:
          "Physical topology = how cables and devices are physically laid out. Logical topology = how data flows. A switched Ethernet network is physically a star (everything plugs into a central switch), but the original 10BASE-T Ethernet was logically a bus (frames are 'broadcast' to all hosts on the segment). Modern switches make this less true — each switch port is its own collision domain — but you may still see the question.",
      },

      { type: "h3", text: "Access methods (how hosts share a medium)" },
      {
        type: "ul",
        items: [
          "CSMA/CD (Ethernet, copper) — 'listen before talking; if I hear a collision, back off and try again'. Modern full-duplex switched Ethernet has effectively eliminated collisions but the protocol still exists in the standard.",
          "CSMA/CA (Wi-Fi) — wireless can't detect collisions while transmitting, so it uses RTS/CTS handshakes and randomized back-off to AVOID collisions in the first place.",
          "Token passing (Token Ring, FDDI) — a special 'token' frame circulates; only the holder may transmit. Deterministic but slow to scale.",
          "Polling (legacy mainframes) — a master polls each host in turn.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Star = one central switch, the modern default.",
          "Full mesh = (n × (n-1)) / 2 links — expensive but most reliable.",
          "Ethernet = CSMA/CD. Wi-Fi = CSMA/CA.",
          "Modern switched Ethernet is physically star, logically bus (legacy).",
        ],
      },
    ],
  },
];
