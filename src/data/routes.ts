import { projects } from "./projects";

export const pages = {
  home: {
    path: "/", title: "Bludora | Websites, online stores and booking systems",
    description: "Bludora builds websites, online stores, booking systems and admin dashboards in Arabic, English and Turkish. See our work with WhatsApp and Telegram automation.",
  },
  work: {
    path: "/work", title: "Work",
    description: "Explore Bludora’s work for Royal Perfumes, Cangday, Sempati Halı and Mühteşem, from wholesale fragrance orders to a Telegram bot that prepares clothing posts.",
  },
  services: {
    path: "/services", title: "Services",
    description: "Explore Bludora’s website, online store, booking and messaging services. See how customers place orders and how you manage products, prices and appointments.",
  },
  about: {
    path: "/about", title: "About",
    description: "Meet Bludora Software, a small studio building websites and stores in Arabic, English and Turkish. See how we work from the first brief through launch.",
  },
  contact: {
    path: "/contact", title: "Contact",
    description: "Contact Bludora Software by WhatsApp or email to discuss a website, store or booking system. Send a project note or arrange a 15-minute call with the studio.",
  },
  start: {
    path: "/start", title: "Plan your project",
    description: "Plan a project with Bludora in four steps. Choose your site or automation, pick features, set a timeline and share your brief by WhatsApp or email.",
  },
  notFound: {
    path: "/404.html", title: "Page not found",
    description: "Find your way back to Bludora Software. Browse the studio’s websites, online stores and Telegram automation projects, or get in touch to discuss your own.",
  },
} as const;

export const publicRoutes = [
  ...Object.values(pages).filter(page => page !== pages.notFound).map(page => page.path),
  ...projects.map(project => `/work/${project.slug}`),
];
