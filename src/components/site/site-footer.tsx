import Link from "next/link";
import { Logo } from "@/components/ui/placeholder";
import { accountLinks, navLinks, site } from "@/lib/site";

const columns = [
  { title: "Academy", links: navLinks },
  { title: "Account", links: [...accountLinks, { label: "Owner sign-in", href: "/admin/login" }] },
];

export const SiteFooter = () => (
  <footer className="on-night">
    <div className="wrap grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
      <div className="sm:col-span-2 lg:col-span-1">
        <Logo />
        <p className="mt-5 max-w-[20rem] type-small text-soft">Badminton coaching by {site.mentor}, {site.address}.</p>
      </div>
      {columns.map((column) => (
        <nav key={column.title} aria-label={column.title}>
          <p className="font-semibold">{column.title}</p>
          <ul className="mt-3 grid gap-2 type-small text-soft">
            {column.links.map((link) => (
              <li key={link.href}><Link href={link.href} className="transition-colors hover:text-ink">{link.label}</Link></li>
            ))}
          </ul>
        </nav>
      ))}
      <div>
        <p className="font-semibold">Contact</p>
        <ul className="mt-3 grid gap-2 type-small text-soft">
          <li><a href={site.phone.href} className="transition-colors hover:text-ink">{site.phone.display}</a></li>
          <li><a href={`mailto:${site.email}`} className="wrap-anywhere transition-colors hover:text-ink">{site.email}</a></li>
        </ul>
      </div>
    </div>
  </footer>
);
