"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/essays", label: "Essays" },
  { href: "/thoughts", label: "Thoughts" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand" aria-label="Essay Desk home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">
            Essay <span>Desk</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/write"
            className="write-link"
            aria-current={pathname === "/write" ? "page" : undefined}
          >
            Write
          </Link>
        </nav>
      </div>
    </header>
  );
}
