/** Site-level links. Edit here, not in components. */
export const site = {
  name: "Dala dári",
  tagline: "Kazakh traditional medicine catalog",
  /**
   * Parent site. Absolute on purpose: when Dala dári is served under a
   * sub-path of eternalabs.tech, a root-relative "/" would still resolve to
   * the parent, but the absolute URL also works on standalone deployments.
   */
  parentName: "ETERNA",
  parentUrl: process.env.NEXT_PUBLIC_PARENT_URL ?? "https://eternalabs.tech",
} as const;

export const nav = [
  { href: "/plants", label: "Catalog" },
  { href: "/consult", label: "Skin consult" },
  { href: "/sources", label: "Sources" },
  { href: "/about", label: "About" },
] as const;
