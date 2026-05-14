"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Props = { images: string[] };

export function HomeHero({ images }: Props) {
  const slidesKey = useMemo(() => images.join("|"), [images]);
  const slideCount = images.length;
  const [i, setI] = useState(0);

  useEffect(() => {
    setI(0);
  }, [slidesKey]);

  useEffect(() => {
    if (slideCount < 1) return;
    const t = setInterval(() => setI((x) => (x + 1) % slideCount), 7000);
    return () => clearInterval(t);
  }, [slideCount, slidesKey]);

  if (slideCount < 1) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((src, idx) => (
        <motion.div
          key={`${idx}-${src}`}
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: idx === i ? 1 : 0,
            scale: idx === i ? 1 : 1.04,
          }}
          transition={{ duration: 1.35, ease: [0.45, 0, 0.55, 1] }}
        >
          <Image
            src={src}
            alt={`Imagen ${idx + 1} de carrusel — construcción JC Constructora`}
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority={idx === 0}
          />
        </motion.div>
      ))}
      {/* Viñeta suave: la foto se ve; el contraste fuerte va en el overlay del padre */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/25 via-transparent to-ink/55"
        aria-hidden
      />
    </div>
  );
}
