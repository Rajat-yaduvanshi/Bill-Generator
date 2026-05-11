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
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pouring fresh milk — chilled liquid dairy product",
  },
  {
    id: "wc",
    name: "Water Cooled Chiller",
    slug: "water-cooled-chiller",
    summary:
      "High-efficiency water-cooled packages for steady capacity through peak collection and processing surges.",
    specs: ["High COP options", "Shell & tube evaporators", "Redundant circuits available"],
    imageSrc:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Cultured dairy products in jars — cold-chain retail style",
  },
  {
    id: "oil",
    name: "Oil Chiller",
    slug: "oil-chiller",
    summary:
      "Precision oil temperature control for compressors, hydraulics, and balance-of-plant skids that support dairy lines.",
    specs: ["Tight ΔT control", "Offline / online filtration ready", "Corrosion-resistant wetted parts"],
    imageSrc:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Cattle at pasture — link to raw milk sourcing and daily collection",
  },
  {
    id: "proc",
    name: "Process Chiller",
    slug: "process-chiller",
    summary:
      "Engineered for batch milk processing and hold steps — hygiene-oriented layouts and clear operating documentation.",
    specs: ["Stainless options", "CIP-friendly arrangements", "BMS / SCADA integration"],
    imageSrc:
      "https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Fresh dairy on a stainless tray — hygienic handling after chilling",
  },
];
