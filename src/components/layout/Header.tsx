import Link from "next/link";
import { Container } from "@/components/ui";
import { primaryNav } from "@/config/nav";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg-base/80 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-display text-base tracking-[0.2em] text-fg transition-colors hover:text-fg/80"
          >
            {siteConfig.name}
          </Link>

          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-fg-muted transition-colors duration-fast hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/contacto"
            className="hidden md:inline-flex h-9 items-center rounded-sm border border-border px-4 text-sm text-fg transition-colors hover:border-border-strong"
          >
            Cotizar
          </Link>
        </div>
      </Container>
    </header>
  );
}
