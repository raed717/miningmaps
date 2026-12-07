/** Partners listed on the Services page ("Partners" tab), in display order. */
export type Partner = {
  /** Also the key of the translated description (services translations, partnersSection.descriptions). */
  id: string;
  name: string;
  /** Shown under the name (translated in partnersSection.kinds). */
  kind: "business" | "group" | "institution" | "gemSeller" | "lawFirm";
  /** A facebook.com link gets the "Visit on Facebook" button, any other link "Visit website". */
  url: string;
  /** Square image in public/, shown as a circle. Without one, the card shows an icon for the kind. */
  logo?: string;
  /**
   * Offer for visitors who mention our code to this partner: `amount` dollars off, or `amount` percent
   * off purchases with `unit: "percent"` (partnersSection.discountNote / discountNotePercent).
   * Grants Land Services: they pay us a $500 bonus per client we send, and we pass $250 to the client.
   */
  discount?: { code: string; amount: number; unit?: "dollars" | "percent" };
};

export const partners: Partner[] = [
  {
    id: "grants-land-services",
    name: "Grants Land Services",
    kind: "business",
    url: "https://www.facebook.com/share/14zveTJpKfL/",
    logo: "/images/partners/grants-land-services-logo.png",
    discount: { code: "AdamsonGeomatics", amount: 250 },
  },
  {
    id: "ubc",
    name: "University of British Columbia (UBC)",
    kind: "institution",
    url: "https://www.ubc.ca/",
    logo: "https://news.ok.ubc.ca/wp-content/plugins/ubco-news-site-elements/img/ubc-logo.png",
  },
  {
    id: "mining-claims-for-sale",
    name: "Mining Claims for Sale",
    kind: "group",
    logo: "https://img.magnific.com/vecteurs-premium/logo-facebook_756316-1577.jpg?semt=ais_hybrid&w=740&q=80",
    url: "https://www.facebook.com/groups/276728690489308/",
  },
  {
    id: "chris-robak",
    name: "Chris Robak",
    kind: "gemSeller",
    url: "https://www.facebook.com/chris.robak.987007/",
    // 240px square crop of chrisRobakAvatar.png (the 726 KB original), so the 80px avatar loads fast.
    logo: "/images/partners/chris-robak-avatar.jpg",
    discount: { code: "Adamson Geomatics", amount: 5, unit: "percent" },
  },
  // Law firms Chris has worked with and recommends (his email of 2026-12-03). No logos: the card
  // shows the law-firm icon until he sends ones he may use.
  {
    id: "dentons",
    name: "Dentons",
    kind: "lawFirm",
    url: "https://www.dentons.com/",
  },
  {
    id: "bennett-jones",
    name: "Bennett Jones",
    kind: "lawFirm",
    url: "https://www.bennettjones.com/",
  },
  {
    id: "mccarthy-tetrault",
    name: "McCarthy Tétrault",
    kind: "lawFirm",
    url: "https://www.mccarthy.ca/",
  },
];
