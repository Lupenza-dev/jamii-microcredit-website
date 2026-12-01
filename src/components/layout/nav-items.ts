export const mainNav = [
  { href: "/", key: "home" },
  { href: "/how-to-apply", key: "howToApply" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
