import type { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "ac",
    name: "Air Cooled Chiller",
    slug: "air-cooled-chiller",
    summary:
      "Compact, reliable cooling for bulk milk lines and balance-of-plant loads where water is scarce or costly.",
    specs: ["15–500 TR range", "Scroll & screw compressors", "Integrated controls"],
    imageSrc:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Air-cooled chiller installation at a processing facility",
  },
  {
    id: "wc",
    name: "Water Cooled Chiller",
    slug: "water-cooled-chiller",
    summary:
      "High-efficiency water-cooled packages for steady capacity through peak collection and processing surges.",
    specs: ["High COP options", "Shell & tube evaporators", "Redundant circuits available"],
    imageSrc:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Piping and machinery hall for chilled water distribution",
  },
  {
    id: "oil",
    name: "Oil Chiller",
    slug: "oil-chiller",
    summary:
      "Precision oil temperature control for compressors, hydraulics, and balance-of-plant skids that support dairy lines.",
    specs: ["Tight ΔT control", "Offline / online filtration ready", "Corrosion-resistant wetted parts"],
    imageSrc:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Technician servicing plant equipment near cooling systems",
  },
  {
    id: "proc",
    name: "Process Chiller",
    slug: "process-chiller",
    summary:
      "Engineered for batch milk processing and hold steps — hygiene-oriented layouts and clear operating documentation.",
    specs: ["Stainless options", "CIP-friendly arrangements", "BMS / SCADA integration"],
    imageSrc:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Bright interior of a chilled processing or storage facility",
  },
];
