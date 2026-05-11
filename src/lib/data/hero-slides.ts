export type HeroSlide = {
  src: string;
  alt: string;
};

/** Home hero carousel — dairy / milk plant imagery; swap for `/images/facility/...` when you add local photos. */
export const heroSlides: readonly HeroSlide[] = [
  {
    src: "https://images.unsplash.com/photo-1523473827533-2a64d0d36748?auto=format&fit=crop&w=1600&q=80",
    alt: "Rows of milk bottles at a dairy packing line",
  },
  {
    src: "https://images.unsplash.com/photo-1513828646384-e4d8ec30d2bb?auto=format&fit=crop&w=1600&q=80",
    alt: "Industrial machinery in a milk processing facility",
  },
  {
    src: "https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?auto=format&fit=crop&w=1600&q=80",
    alt: "Stainless process equipment and piping in a dairy plant",
  },
  {
    src: "https://images.unsplash.com/photo-1721130193346-e870be2bc05f?auto=format&fit=crop&w=1600&q=80",
    alt: "Dairy cattle in a barn — raw milk supply chain",
  },
];
