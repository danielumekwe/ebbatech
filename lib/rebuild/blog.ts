// Where the WordPress blog lives. Change here, or set NEXT_PUBLIC_BLOG_URL at build time.
export const BLOG_URL = (process.env.NEXT_PUBLIC_BLOG_URL || "https://blog.ebbatech.com.ng").replace(/\/$/, "") + "/";

/** Guides on the blog, shown as "Read next" links on the matching product pages. */
export const GUIDES = {
  costs: { label: "What affects warehouse racking costs in Nigeria?", href: BLOG_URL + "what-affects-warehouse-racking-costs-in-nigeria/" },
  pallet: { label: "Selective vs drive-in pallet racking", href: BLOG_URL + "selective-vs-drive-in-pallet-racking/" },
  retail: { label: "Single-sided vs double-sided supermarket shelving", href: BLOG_URL + "single-sided-vs-double-sided-supermarket-shelving/" },
} as const;

export const GUIDES_BY_SOLUTION: Record<string, (keyof typeof GUIDES)[]> = {
  "warehouse-racking": ["costs", "pallet"],
  "heavy-duty-pallet-racking": ["pallet", "costs"],
  "supermarket-shelving": ["retail"],
  "gondola-shelving": ["retail"],
};
