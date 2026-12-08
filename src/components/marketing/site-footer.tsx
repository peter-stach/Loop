import Link from "next/link";

import { Logo } from "@/components/brand/logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Customer app", href: "/#customers" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Business portal", href: "/business" },
      { label: "Customer portal", href: "/customer" },
      { label: "Live demo", href: "/login" },
      { label: "Start free trial", href: "/register" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact sales", href: "mailto:sales@loop.eu" },
      { label: "Support", href: "mailto:support@loop.eu" },
      { label: "Press", href: "mailto:press@loop.eu" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal#privacy" },
      { label: "Terms of service", href: "/legal#terms" },
      { label: "Imprint", href: "/legal#imprint" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              Loyalty-as-a-Service for independent businesses and growing brands across Europe.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 text-[13px] font-medium">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LOOP Technologies GmbH · Vienna, Austria</p>
          <p>Hosted in the EU · GDPR compliant · ISO 27001 in progress</p>
        </div>
      </div>
    </footer>
  );
}
