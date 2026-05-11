import type { ServiceItem } from "@/lib/types";

export const services: ServiceItem[] = [
  {
    id: "install",
    title: "Installation",
    description:
      "Turnkey mechanical and electrical installation with commissioning, balancing, and handover documentation.",
    icon: "install",
  },
  {
    id: "maintain",
    title: "Maintenance",
    description:
      "Planned preventive maintenance to sustain efficiency, extend asset life, and avoid unplanned downtime.",
    icon: "maintain",
  },
  {
    id: "repair",
    title: "Repair",
    description:
      "Rapid diagnostics and OEM-grade repairs for compressors, controls, and heat exchangers across major brands.",
    icon: "repair",
  },
  {
    id: "amc",
    title: "AMC Support",
    description:
      "Annual maintenance contracts with SLA-backed response, spare stocking, and digital service reporting.",
    icon: "amc",
  },
];
