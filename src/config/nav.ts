export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export const primaryNav: NavItem[] = [
  { label: "Estudio", href: "/estudio" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Contacto", href: "/contacto" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Estudio",
    items: [
      { label: "Filosofía", href: "/estudio" },
      { label: "Proceso", href: "/estudio/proceso" },
    ],
  },
  {
    title: "Trabajo",
    items: [
      { label: "Proyectos", href: "/proyectos" },
      { label: "Servicios", href: "/servicios" },
    ],
  },
  {
    title: "Contacto",
    items: [
      { label: "Cotizar", href: "/contacto" },
      { label: "Email", href: "mailto:hola@nova.mx", external: true },
    ],
  },
];
