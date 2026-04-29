import type { Lesson } from "./types";

export const M1: Lesson[] = [
  {
    id: "1.1-network-concepts",
    domainId: "fundamentals",
    subobjectiveId: "1.1",
    number: "1.1",
    title: "Network concepts: Internet, intranet, extranet, client-server, P2P, IoT",
    summary:
      "The vocabulary every networking exam uses. Learn the difference between public, private, and partner-shared networks, two communication models, three transmission types, and where IoT fits.",
    estimatedMinutes: 20,
    keyTerms: [
      { term: "Internet", definition: "The global, public network of networks." },
      { term: "Intranet", definition: "A private network restricted to one organization." },
      { term: "Extranet", definition: "A controlled extension of an intranet shared with trusted partners." },
      { term: "Client-server", definition: "Centralized model where clients request services from dedicated servers." },
      { term: "Peer-to-peer (P2P)", definition: "Decentralized model where each node acts as both client and server." },
      { term: "Unicast", definition: "One sender → one receiver." },
      { term: "Multicast", definition: "One sender → a group of subscribed receivers." },
      { term: "Broadcast", definition: "One sender → every host on the local segment." },
      { term: "IoT", definition: "Internet of Things — everyday devices networked for data exchange." },
    ],
    blocks: [
      { type: "h2", text: "What is a network?" },
      {
        type: "p",
        text:
          "A network is two or more devices connected so that they can exchange data. The size, ownership, and openness of that connection give the network a name: Internet, intranet, or extranet.",
      },
      { type: "h3", text: "Internet, intranet, extranet" },
      {
        type: "table",
        headers: ["Term", "Who can access it", "Example"],
        rows: [
          ["Internet", "Anyone, publicly", "google.com, wikipedia.org"],
          ["Intranet", "Employees of a single organization", "Internal company portal"],
          ["Extranet", "Employees + trusted partners (vendors, customers)", "Supplier ordering portal"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Memory hook",
        text:
          "Intra = inside one company. Extra = stretches outside to trusted partners. Internet = everyone.",
      },

      { type: "h3", text: "Client-server vs peer-to-peer" },
      {
        type: "p",
        text:
          "In a client-server network, a small number of powerful servers store data and run services (file, web, mail, database). Clients are workstations that request those services. Authentication, backups, and security are centralized — easy to manage at scale.",
      },
      {
        type: "p",
        text:
          "In a peer-to-peer (P2P) network, every computer is both client and server. There is no central authority. P2P is fine for small homes or small offices (under ~10 hosts), but it does not scale: each user manages their own permissions.",
      },
      {
        type: "table",
        headers: ["Property", "Client-server", "Peer-to-peer"],
        rows: [
          ["Central authority", "Yes (domain controller, server)", "No"],
          ["Cost", "Higher (dedicated servers)", "Lower"],
          ["Security", "Centralized, strong", "Per host, weak at scale"],
          ["Scales to", "Thousands of users", "Small workgroups"],
          ["Examples", "Active Directory, web hosting", "BitTorrent, home file sharing"],
        ],
      },

      { type: "h3", text: "Transmission types" },
      {
        type: "p",
        text:
          "Three ways a packet can travel from a sender to receivers, defined by how many destinations the frame is intended for.",
      },
      {
        type: "ul",
        items: [
          "Unicast — one to one. Browsing a web page is unicast: your laptop talks to one server.",
          "Multicast — one to many subscribers. IPTV streaming, routing-protocol updates (OSPF), and corporate video conferencing use multicast so the source sends a single stream that the network duplicates only where needed.",
          "Broadcast — one to all on the local network segment. ARP requests and DHCP discoveries are broadcast. Routers do NOT forward broadcasts — that is what defines a broadcast domain.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Anycast (bonus)",
        text:
          "Many DNS root servers and CDNs use anycast, where the same address is advertised from multiple locations and routed to the closest one. Not on the exam objectives but you may see it.",
      },

      { type: "h3", text: "IoT — Internet of Things" },
      {
        type: "p",
        text:
          "IoT extends networking to everyday devices: smart cameras, thermostats, light bulbs, fitness trackers, industrial sensors. Each device has an IP address, often connects over Wi-Fi or low-power radios (Zigbee, Z-Wave, Bluetooth, LoRa), and reports to a cloud service.",
      },
      {
        type: "callout",
        variant: "warn",
        title: "Security note",
        text:
          "IoT devices ship with default passwords, rarely get patched, and often live on the same Wi-Fi as your laptop — they are a major attack surface. Best practice: put IoT on its own VLAN/SSID.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Internet = public, intranet = inside one org, extranet = stretches to partners.",
          "Client-server centralizes; P2P does not.",
          "Unicast = 1:1, Multicast = 1:group, Broadcast = 1:all on segment (router-bounded).",
          "IoT lives at OSI Layers 1–7 just like any other host, but is uniquely insecure.",
        ],
      },
    ],
  },

  {
    id: "1.2-cloud-virtualization",
    domainId: "fundamentals",
    subobjectiveId: "1.2",
    number: "1.2",
    title: "Cloud and virtualization: hypervisors, VMs, virtual switches",
    summary:
      "Virtualization lets one physical server run many logical computers. The cloud takes that idea to a global scale. Know the two hypervisor types, the cloud service models, and what a virtual switch does.",
    estimatedMinutes: 18,
    keyTerms: [
      { term: "Virtualization", definition: "Running multiple operating systems on a single physical machine." },
      { term: "Hypervisor", definition: "Software that creates and manages virtual machines (also called VMM)." },
      { term: "Type 1 hypervisor", definition: "Bare-metal — runs directly on hardware. ESXi, Hyper-V (server), Xen, KVM." },
      { term: "Type 2 hypervisor", definition: "Hosted — runs as an app inside a host OS. VirtualBox, VMware Workstation." },
      { term: "Virtual switch", definition: "Software switch inside the hypervisor that connects VMs to each other and the physical NIC." },
      { term: "IaaS", definition: "Infrastructure as a Service — rent VMs/storage (Azure VM, EC2)." },
      { term: "PaaS", definition: "Platform as a Service — rent a runtime, deploy your code (App Service, Heroku)." },
      { term: "SaaS", definition: "Software as a Service — rent a finished application (Office 365, Gmail)." },
    ],
    blocks: [
      { type: "h2", text: "Why virtualize?" },
      {
        type: "p",
        text:
          "A modern server has dozens of CPU cores, hundreds of GB of RAM, and is idle most of the time. Virtualization slices that hardware into many isolated virtual machines (VMs), each running its own operating system. Result: better hardware use, faster provisioning, easy snapshots, and the ability to migrate workloads with no downtime.",
      },

      { type: "h3", text: "Hypervisors: type 1 vs type 2" },
      {
        type: "table",
        headers: ["Feature", "Type 1 (bare-metal)", "Type 2 (hosted)"],
        rows: [
          ["Runs on", "Hardware directly", "On top of an OS (Windows, macOS, Linux)"],
          ["Performance", "Near-native", "Slightly lower (host OS overhead)"],
          ["Use case", "Production servers, datacenters", "Developer laptops, lab work"],
          ["Examples", "VMware ESXi, Microsoft Hyper-V, Xen, KVM", "VMware Workstation, Oracle VirtualBox, Parallels"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Trick",
        text:
          "If the hypervisor needs you to install Windows first, it is type 2. If the hypervisor IS the OS that boots the server, it is type 1.",
      },

      { type: "h3", text: "What is a VM?" },
      {
        type: "p",
        text:
          "A virtual machine is a set of files (configuration + virtual disks) that the hypervisor presents to a guest OS as if it were physical hardware: virtual CPUs, virtual RAM, virtual NICs, virtual disks. To the guest OS, it looks like a normal computer.",
      },
      {
        type: "ul",
        items: [
          "Snapshots capture the entire state of a VM and let you roll back instantly.",
          "Live migration moves a running VM between hosts with no downtime.",
          "VMs are isolated — a crash in one VM does not affect others.",
        ],
      },

      { type: "h3", text: "Virtual switches (vSwitches)" },
      {
        type: "p",
        text:
          "A vSwitch is software inside the hypervisor that gives VMs network connectivity. Each VM has a virtual NIC plugged into a port on the vSwitch. The vSwitch then connects to the physical NIC(s) of the host. From the network's point of view, the vSwitch behaves like an unmanaged or managed L2 switch (depending on product).",
      },
      {
        type: "ul",
        items: [
          "Internal-only vSwitches isolate VMs from the physical network — good for lab segments.",
          "External vSwitches uplink to a physical NIC so VMs reach the LAN/Internet.",
          "Modern vSwitches support VLAN tagging, QoS, and port mirroring.",
        ],
      },

      { type: "h3", text: "Cloud service models" },
      {
        type: "p",
        text:
          "Cloud computing is virtualization sold as a service over the Internet. Three layers, going from most to least responsibility for the customer:",
      },
      {
        type: "table",
        headers: ["Model", "Customer manages", "Provider manages", "Examples"],
        rows: [
          ["IaaS", "OS, apps, data", "Hardware, virtualization, network", "AWS EC2, Azure VM, Google Compute"],
          ["PaaS", "Apps, data", "OS, runtime, hardware, network", "Azure App Service, Heroku, Vercel"],
          ["SaaS", "User accounts, data", "Everything else", "Microsoft 365, Gmail, Salesforce"],
        ],
      },

      { type: "h3", text: "Cloud deployment models" },
      {
        type: "ul",
        items: [
          "Public cloud — shared infrastructure, multi-tenant, lowest cost (AWS, Azure, GCP).",
          "Private cloud — single-tenant, on-prem or hosted, used for compliance/control.",
          "Hybrid cloud — public + private linked together (e.g., burst to public during peaks).",
          "Community cloud — shared between several related organizations (e.g., government agencies).",
        ],
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "Type 1 = bare-metal (ESXi, Hyper-V, Xen, KVM). Type 2 = hosted (VirtualBox, Workstation).",
          "vSwitch is software, lives in the hypervisor, connects VMs to each other + physical NIC.",
          "IaaS rents hardware-level. PaaS rents the platform. SaaS is finished software.",
          "Hybrid cloud = combo of public + private, joined by a VPN/dedicated link.",
        ],
      },
    ],
  },

  {
    id: "1.3-remote-access",
    domainId: "fundamentals",
    subobjectiveId: "1.3",
    number: "1.3",
    title: "Remote access: VPN and Remote Desktop",
    summary:
      "Two ways to work from outside your network. A VPN brings you into the network. RDP/SSH let you control a single computer over the network. Know the difference, the protocols, and the ports.",
    estimatedMinutes: 15,
    keyTerms: [
      { term: "VPN", definition: "Virtual Private Network — encrypted tunnel between you and a remote network." },
      { term: "Site-to-site VPN", definition: "Two firewalls/routers tunnel together; the link is permanent." },
      { term: "Client-to-site VPN", definition: "An individual computer dials into a corporate VPN gateway (a.k.a. remote-access VPN)." },
      { term: "RDP", definition: "Remote Desktop Protocol — Microsoft's screen-sharing protocol, TCP 3389." },
      { term: "SSH", definition: "Secure Shell — encrypted command-line and tunneling, TCP 22." },
      { term: "Telnet", definition: "Unencrypted command-line, TCP 23. Insecure — replaced by SSH." },
    ],
    blocks: [
      { type: "h2", text: "Why remote access matters" },
      {
        type: "p",
        text:
          "People are not always in the office. They need to read company files, manage servers, or sit at their desktop from home. Remote-access technology answers two questions: how do I reach the network? and how do I control a specific computer?",
      },

      { type: "h3", text: "VPN — Virtual Private Network" },
      {
        type: "p",
        text:
          "A VPN encrypts your traffic and tunnels it through the public Internet to a corporate gateway. Once connected, your computer behaves as if it were directly attached to the corporate LAN.",
      },
      {
        type: "table",
        headers: ["Type", "Endpoints", "Use case"],
        rows: [
          ["Client-to-site (remote-access)", "Software client → VPN gateway", "An employee working from home reaches the office."],
          ["Site-to-site", "Firewall/router ↔ firewall/router", "A branch office is permanently linked to HQ."],
        ],
      },
      {
        type: "p",
        text:
          "Common VPN protocols: IPsec (industry standard, tunnel + transport modes), SSL/TLS VPN (uses HTTPS, browser-friendly), L2TP over IPsec, and the newer WireGuard (simpler, faster).",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Split tunneling",
        text:
          "When split tunneling is on, only traffic to the corporate network goes through the VPN; everything else (Netflix, your own browsing) goes out your local Internet. When off (full tunnel), everything goes through the VPN gateway.",
      },

      { type: "h3", text: "Remote Desktop (RDP)" },
      {
        type: "p",
        text:
          "Remote Desktop Protocol lets you see and control another computer's screen as if you were sitting in front of it. RDP is built into Windows (Pro/Enterprise editions) and uses TCP port 3389. There are open-source clients (FreeRDP, Remmina) and Microsoft's own Remote Desktop client for macOS, iOS, Android.",
      },
      {
        type: "ul",
        items: [
          "Strong authentication: NLA (Network Level Authentication) requires credentials before opening the screen.",
          "Encrypted in transit by default.",
          "Supports clipboard sharing, drive redirection, multi-monitor.",
        ],
      },
      {
        type: "callout",
        variant: "warn",
        title: "Never expose 3389 to the Internet",
        text:
          "Port 3389 is constantly scanned and brute-forced. Always put RDP behind a VPN or use Windows' Remote Desktop Gateway with MFA.",
      },

      { type: "h3", text: "SSH and Telnet" },
      {
        type: "p",
        text:
          "Network admins frequently log into routers, switches, firewalls, and Linux servers to type commands. The two protocols you must know are Telnet (port 23, plaintext, deprecated) and SSH (port 22, encrypted, modern). Always pick SSH.",
      },

      {
        type: "key",
        title: "Lock these in",
        items: [
          "VPN = the whole network reaches you. RDP/SSH = a single host reaches you.",
          "RDP TCP 3389. SSH TCP 22. Telnet TCP 23 (insecure).",
          "Site-to-site VPN connects networks; client-to-site connects one user.",
          "Never expose RDP directly — wrap it in a VPN or RDP Gateway.",
        ],
      },
    ],
  },
];
