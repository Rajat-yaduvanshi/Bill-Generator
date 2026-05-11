export type Product = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  specs: string[];
  imageSrc: string;
  imageAlt: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  icon: "install" | "maintain" | "repair" | "amc";
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
};
