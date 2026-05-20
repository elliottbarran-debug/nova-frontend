/**
 * Single source of truth for site-wide metadata.
 * Everything user-facing & brand-level lives here.
 */

export const siteConfig = {
  name: "NOVA",
  legalName: "NOVA Soluciones Digitales",
  tagline: "Diseño digital de precisión.",
  description:
    "Estudio de ingeniería web. Construimos productos digitales rápidos, sobrios y medibles.",
  locale: "es-MX",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nova.mx",

  contact: {
    email: "hola@nova.mx",
    phone: "+52 686 228 6560",
    whatsapp: "526862286560",
  },

  social: {
    instagram: "https://instagram.com/nova",
    linkedin: "https://linkedin.com/company/nova",
  },
} as const;

export type SiteConfig = typeof siteConfig;
