import Link from "next/link";
import { Container, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section>
      <Container>
        <p className="eyebrow">404</p>
        <h1 className="mt-6 text-display-lg font-display">Página no encontrada.</h1>
        <p className="mt-6 max-w-prose text-fg-muted">
          La ruta solicitada no existe o fue movida.
        </p>
        <Link href="/" className="mt-10 inline-block text-sm text-fg underline-offset-4 hover:underline">
          Volver al inicio →
        </Link>
      </Container>
    </Section>
  );
}
