"use client";

import { motion } from "framer-motion";
import { Button, Container, Eyebrow, Section } from "@/components/ui";
import { Reveal, Stagger } from "@/components/motion";
import { duration, easing, maskReveal } from "@/lib/motion";

export function Hero() {
  return (
    <Section className="relative overflow-hidden">
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Stagger className="md:col-span-9">
            <Stagger.Item>
              <Eyebrow index="01">Estudio Digital</Eyebrow>
            </Stagger.Item>

            <Stagger.Item className="mt-8">
              <h1 className="text-display-2xl font-display">
                <motion.span
                  className="block overflow-hidden"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: duration.slower, ease: easing.outExpo }}
                >
                  Diseño digital
                </motion.span>
                <motion.span
                  className="block overflow-hidden text-fg-muted"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: duration.slower,
                    ease: easing.outExpo,
                    delay: 0.08,
                  }}
                >
                  de precisión.
                </motion.span>
              </h1>
            </Stagger.Item>

            <Stagger.Item className="mt-10 max-w-prose">
              <p className="text-lg leading-relaxed text-fg-muted">
                Construimos productos digitales rápidos, sobrios y medibles para empresas
                que entienden que el detalle es el producto.
              </p>
            </Stagger.Item>

            <Stagger.Item className="mt-12 flex flex-wrap items-center gap-4">
              <Button href="/contacto">Iniciar proyecto</Button>
              <Button href="/proyectos" variant="ghost">
                Ver trabajo
              </Button>
            </Stagger.Item>
          </Stagger>
        </div>

        <Reveal as="div" className="mt-section">
          <motion.div className="hairline" variants={maskReveal} />
        </Reveal>
      </Container>
    </Section>
  );
}
