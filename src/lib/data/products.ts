import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "ac",
    name: "Air Cooled Chiller",
    slug: "air-cooled-chiller",
    summary:
      "Compact, reliable cooling for process and HVAC loads with minimal water dependency.",
    specs: ["15–500 TR range", "Scroll & screw compressors", "Integrated controls"],
    imageSrc:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Industrial air cooled chiller plant",
  },
  {
    id: "wc",
    name: "Water Cooled Chiller",
    slug: "water-cooled-chiller",
    summary:
      "High-efficiency water-cooled packages for stable capacity in demanding industrial environments.",
    specs: ["High COP options", "Shell & tube evaporators", "Redundant circuits available"],
    imageSrc:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Industrial piping and machinery",
  },
  {
    id: "oil",
    name: "Oil Chiller",
    slug: "oil-chiller",
    summary:
      "Precision oil temperature control for machine tools, hydraulics, and lubrication systems.",
    specs: ["Tight ΔT control", "Offline / online filtration ready", "Corrosion-resistant wetted parts"],
    imageSrc:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Technician near industrial equipment",
  },
  {
    id: "proc",
    name: "Process Chiller",
    slug: "process-chiller",
    summary:
      "Engineered for chemical, pharma, and food-grade processes with validation-friendly documentation.",
    specs: ["GMP-ready packages", "Stainless options", "BMS / SCADA integration"],
    imageSrc:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern industrial facility interior",
  },
];
