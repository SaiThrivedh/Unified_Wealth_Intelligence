export type AppRole = "admin" | "investor";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavSection {
  title: string;
  items: NavLink[];
}

export function basePath(role: AppRole) {
  return role === "admin" ? "/admin" : "/investor";
}

export function getSections(role: AppRole): NavSection[] {
  const base = basePath(role);
  return [
    {
      title: "Equity",
      items: [
        { label: "Dashboard", href: `${base}/equity/dashboard` },
        { label: "Holdings", href: `${base}/equity/holdings` },
        { label: "Transactions", href: `${base}/equity/transactions` },
        { label: "Watchlist", href: `${base}/equity/watchlist` },
        { label: "Summary", href: `${base}/equity/summary` },
      ],
    },
    {
      title: "Funds",
      items: [
        { label: "Dashboard", href: `${base}/funds/dashboard` },
        { label: "Holdings", href: `${base}/funds/holdings` },
        { label: "Transactions", href: `${base}/funds/transactions` },
        { label: "SIPs", href: `${base}/funds/sips` },
        { label: "Summary", href: `${base}/funds/summary` },
      ],
    },
    {
      title: "Real estate",
      items: [
        { label: "Dashboard", href: `${base}/realestate/dashboard` },
        { label: "Holdings", href: `${base}/realestate/holdings` },
        { label: "Rentals", href: `${base}/realestate/rentals` },
        { label: "Transactions", href: `${base}/realestate/transactions` },
        { label: "Summary", href: `${base}/realestate/summary` },
      ],
    },
  ];
}

export function portfolioHref(role: AppRole) {
  return `${basePath(role)}/portfolio`;
}

export function profileHref(role: AppRole) {
  return `${basePath(role)}/profile`;
}
