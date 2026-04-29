/**
 * Certiport IT Specialist (ITS) Networking — official exam objectives.
 * Source: B.E. Publishing alignment doc to Certiport's Networking exam.
 * Five domains, sub-objective ids matching Certiport notation.
 */

export type Domain = {
  id: string;
  number: number;
  title: string;
  weight: number;
  blurb: string;
  subobjectives: SubObjective[];
};

export type SubObjective = {
  id: string;
  title: string;
  topics: string[];
};

export const DOMAINS: Domain[] = [
  {
    id: "fundamentals",
    number: 1,
    title: "Networking Fundamentals",
    weight: 0.14,
    blurb: "Internet, intranet, cloud, virtualization, and remote access basics.",
    subobjectives: [
      {
        id: "1.1",
        title: "Define network concepts",
        topics: [
          "Internet, intranet, extranet",
          "Client-server vs peer-to-peer (P2P)",
          "Transmission types: unicast, multicast, broadcast",
          "Network devices including IoT (smart cameras, thermostats, sensors)",
        ],
      },
      {
        id: "1.2",
        title: "Define cloud and virtualization concepts",
        topics: [
          "Hypervisors: type 1 (bare-metal) vs type 2 (hosted)",
          "Virtual machines (VMs)",
          "Virtual switches",
          "Public, private, hybrid cloud; SaaS, PaaS, IaaS",
        ],
      },
      {
        id: "1.3",
        title: "Describe remote access methods",
        topics: [
          "Virtual Private Network (VPN): site-to-site, client-to-site",
          "Remote Desktop (RDP) — port 3389",
          "SSH — port 22",
          "Authentication for remote access",
        ],
      },
    ],
  },
  {
    id: "infrastructures",
    number: 2,
    title: "Network Infrastructures",
    weight: 0.15,
    blurb: "LANs, WANs, wireless, and topologies.",
    subobjectives: [
      {
        id: "2.1",
        title: "Define the characteristics of local area networks (LANs)",
        topics: [
          "Perimeter networks, security zones, DMZ",
          "VLANs and segmentation",
          "Wired LAN vs wireless LAN (WLAN)",
        ],
      },
      {
        id: "2.2",
        title: "Define the characteristics of wide area networks (WANs)",
        topics: [
          "DSL (ADSL, SDSL)",
          "Site-to-site links",
          "Cable modem, satellite",
          "Cellular: 3G, 4G LTE, 5G",
        ],
      },
      {
        id: "2.3",
        title: "Identify wireless networking methods and characteristics",
        topics: [
          "802.11 a/b/g/n/ac/ax (Wi-Fi 6)",
          "Bluetooth (PAN)",
          "Wireless security: WEP, WPA, WPA2, WPA3, 802.1X",
          "Point-to-point (P2P) wireless",
          "Ad hoc networks",
          "Wireless bridging",
          "Wireless interference (2.4 GHz vs 5 GHz, channels)",
        ],
      },
      {
        id: "2.4",
        title: "Compare and contrast network topologies and access methods",
        topics: [
          "Star, mesh, ring, bus topologies",
          "Logical vs physical topology",
          "CSMA/CD (Ethernet) and CSMA/CA (Wi-Fi)",
        ],
      },
    ],
  },
  {
    id: "hardware",
    number: 3,
    title: "Network Hardware",
    weight: 0.22,
    blurb: "Switches, routers, and physical media.",
    subobjectives: [
      {
        id: "3.1",
        title: "Describe characteristics of switches",
        topics: [
          "Ethernet ports: access vs trunk",
          "Number of devices supported",
          "Managed vs unmanaged switches",
          "VLAN capabilities",
          "Layer 2 vs Layer 3 switches",
          "Single point of failure",
          "MAC address tables, switching",
          "Hubs vs switches: collision/broadcast domains, half- vs full-duplex",
          "Spanning Tree Protocol (STP) to prevent loops",
        ],
      },
      {
        id: "3.2",
        title: "Describe characteristics of routers",
        topics: [
          "Network bottlenecks at the router",
          "Directly connected, static, and dynamic routes",
          "Routing protocols (RIP, OSPF, EIGRP, BGP — names and types)",
          "Default routes (gateway of last resort)",
          "Routing table and best-route selection",
          "Port forwarding",
          "Quality of Service (QoS)",
          "Network segmentation",
          "Convergence",
        ],
      },
      {
        id: "3.3",
        title: "Describe characteristics of physical media",
        topics: [
          "Copper twisted pair: UTP vs STP",
          "Categories: CAT5, CAT5e, CAT6, CAT6a, CAT7 — speeds and distances",
          "Fiber optic: single-mode vs multi-mode",
          "Crossover vs straight-through cables",
          "EMI, cross-talk, and interception",
          "Maximum segment length (100 m for copper Ethernet)",
        ],
      },
    ],
  },
  {
    id: "protocols",
    number: 4,
    title: "Protocols and Services",
    weight: 0.26,
    blurb: "OSI/TCP models, IPv4, IPv6, ports, name resolution, DHCP/NAT/firewalls.",
    subobjectives: [
      {
        id: "4.1",
        title: "Describe the OSI model",
        topics: [
          "7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application",
          "Devices/PDUs at each layer (bits, frames, packets, segments)",
          "MAC address (Layer 2, 48-bit)",
        ],
      },
      {
        id: "4.2",
        title: "Describe the TCP/IP model",
        topics: [
          "4 layers: Network Access, Internet, Transport, Application",
          "TCP vs UDP",
          "Mapping TCP/IP layers to OSI layers",
        ],
      },
      {
        id: "4.3",
        title: "Describe IPv4 concepts",
        topics: [
          "Classful (A/B/C/D/E) vs classless (CIDR) addressing",
          "Subnetting purpose, subnet mask, default gateway",
          "Sockets (IP + port)",
          "Broadcast address",
          "Private addresses (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16",
          "Loopback 127.0.0.1",
          "APIPA 169.254.0.0/16",
        ],
      },
      {
        id: "4.4",
        title: "Describe IPv6 concepts",
        topics: [
          "128-bit addressing, hexadecimal notation, abbreviation rules (::)",
          "Subnet mask (prefix length) and default gateway",
          "Address types: link-local (fe80::/10), unique local, global unicast",
          "Multicast groups: all routers (ff02::2), all nodes (ff02::1)",
          "Loopback ::1",
          "Transition: dual stack, tunneling, tunnel brokers",
        ],
      },
      {
        id: "4.5",
        title: "Identify well-known ports",
        topics: [
          "HTTP 80, HTTPS 443",
          "FTP 20/21, SFTP 22",
          "SMTP 25, IMAP 143, POP3 110",
          "DNS 53, DHCP 67/68",
          "RDP 3389, SSH 22, Telnet 23",
        ],
      },
      {
        id: "4.6",
        title: "Describe name resolution concepts",
        topics: [
          "Static: HOSTS file, LMHOSTS",
          "Dynamic: DNS, WINS",
          "DNS records: A, AAAA, MX, PTR, SRV, CNAME, SOA, NS",
          "Forward vs reverse lookups",
          "Steps: cache → hosts file → recursive DNS query → root → TLD → authoritative",
        ],
      },
      {
        id: "4.7",
        title: "Identify the roles of networking services",
        topics: [
          "DHCP: DORA process (Discover, Offer, Request, Acknowledge)",
          "NAT: dynamic vs static, public vs private, PAT (port address translation)",
          "Firewalls: stateful vs stateless, packet-filter, application",
        ],
      },
    ],
  },
  {
    id: "troubleshooting",
    number: 5,
    title: "Troubleshooting",
    weight: 0.23,
    blurb: "Process, hardware tools, Windows and Linux command-line utilities.",
    subobjectives: [
      {
        id: "5.1",
        title: "Describe the troubleshooting process in a small/medium business network",
        topics: [
          "Identify the problem, establish a theory of probable cause",
          "Test the theory, establish a plan of action",
          "Implement the solution or escalate, verify functionality, document findings",
          "Etiquette / professional conduct",
        ],
      },
      {
        id: "5.2",
        title: "Use the appropriate hardware troubleshooting tools",
        topics: [
          "Multimeter, cable tester",
          "Toner / tone generator and probe",
          "Time-domain reflectometer (TDR)",
          "Optical TDR (OTDR) for fiber",
        ],
      },
      {
        id: "5.3",
        title: "Use Windows software tools to troubleshoot",
        topics: [
          "ping, ipconfig (/all, /release, /renew, /flushdns)",
          "tracert, pathping",
          "nslookup",
          "hostname",
          "netstat, arp",
          "Local loopback IP (127.0.0.1)",
        ],
      },
      {
        id: "5.4",
        title: "Use Linux software tools to troubleshoot",
        topics: [
          "ping, ip addr (replaces ifconfig)",
          "traceroute, tracepath",
          "dig, host (DNS lookups)",
          "netstat, arp",
        ],
      },
    ],
  },
];

export const EXAM_META = {
  name: "Information Technology Specialist (ITS) Networking",
  code: "INF-101 / ITS-101",
  vendor: "Certiport / Pearson VUE",
  questions: 40, // live exam delivers 35–45; 40 is the median
  durationMinutes: 50,
  passingScore: 0.7, // Certiport: 700/1000 scaled ≈ 70% raw
  targetScore: 0.8, // Carmelica's tighter target
  formats: [
    "Multiple choice (single answer)",
    "Multiple response (select all that apply)",
    "True / False",
    "Matching / drag-drop",
    "Ordering (build list)",
  ],
};

export function getDomain(id: string) {
  return DOMAINS.find((d) => d.id === id);
}

export function getDomainByNumber(num: number) {
  return DOMAINS.find((d) => d.number === num);
}

export function totalWeight() {
  return DOMAINS.reduce((sum, d) => sum + d.weight, 0);
}
