/** Single source of truth for public routes (navbar + footer). */
export const siteNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNavLinks = siteNavLinks.filter((link) => link.href !== "/");
