import type { Lesson } from "./types";

export const M5: Lesson[] = [
  {
    id: "5.1-process",
    domainId: "troubleshooting",
    subobjectiveId: "5.1",
    number: "5.1",
    title: "The structured troubleshooting process",
    summary:
      "Real exam questions are scenario-style: 'a user reports X — what do you do FIRST?'. The answer is almost always a step from the structured methodology. Memorize the 6 steps in order.",
    estimatedMinutes: 12,
    keyTerms: [
      { term: "Methodology", definition: "Industry-standard 6 steps for diagnosing a network problem." },
      { term: "Theory of probable cause", definition: "Your educated guess BEFORE testing — based on the symptom." },
      { term: "Verification", definition: "Confirming the fix actually solved the problem and didn't break anything else." },
    ],
    blocks: [
      { type: "h2", text: "The 6-step process — memorize order" },
      {
        type: "ol",
        items: [
          "Identify the problem — interview the user, gather facts, reproduce the issue, ask: 'When did it start? What changed?'",
          "Establish a theory of probable cause — start with the simplest plausible explanation (the cable, the cap-lock).",
          "Test the theory — if confirmed, go to step 4. If not, form a new theory or escalate.",
          "Establish a plan of action — write down what you will do, in what order, with rollback steps.",
          "Implement the solution — or escalate if it's beyond your scope.",
          "Verify full system functionality — and if applicable, implement preventive measures.",
          "Document findings, actions, and outcomes — for the next person who hits this issue.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Common exam wording",
        text:
          "'A user can't reach the Internet. What is the FIRST step?' — answer: identify the problem (gather information). Don't jump to running ipconfig.",
      },

      { type: "h3", text: "Approaches inside the methodology" },
      {
        type: "ul",
        items: [
          "Top-down — start at L7 (the app) and work down. Use when the user describes an app symptom.",
          "Bottom-up — start at L1 (cable, link light) and work up. Use when the symptom is 'no network at all'.",
          "Divide-and-conquer — pick a middle layer (often L3) and test in both directions. Useful when you have a hunch.",
          "Substitution — swap a suspect component (cable, switch port, NIC) and see if the problem follows it.",
        ],
      },

      { type: "h3", text: "Professional conduct" },
      {
        type: "ul",
        items: [
          "Use plain language with non-technical users.",
          "Don't blame anyone (including yourself).",
          "Maintain confidentiality of any data you see.",
          "Set expectations — give a realistic timeline and update if it slips.",
          "Escalate when you've exhausted your skill or authority.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Order: Identify → Theory → Test theory → Plan → Implement → Verify → Document.",
          "Top-down vs bottom-up vs divide-and-conquer — pick based on the symptom.",
          "FIRST step in any troubleshooting question = identify the problem.",
        ],
      },
    ],
  },

  {
    id: "5.2-hardware-tools",
    domainId: "troubleshooting",
    subobjectiveId: "5.2",
    number: "5.2",
    title: "Hardware troubleshooting tools",
    summary:
      "When the issue is physical, you reach for these tools. Know which tool does what — the exam asks 'a technician wants to verify if a cable is faulty: which tool?'",
    estimatedMinutes: 12,
    keyTerms: [
      { term: "Multimeter", definition: "Measures voltage, resistance, continuity. Used on power and basic continuity checks." },
      { term: "Cable tester", definition: "Verifies a UTP cable is wired correctly end-to-end (each pin matches)." },
      { term: "Toner / tone generator + probe", definition: "Identifies which port at the patch panel matches a cable run. 'Fox and hound.'" },
      { term: "TDR", definition: "Time-Domain Reflectometer — sends a pulse, measures echo to find a copper cable break and its distance." },
      { term: "OTDR", definition: "Optical TDR — same idea, for fiber." },
      { term: "Loopback plug", definition: "Folds the transmit pair onto the receive pair — tests if a NIC works." },
      { term: "Crimper", definition: "Attaches RJ45 connectors to UTP cables." },
      { term: "Punch-down tool", definition: "Pushes wires into a 110/66-block keystone jack and trims excess." },
    ],
    blocks: [
      { type: "h2", text: "Tool reference" },
      {
        type: "table",
        headers: ["Tool", "What it does", "When to use"],
        rows: [
          ["Multimeter", "Measures volts/ohms/continuity", "Verifying power supply or basic cable continuity"],
          ["Cable tester", "Tests pinout and continuity end-to-end", "After crimping a new patch cable"],
          ["Toner & probe", "Find which cable run goes where", "Tracing a cable in a messy patch panel"],
          ["TDR", "Locate copper cable break and distance", "Finding a fault behind a wall"],
          ["OTDR", "Locate fiber break and distance", "Finding a fault in a fiber run"],
          ["Loopback plug", "Test NIC transmit/receive in isolation", "Suspecting a bad NIC"],
          ["Crimper", "Attach RJ45 connectors", "Making patch cables"],
          ["Punch-down tool", "Terminate keystone jacks / 110-block", "Wall plates and patch panels"],
          ["Wire stripper", "Remove cable jacket without nicking conductors", "Before crimp/punch-down"],
          ["Continuity tester", "Beep when two ends are connected", "Quick check after termination"],
        ],
      },

      { type: "h3", text: "Common hardware-tool questions" },
      {
        type: "ul",
        items: [
          "TDR vs OTDR — copper vs fiber. Same principle, different medium.",
          "Toner is for finding cables, NOT for testing wiring quality.",
          "A cable tester identifies miswired pins (e.g., pair split) that a continuity tester misses.",
          "A loopback plug isolates the NIC — if the NIC fails diagnostics with a loopback, the NIC is bad.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "TDR = copper. OTDR = fiber. Both find break distance.",
          "Toner = locate, cable tester = validate.",
          "Loopback plug isolates NIC.",
        ],
      },
    ],
  },

  {
    id: "5.3-windows-cli",
    domainId: "troubleshooting",
    subobjectiveId: "5.3",
    number: "5.3",
    title: "Windows command-line troubleshooting",
    summary:
      "ping, ipconfig, tracert, pathping, nslookup, netstat, arp, route. Know each command's purpose and the most useful flags.",
    estimatedMinutes: 22,
    keyTerms: [
      { term: "ping", definition: "ICMP echo. 'Is the host alive and how fast?'" },
      { term: "ipconfig", definition: "Shows IP, mask, gateway, DNS. /all shows full config; /release, /renew, /flushdns operate on DHCP/DNS cache." },
      { term: "tracert", definition: "Traces the L3 path. Windows uses ICMP Echo." },
      { term: "pathping", definition: "Combines tracert + sustained ping; reports loss per hop. Best for intermittent issues." },
      { term: "nslookup", definition: "Queries DNS." },
      { term: "netstat", definition: "Active TCP/UDP connections, listening ports, routing table (-r)." },
      { term: "arp", definition: "View/manipulate the ARP cache." },
    ],
    blocks: [
      { type: "h2", text: "The Windows toolbox" },
      {
        type: "table",
        headers: ["Command", "Most-useful flags", "Use"],
        rows: [
          ["ping <host>", "-t (continuous), -n <count>, -l <size>", "Test reachability and basic RTT."],
          ["ipconfig", "/all, /release, /renew, /flushdns, /displaydns, /registerdns", "Show or refresh IP config."],
          ["tracert <host>", "-d (no name lookup), -h <max-hops>", "List routers along the path."],
          ["pathping <host>", "-q <queries>", "Per-hop packet loss over time."],
          ["nslookup <name>", "set type=mx / ptr / aaaa", "DNS query, both interactive and one-shot."],
          ["netstat", "-an, -r, -b (admin)", "Connections, route table, owning process."],
          ["arp", "-a, -d (delete)", "View/clear ARP cache."],
          ["route", "print, add, delete", "Inspect/edit the local routing table."],
          ["hostname", "(no flags)", "Print the computer's name."],
          ["nbtstat", "-n (local names), -c (cache)", "NetBIOS-over-TCP/IP diagnostics."],
          ["netsh", "wlan show profiles, interface ip set address", "Powerful network shell."],
          ["telnet <host> <port>", "(no flags)", "Test if a TCP port is open. Disabled by default — install/enable feature."],
        ],
      },

      { type: "h3", text: "The classic diagnostic flow" },
      {
        type: "ol",
        items: [
          "ping 127.0.0.1 — does my TCP/IP stack work?",
          "ping <my IP> — does my NIC respond?",
          "ping <default gateway> — can I reach the router?",
          "ping <a public IP, e.g., 8.8.8.8> — do I have Internet routing?",
          "ping <a hostname, e.g., google.com> — does DNS work?",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Reading ping results",
        text:
          "If you can ping the IP but not the name: DNS is broken. If you can't ping the gateway: local Layer 1/2 issue or wrong gateway. If you can't ping 127.0.0.1: the IP stack itself is broken.",
      },

      { type: "h3", text: "ipconfig flags worth knowing cold" },
      {
        type: "ul",
        items: [
          "/all — show full config (MAC, DHCP server, lease, DNS).",
          "/release [adapter] — give back the DHCP lease.",
          "/renew [adapter] — request a new DHCP lease.",
          "/flushdns — clear the local DNS cache (great after DNS changes).",
          "/displaydns — show what's in the local DNS cache.",
          "/registerdns — refresh dynamic DNS registration.",
        ],
      },

      { type: "h3", text: "tracert vs pathping" },
      {
        type: "p",
        text:
          "tracert lists the routers in the path once. pathping does the same, then sends 100 echos to EACH hop and reports per-hop packet loss — invaluable for finding intermittent congestion. Pathping = tracert + ping.",
      },

      { type: "h3", text: "netstat highlights" },
      {
        type: "ul",
        items: [
          "netstat -an — every active connection and listening port (numeric).",
          "netstat -r — print the local routing table (same as 'route print').",
          "netstat -b — show which executable owns each connection (admin).",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Loopback ping = 127.0.0.1 (tests stack).",
          "ipconfig /all, /release, /renew, /flushdns are exam staples.",
          "pathping = tracert + sustained ping (per-hop loss).",
          "Can ping IP but not name = DNS issue.",
          "telnet <host> <port> is the quick port-open test (also: Test-NetConnection in PowerShell).",
        ],
      },
    ],
  },

  {
    id: "5.4-linux-cli",
    domainId: "troubleshooting",
    subobjectiveId: "5.4",
    number: "5.4",
    title: "Linux command-line troubleshooting",
    summary:
      "Linux equivalents to the Windows toolbox. ip addr replaces ifconfig. dig and host replace nslookup. ss is the modern netstat.",
    estimatedMinutes: 16,
    keyTerms: [
      { term: "ip addr", definition: "Show interfaces and IP addresses. Replaces the older ifconfig." },
      { term: "ip route", definition: "Show or modify the routing table. Replaces 'route'." },
      { term: "traceroute", definition: "Linux trace; uses UDP by default (or ICMP with -I, or TCP with -T)." },
      { term: "tracepath", definition: "Like traceroute, doesn't require root." },
      { term: "dig", definition: "Detailed DNS query tool. Best for diagnostics." },
      { term: "host", definition: "Simple DNS lookup tool — quick name to IP and back." },
      { term: "ss", definition: "Socket statistics. Modern replacement for netstat. ss -tan for TCP." },
    ],
    blocks: [
      { type: "h2", text: "Linux toolbox" },
      {
        type: "table",
        headers: ["Command", "Use", "Windows equivalent"],
        rows: [
          ["ip addr show", "Show all interface IPs", "ipconfig"],
          ["ip route show", "Show routing table", "route print"],
          ["ip link show", "Show physical interfaces, link state", "ipconfig (status)"],
          ["ping <host>", "ICMP echo", "ping"],
          ["traceroute <host>", "L3 path, UDP by default", "tracert (ICMP)"],
          ["tracepath <host>", "Like traceroute, no root", "tracert"],
          ["dig <name>", "Detailed DNS query", "nslookup"],
          ["host <name>", "Simple DNS query", "nslookup"],
          ["ss -tan", "TCP socket list", "netstat -an"],
          ["netstat -an", "Legacy socket list (still widely used)", "netstat -an"],
          ["arp -a", "ARP cache (also 'ip neigh show')", "arp -a"],
          ["nmcli / nmtui", "NetworkManager CLI/TUI for managing connections", "netsh"],
        ],
      },

      { type: "h3", text: "Diagnostic flow on Linux (mirrors Windows)" },
      {
        type: "ol",
        items: [
          "ping 127.0.0.1 (or ::1).",
          "ip addr show — verify your interface has an address.",
          "ip route show — verify default route.",
          "ping <gateway>.",
          "ping 8.8.8.8 — Internet routing.",
          "dig google.com — DNS resolution.",
        ],
      },

      { type: "h3", text: "dig vs host vs nslookup" },
      {
        type: "ul",
        items: [
          "host — single line, friendly, returns name+IP+IPv6+MX.",
          "dig — verbose, shows TTL, flags, authority section. Use dig +short for one-line, dig +trace for full delegation chain.",
          "nslookup — works on Linux too, but dig is preferred for diagnostics.",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "ip addr replaces ifconfig. ip route replaces route.",
          "ss -tan replaces netstat -an for TCP sockets.",
          "dig is the deep DNS tool; host is the quick one.",
          "tracepath works without root; traceroute may need it.",
        ],
      },
    ],
  },
];
