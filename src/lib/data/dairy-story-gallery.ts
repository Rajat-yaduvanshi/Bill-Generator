/** Extra marketing imagery (Unsplash) — bulk milk, pressurised processing, chilling, and related dairy flow. */
export type DairyStoryTile = {
  src: string;
  alt: string;
  headline: string;
  caption: string;
};

export const dairyStoryTiles: readonly DairyStoryTile[] = [
  {
    src: "https://images.unsplash.com/photo-1523473827533-2a64d0d36748?auto=format&fit=crop&w=1400&q=82",
    alt: "Milk bottles lined up on a filling or packing line",
    headline: "Bulk packing",
    caption: "High-volume fills for wholesale SKUs and institutional offtake.",
  },
  {
    src: "https://images.unsplash.com/photo-1513828646384-e4d8ec30d2bb?auto=format&fit=crop&w=1400&q=82",
    alt: "Heavy stainless machinery in a milk processing hall",
    headline: "Pressurised processing",
    caption: "Homogenisation and in-line treatment where milk runs under controlled pressure.",
  },
  {
    src: "https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?auto=format&fit=crop&w=1400&q=82",
    alt: "Industrial stainless pipework and valves in a dairy plant",
    headline: "Chilled circuits",
    caption: "Glycol and chilled-water loops sized for daily collection peaks.",
  },
  {
    src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1400&q=82",
    alt: "Fresh milk being poured, highlighting liquid quality",
    headline: "Intake quality",
    caption: "Temperature-first handling from the moment milk hits the plant.",
  },
  {
    src: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1400&q=82",
    alt: "Packaged milk bottles ready for distribution",
    headline: "Dispatch-ready",
    caption: "Staging and release aligned to wholesale routes and buyer windows.",
  },
  {
    src: "https://images.unsplash.com/photo-1626624155295-d0152ab4200c?auto=format&fit=crop&w=1400&q=82",
    alt: "Curd or cultured dairy on a tray — value-added from the same cold chain",
    headline: "Related dairy",
    caption: "Cultured and tray products that ride the same hygiene and chilling discipline.",
  },
];
