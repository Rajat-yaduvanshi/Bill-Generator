export type HeroSlide = {
  src: string;
  alt: string;
};

/** Home hero carousel — swap for `/images/facility/...` when you add local photos. */
export const heroSlides: readonly HeroSlide[] = [
  {
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=80",
    alt: "Industrial chiller and plant equipment",
  },
  {
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
    alt: "Industrial piping and machinery hall",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80",
    alt: "Technician near industrial cooling equipment",
  },
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    alt: "Modern industrial facility interior",
  },
];
