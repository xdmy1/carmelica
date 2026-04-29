import type { Lesson } from "./types";

export const M3: Lesson[] = [
  {
    id: "3.1-switches",
    domainId: "hardware",
    subobjectiveId: "3.1",
    number: "3.1",
    title: "Switches: managed vs unmanaged, L2 vs L3, MAC tables, STP",
    summary:
      "Switches are the workhorses of the modern LAN. Know the difference from a hub, how the MAC table is built, why we need Spanning Tree, and where Layer 3 switches fit.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "Hub", definition: "Layer 1 device — repeats every signal to every port. Half-duplex, single collision domain." },
      { term: "Switch", definition: "Layer 2 device — forwards frames based on a learned MAC address table." },
      { term: "Layer 3 switch", definition: "Switch + router-on-a-stick on a single chassis; can route between VLANs." },
      { term: "Managed switch", definition: "Configurable: VLANs, STP, ACLs, SNMP. Has a CLI/web UI." },
      { term: "Unmanaged switch", definition: "Plug-and-play, no configuration. Common in homes / small offices." },
      { term: "MAC table (CAM)", definition: "Stores port↔MAC mappings learned from source addresses of incoming frames." },
      { term: "STP", definition: "Spanning Tree Protocol (802.1D) — prevents loops in switch topologies." },
      { term: "Collision domain", definition: "Set of devices that can collide. Each switch port = its own collision domain." },
      { term: "Broadcast domain", definition: "Set of hosts that receive each other's broadcasts. Bounded by routers / VLANs." },
      { term: "PoE", definition: "Power over Ethernet — delivers DC power over Cat 5e+ to APs, IP phones, cameras." },
    ],
    blocks: [
      { type: "h2", text: "Hub vs switch — the foundational comparison" },
      {
        type: "table",
        headers: ["Property", "Hub", "Switch"],
        rows: [
          ["OSI layer", "1 (physical)", "2 (data link)"],
          ["Decision logic", "None — repeats all signals to all ports", "Looks up destination MAC, forwards to that port only"],
          ["Collision domain", "One (all ports share)", "One PER port (each port is its own)"],
          ["Broadcast domain", "One", "One PER VLAN (single VLAN = one broadcast domain)"],
          ["Duplex", "Half (shared media)", "Full (dedicated per port)"],
          ["Used today?", "No — obsolete", "Yes — everywhere"],
        ],
      },

      { type: "h3", text: "How a switch builds its MAC table" },
      {
        type: "ol",
        items: [
          "A frame arrives on port X with source MAC A.",
          "The switch records A:port X in its MAC table (and resets the aging timer).",
          "It looks at the destination MAC. If the destination is in the table, forward only out the matching port. If unknown, flood the frame out every port except X.",
          "When the destination replies, the switch learns the destination MAC and table is complete for that pair.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Aging",
        text:
          "MAC entries expire after a default of ~5 minutes (300 s on Cisco) of no activity. Devices that move ports get re-learned automatically.",
      },

      { type: "h3", text: "Managed vs unmanaged switches" },
      {
        type: "ul",
        items: [
          "Unmanaged — boots, learns MACs, forwards. Zero config. Cheap. Used at home and SOHO.",
          "Managed — gives you VLANs, trunk ports, STP/RSTP/MST, ACLs, port mirroring, SNMP, syslog, link aggregation. Required for enterprise.",
        ],
      },

      { type: "h3", text: "Layer 2 vs Layer 3 switches" },
      {
        type: "p",
        text:
          "A pure Layer 2 switch only looks at MAC addresses. A Layer 3 switch can also route IP packets between VLANs/subnets at line rate. In small enterprise designs, a single L3 switch in the core often replaces a separate router for inter-VLAN routing.",
      },

      { type: "h3", text: "Spanning Tree Protocol (STP / 802.1D)" },
      {
        type: "p",
        text:
          "If you have redundant links between switches, broadcast traffic will loop forever — a broadcast storm. STP solves this by electing a root bridge and blocking redundant paths until they're needed. RSTP (802.1w) converges in ~6 seconds; classic STP took 30–50.",
      },
      {
        type: "ul",
        items: [
          "Root bridge — the switch with the lowest bridge ID (priority + MAC).",
          "Designated port — forwarding port on each segment.",
          "Blocked port — discards frames to break the loop. Becomes active only if the active path fails.",
          "Convergence — the time it takes to recompute the tree after a change.",
        ],
      },

      { type: "h3", text: "Access vs trunk ports (also see 2.1)" },
      {
        type: "ul",
        items: [
          "Access — single VLAN, untagged frames. End hosts plug here.",
          "Trunk — many VLANs, 802.1Q-tagged frames. Switch-to-switch and switch-to-router.",
        ],
      },

      { type: "h3", text: "PoE — Power over Ethernet" },
      {
        type: "table",
        headers: ["Standard", "Power per port", "Use case"],
        rows: [
          ["802.3af (PoE)", "15.4 W", "VoIP phones, basic APs"],
          ["802.3at (PoE+)", "30 W", "PTZ cameras, advanced APs"],
          ["802.3bt (PoE++)", "60–100 W", "Desktops, displays, lighting"],
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Switch is Layer 2, hub is Layer 1. Switch = one collision domain per port.",
          "MAC table is built from source addresses; unknown destinations are flooded.",
          "STP prevents loops. RSTP is the faster modern flavor.",
          "Layer 3 switches do inter-VLAN routing on the same box.",
          "Trunk ports carry multiple VLANs (802.1Q tags); access ports carry one.",
        ],
      },
    ],
  },

  {
    id: "3.2-routers",
    domainId: "hardware",
    subobjectiveId: "3.2",
    number: "3.2",
    title: "Routers: routing tables, static vs dynamic, default route, NAT, QoS",
    summary:
      "Routers connect networks together at Layer 3. Know how a routing table picks the best path, the difference between static and dynamic routing, the famous routing protocols, and NAT/PAT.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "Routing table", definition: "List of destination networks → next-hop / interface used to forward IP packets." },
      { term: "Static route", definition: "Manually configured route. Survives until you remove it." },
      { term: "Dynamic route", definition: "Learned from a routing protocol (RIP, OSPF, EIGRP, BGP)." },
      { term: "Default route", definition: "Catch-all for destinations not in the table — 0.0.0.0/0 (IPv4) or ::/0 (IPv6)." },
      { term: "Convergence", definition: "Time it takes for all routers to agree on the new topology after a change." },
      { term: "NAT", definition: "Network Address Translation — rewrite of source/destination IPs at the boundary." },
      { term: "PAT", definition: "Port Address Translation — many private IPs share one public IP using unique source ports." },
      { term: "QoS", definition: "Quality of Service — prioritize delay-sensitive traffic (VoIP, video) over bulk transfer." },
    ],
    blocks: [
      { type: "h2", text: "What a router does" },
      {
        type: "p",
        text:
          "A router separates broadcast domains and forwards IP packets between them. When a packet arrives, the router looks up the destination IP in its routing table and forwards out the matching interface, decrementing the TTL on the way.",
      },

      { type: "h3", text: "How best-route selection works" },
      {
        type: "ol",
        items: [
          "Match destination IP against every route. If multiple match, use the LONGEST PREFIX MATCH (most specific).",
          "If still tied, the route with the lower administrative distance (AD) wins (e.g., directly connected = 0 < static = 1 < OSPF = 110 < RIP = 120).",
          "If still tied, the route with the lower metric (cost) wins.",
        ],
      },

      { type: "h3", text: "Static vs dynamic routes" },
      {
        type: "table",
        headers: ["Property", "Static", "Dynamic"],
        rows: [
          ["Configured by", "Admin manually", "A routing protocol exchanges updates"],
          ["Reacts to failures?", "No (you must edit)", "Yes (recomputes)"],
          ["CPU/RAM cost", "Trivial", "Higher"],
          ["Used in", "Small/stub networks, default routes", "Anything beyond a handful of subnets"],
        ],
      },

      { type: "h3", text: "Routing protocols (names you must know)" },
      {
        type: "table",
        headers: ["Protocol", "Algorithm", "Metric", "Scope"],
        rows: [
          ["RIP / RIPv2", "Distance-vector", "Hop count (max 15)", "Small IGP, deprecated"],
          ["OSPF", "Link-state", "Cost (bandwidth-based)", "IGP, enterprise standard"],
          ["EIGRP", "Hybrid (Cisco-developed, now open)", "Composite (BW, delay, load, reliability)", "IGP, Cisco-heavy networks"],
          ["IS-IS", "Link-state", "Cost", "IGP in large ISPs"],
          ["BGP", "Path-vector", "Path attributes", "EGP — between autonomous systems on the Internet"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "IGP vs EGP",
        text:
          "IGP = Interior Gateway Protocol, runs INSIDE one organization. EGP = Exterior, between organizations. BGP is the only major EGP today and it runs the global Internet.",
      },

      { type: "h3", text: "Default route" },
      {
        type: "p",
        text:
          "When no specific route matches, the router uses the default route 0.0.0.0/0 (a.k.a. gateway of last resort). Home routers typically have a single default route pointing at the ISP.",
      },

      { type: "h3", text: "NAT and PAT" },
      {
        type: "p",
        text:
          "NAT (Network Address Translation) rewrites source/destination IPs at the network boundary. The most common variant on home routers is PAT (Port Address Translation, also called NAT overload), where many private IPs share ONE public IP by tracking unique source ports.",
      },
      {
        type: "ul",
        items: [
          "Static NAT — one private IP ↔ one public IP, permanent (used for inbound services).",
          "Dynamic NAT — pool of public IPs assigned on demand to private hosts.",
          "PAT (overload) — many private IPs ↔ one public IP via different ports. Standard on home routers.",
          "Port forwarding — destination NAT: external port X on the public IP is forwarded to a private IP:port.",
        ],
      },

      { type: "h3", text: "Quality of Service (QoS)" },
      {
        type: "p",
        text:
          "QoS lets a router/switch identify traffic classes (voice, video, web, bulk) and prioritize. Without QoS, when the link is saturated, VoIP calls degrade because TCP file transfers grab everything. Common QoS knobs: classification (DSCP marking), queuing (priority queue, weighted-fair), shaping (smoothing bursts), and policing (dropping traffic over a contract).",
      },

      { type: "h3", text: "Router-related vocabulary" },
      {
        type: "ul",
        items: [
          "Convergence — time for all routers to recompute paths after a change.",
          "Network bottleneck — the slowest link/device in the path. Routers are common bottlenecks.",
          "Network segmentation — splitting the network into subnets so broadcasts don't span the whole thing.",
          "Software routing — even a Windows server can route between NICs (RRAS), but dedicated hardware routers are faster and more reliable.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Best-route selection: longest prefix match → admin distance → metric.",
          "Default route = 0.0.0.0/0. AD: connected 0, static 1, EIGRP 90, OSPF 110, RIP 120.",
          "BGP is the only EGP that matters; the rest are IGPs.",
          "PAT (NAT overload) lets many privates share one public IP. Port forwarding is destination NAT.",
          "QoS = classify + queue + shape/police; matters when the link is congested.",
        ],
      },
    ],
  },

  {
    id: "3.3-physical-media",
    domainId: "hardware",
    subobjectiveId: "3.3",
    number: "3.3",
    title: "Physical media: twisted pair, fiber, connectors, EMI",
    summary:
      "Memorize the cable category table (CAT5e/6/6a/7/8) with both speed and distance — and remember fiber single-mode is for long distance, multi-mode for short.",
    estimatedMinutes: 20,
    keyTerms: [
      { term: "UTP", definition: "Unshielded twisted pair — the standard Ethernet cable." },
      { term: "STP", definition: "Shielded twisted pair — UTP with a metal foil/braid for EMI-prone environments." },
      { term: "Single-mode fiber", definition: "Tiny core (~9 μm), laser source, long distance (km). Yellow jacket." },
      { term: "Multi-mode fiber", definition: "Larger core (50 or 62.5 μm), LED/VCSEL source, short distance (~550 m). Orange/aqua jacket." },
      { term: "568A/568B", definition: "Two pin-out standards for RJ45 termination. Pick one and stick to it across the building." },
      { term: "Crossover cable", definition: "568A on one end, 568B on the other — historically used for host-to-host or switch-to-switch when no auto-MDIX." },
      { term: "Straight-through", definition: "Same standard on both ends — used host-to-switch." },
      { term: "EMI", definition: "Electromagnetic interference — from motors, fluorescent lights, microwaves." },
      { term: "Crosstalk (NEXT, FEXT)", definition: "Signal from one pair leaking into another. NEXT = near-end, FEXT = far-end." },
      { term: "Attenuation", definition: "Signal loss over distance." },
    ],
    blocks: [
      { type: "h2", text: "Twisted pair categories — memorize the table" },
      {
        type: "table",
        headers: ["Category", "Max speed", "Max distance @ that speed", "Notes"],
        rows: [
          ["CAT5", "100 Mbps (Fast Ethernet)", "100 m", "Obsolete for new installs."],
          ["CAT5e", "1 Gbps (Gigabit Ethernet)", "100 m", "Most existing office cabling."],
          ["CAT6", "10 Gbps", "55 m (only)", "1 Gbps to 100 m. 10 G distance-limited."],
          ["CAT6a", "10 Gbps", "100 m", "Common for 10G Ethernet runs."],
          ["CAT7", "10 Gbps (40 G short)", "100 m", "Always shielded (S/FTP). Niche."],
          ["CAT8", "25–40 Gbps", "30 m", "Datacenter top-of-rack only."],
        ],
      },
      {
        type: "callout",
        variant: "warn",
        title: "Common trap",
        text:
          "CAT6 supports 10 Gbps only to 55 meters. Beyond that you need CAT6a. The exam loves this distance asterisk.",
      },

      { type: "h3", text: "UTP vs STP" },
      {
        type: "ul",
        items: [
          "UTP — cheaper, easier to terminate, fine for offices.",
          "STP — has a metal shield, better for noisy environments (factories, near elevators) but stiffer and needs grounded jacks.",
          "F/UTP, S/FTP, F/FTP — different shielding configurations. The 'S' is around the bundle, the 'F' around individual pairs.",
        ],
      },

      { type: "h3", text: "568A vs 568B and cable types" },
      {
        type: "table",
        headers: ["Cable type", "Both ends", "Used for"],
        rows: [
          ["Straight-through", "568B / 568B (or 568A / 568A)", "Host ↔ Switch, Host ↔ Router"],
          ["Crossover", "568A / 568B", "Host ↔ Host, Switch ↔ Switch (legacy without auto-MDIX)"],
          ["Rollover (console)", "Pin 1 ↔ Pin 8 reversed", "Console connection to router/switch via DB9/USB serial"],
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Auto-MDIX",
        text:
          "Modern Gigabit Ethernet supports auto-MDIX, which detects pinout and auto-corrects. Crossover cables are essentially museum pieces, but the exam still asks.",
      },

      { type: "h3", text: "Fiber" },
      {
        type: "table",
        headers: ["Property", "Single-mode (SMF)", "Multi-mode (MMF)"],
        rows: [
          ["Core size", "~9 μm", "50 or 62.5 μm"],
          ["Light source", "Laser", "LED or VCSEL"],
          ["Distance", "Tens of km", "~550 m at 1 Gbps, ~300 m at 10 Gbps"],
          ["Typical jacket", "Yellow", "Orange (OM1/2), Aqua (OM3/4)"],
          ["Use case", "Carrier, long-haul, between buildings", "Datacenter / inside one building"],
        ],
      },
      {
        type: "p",
        text:
          "Common fiber connectors: LC (small form factor, paired duplex), SC (square push-pull), ST (round bayonet, legacy), FC (threaded, lab/test), MTRJ (older duplex).",
      },

      { type: "h3", text: "Coaxial" },
      {
        type: "ul",
        items: [
          "RG-6 — modern cable TV, satellite, DOCSIS Internet.",
          "RG-58 — legacy 10BASE2 thinnet.",
          "RG-59 — older CCTV.",
        ],
      },

      { type: "h3", text: "Susceptibility issues" },
      {
        type: "ul",
        items: [
          "EMI/RFI — copper cables pick up noise from motors, fluorescent lights. Fiber is immune.",
          "Crosstalk (NEXT, FEXT) — signal from one pair affects another. Twisting reduces this; CAT-rated cables are tested for it.",
          "Attenuation — signal weakens over distance. Why we have 100 m / 55 m / 550 m limits.",
          "Data emanation — copper cables can be tapped or remotely sniffed. Fiber is much harder to tap.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "When in doubt — pick fiber",
        text:
          "If a question asks 'which medium is immune to EMI?' or 'highest speed over the longest distance?' — the answer is almost always fiber.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "CAT5e = 1 Gbps to 100 m. CAT6 = 10 Gbps but only to 55 m. CAT6a = 10 Gbps to 100 m.",
          "Single-mode fiber = laser, long distance. Multi-mode = LED, short distance.",
          "Straight-through host↔switch. Crossover host↔host or sw↔sw (without auto-MDIX).",
          "Fiber is immune to EMI. Copper is not.",
        ],
      },
    ],
  },
];
