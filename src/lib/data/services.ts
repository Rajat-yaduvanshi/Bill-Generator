import type { ServiceItem } from "@/lib/types";

export const services: ServiceItem[] = [
  {
    id: "install",
    title: "Installation",
    description:
      "Turnkey mechanical and electrical installation for chilling skids and plant extensions — commissioning, balancing, and clear handover packs.",
    icon: "install",
  },
  {
    id: "maintain",
    title: "Maintenance",
    description:
      "Planned preventive maintenance to sustain setpoints, extend asset life, and protect wholesale dispatch schedules.",
    icon: "maintain",
  },
  {
    id: "repair",
    title: "Repair",
    description:
      "Rapid diagnostics and OEM-grade repairs for compressors, controls, and heat exchangers so milk storage and processing lanes recover quickly.",
    icon: "repair",
  },
  {
    id: "amc",
    title: "AMC Support",
    description:
      "Annual maintenance contracts with SLA-backed response, spare stocking, and service logs your wholesale partners can trust.",
    icon: "amc",
  },
];
