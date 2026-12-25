/**
 * All editable copy for the site lives here: hero views, capabilities,
 * methodology, case studies and OSI model.
 */

export const HERO = {
  views: [
    {
      label: "Enterprise Storage",
      clip: "storage",
      serviceId: "data-center",
      title: ["Data Center &", "System Integration"],
      description:
        "We build enterprise storage systems, connect networks and cloud platforms, and keep critical services running around the clock.",
    },
    {
      label: "Network Integration",
      clip: "network",
      serviceId: "core-networking",
      title: ["Fiber & Enterprise", "Networking"],
      description:
        "We connect branches, data centers and cloud platforms with fiber, redundant routing and secure remote access.",
    },
    {
      label: "Managed IT",
      clip: "operations",
      serviceId: "automation-aiops",
      title: ["Managed IT", "Operations"],
      description:
        "Our engineers monitor your systems 24/7, respond to incidents and test recovery plans with your team.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Capabilities                                                       */
/* ------------------------------------------------------------------ */

interface Capability {
  id: string;
  summary: string;
  tags: string;
  deliverables: string[];
  timeline: string;
}

export const CAPABILITIES: readonly Capability[] = [
  {
    id: "hybrid-cloud",
    summary:
      "Bare-metal virtualization, Kubernetes clusters, multi-region DR, and Terraform-driven provisioning.",
    tags: "AWS, Azure, VMware, K8s",
    deliverables: [
      "Landing zone and account topology design",
      "Bare-metal and VMware virtualization platform build",
      "Production Kubernetes clusters with policy and admission control",
      "Multi-region DR with documented RTO/RPO and failover drills",
      "Terraform modules and pipelines for repeatable provisioning",
    ],
    timeline: "12–20 weeks from architecture sign-off to production cutover.",
  },
  {
    id: "core-networking",
    summary:
      "Spine-leaf switching, SD-WAN, BGP redundancy, DWDM optical links, and high-density fiber cabling.",
    tags: "Cisco, Juniper, BGP, DWDM",
    deliverables: [
      "Spine-leaf fabric design with EVPN-VXLAN overlay",
      "SD-WAN rollout with application-aware path selection",
      "Multi-homed BGP edge with automated route policy",
      "DWDM optical transport and structured fiber cabling",
      "Network source-of-truth and configuration automation",
    ],
    timeline: "8–16 weeks per site; multi-site programs run in staged waves.",
  },
  {
    id: "zero-trust",
    summary:
      "Next-gen firewalls, micro-segmentation, SIEM/SOAR integration, IAM, and continuous compliance.",
    tags: "Fortinet, Palo Alto, IAM, SIEM",
    deliverables: [
      "Zero Trust reference architecture and phased roadmap",
      "Next-gen firewall and micro-segmentation deployment",
      "SIEM and SOAR integration with tuned detection content",
      "Privileged access and identity governance rollout",
      "Continuous compliance mapping to ISO 27001, SOC 2 and PCI-DSS",
    ],
    timeline: "10–24 weeks depending on segmentation scope and IAM maturity.",
  },
  {
    id: "automation-aiops",
    summary:
      "Observability stacks (Prometheus/Loki), automated remediation, GitOps pipelines, and 24/7 NOC support.",
    tags: "Prometheus, Loki, GitOps, NOC",
    deliverables: [
      "Observability platform: metrics, logs, traces and SLO dashboards",
      "Event correlation and automated remediation playbooks",
      "GitOps delivery pipelines with policy-as-code gates",
      "Runbook library and on-call escalation design",
      "24/7 NOC with named service delivery manager",
    ],
    timeline: "6–10 weeks to stand up; NOC transition runs in parallel.",
  },
  {
    id: "data-center",
    summary:
      "Plan rack layouts, power, cooling and fiber routes together, then test the facility before workloads move in.",
    tags: "Colocation, Edge sites, Fiber",
    deliverables: [
      "Site survey and capacity forecast",
      "Rack elevations, power paths and cooling layout",
      "Structured cabling plan and fiber test results",
      "Commissioning tests and handover documentation",
    ],
    timeline:
      "We confirm the schedule after the site survey and equipment lead-time review.",
  },
  {
    id: "backup-recovery",
    summary:
      "Protect critical data with isolated backups and test how quickly your team can restore each application.",
    tags: "Immutable backups, Failover, DR drills",
    deliverables: [
      "Workload inventory and recovery priorities",
      "Backup retention and isolation policy",
      "Restore and failover runbooks",
      "Recovery exercise with measured results",
    ],
    timeline:
      "The recovery plan follows a workload assessment. We schedule the first restore test around your maintenance window.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Methodology                                                        */
/* ------------------------------------------------------------------ */

interface Stage {
  index: string;
  name: string;
  summary: string;
  deliverables: string[];
  duration: string;
  exit: string;
}

export const STAGES: readonly Stage[] = [
  {
    index: "01",
    name: "ASSESS",
    summary:
      "We inspect the site, trace application dependencies and measure current capacity.",
    deliverables: [
      "Estate inventory and application dependency map",
      "Performance and capacity baseline",
      "Ranked risk matrix with remediation cost",
      "Current-state architecture record",
    ],
    duration: "2–4 weeks",
    exit: "Findings accepted by the technical owner and the risk register is signed off.",
  },
  {
    index: "02",
    name: "ARCHITECT",
    summary:
      "We agree on capacity, redundancy and security boundaries before equipment is ordered.",
    deliverables: [
      "High-level and low-level design documents",
      "Bill of materials with vendor-neutral options",
      "Capacity model for a 36-month horizon",
      "Security boundary and failure-mode model",
    ],
    duration: "3–6 weeks",
    exit: "Design authority approves the architecture and the cutover plan.",
  },
  {
    index: "03",
    name: "INTEGRATE",
    summary:
      "We install the equipment and migrate services in stages, with a rollback plan for each stage.",
    deliverables: [
      "Commissioned racks, cabling and power with test records",
      "Infrastructure-as-code repositories and pipelines",
      "Migration waves with rollback checkpoints",
      "Failover and chaos-test evidence pack",
    ],
    duration: "8–16 weeks",
    exit: "Production traffic runs on the new platform and every failover test passes.",
  },
  {
    index: "04",
    name: "OPERATE",
    summary:
      "We train the operations team and monitor availability against the agreed service levels.",
    deliverables: [
      "Runbooks, escalation paths and on-call rota",
      "Live telemetry and SLO dashboards",
      "Quarterly capacity and risk review",
      "Monthly SLA and service governance report",
    ],
    duration: "Ongoing, 12-month minimum term",
    exit: "Two consecutive SLA periods met and the operating model is accepted.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Deployments                                                        */
/* ------------------------------------------------------------------ */

interface Deployment {
  id: string;
  sector: string;
  title: string;
  image: string;
  test: string;
  outcome: string;
  challenge: string;
  architecture: string[];
  stack: string[];
  compliance: string[];
}

export const DEPLOYMENTS: readonly Deployment[] = [
  {
    id: "PRJ-2026-04",
    sector: "Banking",
    title: "Moving a bank ledger off a single site",
    image: "industry-373912",
    outcome: "Two live data centers",
    challenge:
      "A regional bank has four hours to restore its ledger after an outage. It needs to keep payments available while replacing the original servers.",
    test: "Isolate one site during a rehearsal. Reconcile posted transactions and confirm that each test payment appears exactly once.",
    architecture: [
      "Active-active deployment across two metro data centers and one cloud region",
      "Synchronous replication on a dedicated dark-fiber ring",
      "Wave-based cutover of 140 services with automated rollback",
      "Quarterly game-day failover exercises",
    ],
    stack: ["VMware", "Red Hat OpenShift", "Terraform", "Palo Alto"],
    compliance: ["PCI-DSS 4.0", "ISO/IEC 27001"],
  },
  {
    id: "PRJ-2026-09",
    sector: "Manufacturing",
    title: "Keeping 11 factories online during a carrier outage",
    image: "factory",
    outcome: "Two carriers per plant",
    challenge:
      "Separate networks across eleven plants make it difficult to locate a failed link. A single outage can stop a production line.",
    test: "Disconnect the primary link in a maintenance window. Confirm that orders still reach the line and that the operations team can identify the affected plant.",
    architecture: [
      "Separate production equipment from office devices at each plant",
      "Use SD-WAN to switch between two carriers when a link fails",
      "Compare every switch configuration with an approved site template",
      "Send alerts with the plant, switch and port to the operations team",
    ],
    stack: ["Cisco", "Juniper", "Prometheus", "Ansible"],
    compliance: ["ISO 20000-1", "IEC 62443 aligned"],
  },
  {
    id: "PRJ-2025-17",
    sector: "Healthcare",
    title: "Separating imaging equipment from guest Wi-Fi",
    image: "industry-668300",
    outcome: "Four network zones",
    challenge:
      "A hospital group needs clinicians to retrieve scans while keeping guest devices and office workstations away from imaging equipment.",
    test: "Use a test scan to confirm authorized clinical access. Check that a guest device cannot reach the archive and that the attempt is logged.",
    architecture: [
      "Isolate clinical systems, imaging devices, guest Wi-Fi and office computers",
      "Privileged access vault with session recording for administrators",
      "Collect security events centrally and alert the hospital team to unexpected access",
      "Medical-device profiling with quarantine on policy violation",
    ],
    stack: ["Fortinet", "Palo Alto", "Splunk", "Entra ID"],
    compliance: ["ISO/IEC 27001", "SOC 2 Type II", "HIPAA aligned"],
  },
  {
    id: "PRJ-2025-22",
    sector: "Telecom",
    title: "Connecting three edge data centers",
    image: "telecom-fiber",
    outcome: "40 Gbps per wavelength",
    challenge:
      "A mobile operator needs three sites ready before launch. Each facility has a short installation window and a separate power and cooling budget.",
    test: "Test both fiber paths under load. Simulate a power feed loss and confirm that the racks stay within the agreed temperature range.",
    architecture: [
      "Tier III-rated design with N+1 power and concurrent maintainability",
      "DWDM backbone between sites with 40Gbps per wavelength",
      "Hot-aisle containment and structured fiber for 12kW racks",
      "Preassemble and test racks before the nine-day installation window",
    ],
    stack: ["Juniper", "Dell Technologies", "DWDM", "Grafana"],
    compliance: ["TIA-942 Rated-3", "ISO 20000-1"],
  },
  {
    id: "PRJ-2025-31",
    sector: "Retail & Logistics",
    title: "Keeping stock counts in sync across 40 warehouses",
    image: "warehouse",
    outcome: "40 connected sites",
    challenge:
      "Warehouse scanners rely on local servers. When a link drops, duplicate updates and stale counts can delay dispatch.",
    test: "Replay a set of orders after reconnecting a warehouse. Compare central and local counts and verify that each parcel was deducted once.",
    architecture: [
      "Central Kubernetes platform with lightweight edge clusters per warehouse",
      "GitOps delivery with progressive rollout and automatic rollback",
      "Event-streaming backbone keeping inventory consistent across sites",
      "Observability stack with per-warehouse SLO dashboards",
    ],
    stack: ["AWS", "Kubernetes", "Argo CD", "Loki"],
    compliance: ["SOC 2 Type II", "ISO/IEC 27001"],
  },
  {
    id: "energy",
    sector: "Public Sector & Energy",
    image: "industry-356036",
    title: "Monitoring remote solar sites during a network outage",
    outcome: "Local data capture",
    challenge:
      "A public utility needs reliable generation records from remote solar farms where mobile coverage drops during storms.",
    architecture: [
      "Collect meter readings at a local gateway with timestamped storage",
      "Separate monitoring traffic from the operations network",
      "Forward queued readings when the carrier connection returns",
    ],
    test: "Take the test gateway offline for one reporting period. Restore the link and compare the meter log with the central dashboard for missing or duplicate readings.",
    stack: ["Industrial gateways", "MQTT", "Grafana"],
    compliance: ["Site data retention policy"],
  },
] as const;

/* ------------------------------------------------------------------ */
/* OSI reference model. The checks illustrate one branch-to-application scenario. */
export const OSI = [
  {
    name: "Physical",
    example: "Fiber, Copper",
    role: "Electrical or optical signals carry bits between the branch router and the switch.",
    check:
      "Check the patch lead, port status and optical receive level at both ends.",
    evidence:
      "Both ports show a stable physical link and the optical levels are within the transceiver specification.",
  },
  {
    name: "Data Link",
    example: "Ethernet, VLAN",
    role: "Ethernet frames move between devices on the local network.",
    check:
      "Compare the workstation’s access VLAN with the VLANs allowed on the switch uplink.",
    evidence:
      "The switch learns the workstation’s MAC address in the intended VLAN.",
  },
  {
    name: "Network",
    example: "IP, Routing",
    role: "Routers move packets between the branch subnet and the application network.",
    check:
      "Review the default gateway and routes in both directions, including the return path to the branch.",
    evidence:
      "The branch and data center routers each have a valid route to the opposite subnet.",
  },
  {
    name: "Transport",
    example: "TCP, UDP",
    role: "Transport protocols deliver traffic to the right service port. This application uses TCP.",
    check:
      "Check whether the browser can establish a TCP connection to the application on port 443.",
    evidence:
      "The TCP handshake completes without repeated timeouts or resets.",
  },
  {
    name: "Session",
    example: "Session lifecycle",
    role: "This layer models how a conversation starts, continues and ends. Modern applications often manage it themselves.",
    check:
      "Compare a new sign-in with a returning session. Check session expiry and continuity across application servers.",
    evidence:
      "An authorized test user can move between pages without an unexpected sign-in prompt.",
  },
  {
    name: "Presentation",
    example: "Encoding, Formats",
    role: "This layer describes how systems represent data so both ends interpret it consistently.",
    check:
      "Compare the declared response format and character encoding with the inventory client’s expectations.",
    evidence:
      "The client can decode the response and display product names, quantities and units correctly.",
  },
  {
    name: "Application",
    example: "HTTP, DNS",
    role: "Application protocols let the client find the inventory service and request stock records.",
    check:
      "Confirm the hostname resolves to the intended service, then inspect the response to a test inventory request.",
    evidence:
      "The request returns the expected record for the correct warehouse and product.",
  },
] as const;
