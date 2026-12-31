export const SITE_URL = new URL("https://viroslabs.com");
export const SITE_NAME = "vIRos Lab's";
export const SITE_ALTERNATE_NAMES = [
  "Viros Labs",
  "vIRos Labs",
  "Viros Lab's",
  "vIRosLabs",
  "VirosLabs",
];
export const SITE_DESCRIPTION =
  "vIRos Lab's (também conhecida como Viros Labs) é uma empresa de desenvolvimento de software em Luanda, Angola. Cria websites, aplicações móveis, sistemas personalizados, e-commerce, plataformas web e soluções digitais para empresas.";

export const SOCIAL_PROFILES = [
  "https://www.facebook.com/profile.php?id=61591522237002",
  "https://www.instagram.com/viroslabs/",
];

export const WHATSAPP_NUMBER = "244929277043";
export const WHATSAPP_MESSAGE =
  "Olá vIRos Lab's! Gostaria de solicitar um orçamento para um projeto.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const CONTACT_EMAILS = [
  { address: "geral@viroslabs.com", label: "Informações gerais", contactType: "general" },
  { address: "contacto@viroslabs.com", label: "Contacto e orçamentos", contactType: "sales", telephone: "+244 929 277 043" },
  { address: "suporte@viroslabs.com", label: "Suporte técnico", contactType: "technical support" },
];

export const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contacto", label: "Contacto" },
];
