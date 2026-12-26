/** Who runs the app. Shown publicly on /impressum and /datenschutz. Fill in everything before sharing the app. */
export const legalConfig = {
  name: "",
  /** Street and house number. No PO box. */
  street: "",
  /** Postcode and city. */
  city: "",
  country: "Bangladesch",
  email: "",
  /**
   * The representative in the EU (Art. 27 GDPR), needed because the app is run from outside the EU.
   * A person or company in Germany or another EU country who has agreed in writing: name, address and email, one line each.
   */
  representative: [] as string[],
  /** Change it whenever the privacy page changes. */
  updated: "27. Dezember 2026",
};

/** The pages stay hidden on the live site until everything is filled in. While developing they are always there. */
export const showLegal =
  process.env.NODE_ENV === "development" ||
  ([legalConfig.name, legalConfig.street, legalConfig.city, legalConfig.country, legalConfig.email].every(Boolean) && legalConfig.representative.length > 0);
