import type { Locale, PromoTranslation } from "../types";

export const promoTranslations: Record<Locale, PromoTranslation> = {
  en: {
    label: "HOLIDAY OFFER",
    title: "25% off for new clients",
    body: "Sign up in 2026 or 2027 and get 25% off your invoices as a new client.",
    codeLabel: "Mention code",
    imageAlt:
      "Adamson Geomatics holiday offer: 25% off new client invoices when you sign up in 2026 or 2027. Mention code miningpropertymaps when contacting us.",
    signUp: "Sign up",
    contact: "Contact us",
    close: "Close offer",
  },
  es: {
    label: "OFERTA DE FIESTAS",
    title: "25% de descuento para nuevos clientes",
    body: "Regístrese en 2026 o 2027 y obtenga un 25% de descuento en sus facturas como nuevo cliente.",
    codeLabel: "Mencione el código",
    imageAlt:
      "Oferta de fiestas de Adamson Geomatics: 25% de descuento en las facturas de nuevos clientes que se registren en 2026 o 2027. Mencione el código miningpropertymaps al contactarnos.",
    signUp: "Registrarse",
    contact: "Contáctenos",
    close: "Cerrar oferta",
  },
  fr: {
    label: "OFFRE DES FÊTES",
    title: "25 % de réduction pour les nouveaux clients",
    body: "Inscrivez-vous en 2026 ou 2027 et bénéficiez de 25 % de réduction sur vos factures en tant que nouveau client.",
    codeLabel: "Mentionnez le code",
    imageAlt:
      "Offre des fêtes Adamson Geomatics : 25 % de réduction sur les factures des nouveaux clients inscrits en 2026 ou 2027. Mentionnez le code miningpropertymaps en nous contactant.",
    signUp: "S'inscrire",
    contact: "Nous contacter",
    close: "Fermer l'offre",
  },
};
