import Link from "next/link";
import { Container } from "@/components/ui";
import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border mt-section">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-lg tracking-[0.2em]">
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-fg-muted">
              {siteConfig.description}
            </p>
          </div>

          <nav className="grid grid-cols-3 gap-6 md:col-span-7" aria-label="Pie de página">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="eyebrow mb-4">{group.title}</h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-fg-muted transition-colors hover:text-fg"
                        {...(item.external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border py-6 text-xs text-fg-subtle md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <p>Hecho con precisión en México.</p>
        </div>
      </Container>
    </footer>
  );
}
