import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/for-restaurants", label: "For restaurants" },
  { href: "/submit", label: "Add a restaurant" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="page-shell flex flex-col gap-6 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md space-y-2">
            <p className="text-sm font-semibold text-foreground">DominicanFood App</p>
            <p className="text-sm text-muted-foreground">
              A discovery directory for Dominican restaurants, bakeries, food trucks,
              and local favorites across the United States.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DominicanFood App. Demo foundation content.</p>
          <p>
            Powered by{" "}
            <span className="font-medium text-foreground">Ordenado</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
