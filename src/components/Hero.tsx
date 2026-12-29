"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white px-6 pb-10 pt-8 text-black md:px-12 md:pb-14 md:pt-10">
      {/* top nav */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={0}
        className="relative z-10 flex w-full items-center justify-between text-sm uppercase tracking-wide text-black/60"
      >
        <span className="font-medium text-black">Baxtiyorjon Gaziyev</span>
        <span className="hidden md:inline">Art Director / Branding Expert</span>
        <a
          href="#contact"
          className="rounded-full border border-black/15 px-4 py-2 text-black transition-colors hover:border-black hover:bg-black hover:text-white"
        >
          Bog&apos;lanish
        </a>
      </motion.div>

      {/* main content: text left, big portrait right */}
      <div className="relative flex flex-1 flex-col-reverse items-stretch gap-10 md:flex-row md:items-end md:gap-8">
        <div className="flex flex-1 flex-col justify-center md:justify-end md:pb-4">
          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={1}
            className="max-w-4xl text-[13vw] font-semibold leading-[0.92] tracking-tighter md:text-[6.2vw]"
          >
            Biznesingiz
            <br />
            muammosini
            <br />
            <span className="bg-accent px-1">branding</span> orqali
            <br />
            yechaman.
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={2}
            className="mt-8 max-w-xl text-base text-black/60 md:text-lg"
          >
            Art Director sifatida strategiya va dizaynni boshqaraman, expert
            jamoam bilan natijani ta&apos;minlayman — brendingiz mijozga
            ishonch berishi uchun.
          </motion.p>

          <motion.a
            href="#contact"
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={3}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-black/80"
          >
            Bepul brend-audit oling
            <span aria-hidden>→</span>
          </motion.a>
        </div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[46vh] w-full shrink-0 overflow-hidden rounded-3xl bg-black/5 md:h-[70vh] md:w-[38vw]"
        >
          <Image
            src="/hero-portrait.jpg"
            alt="Baxtiyorjon Gaziyev"
            fill
            priority
            sizes="(min-width: 768px) 38vw, 100vw"
            className="object-cover object-top"
          />

          {/* floating status card over the portrait */}
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
            <div className="flex items-center gap-2 text-xs font-medium text-black">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Hozir qabul qilinmoqda
            </div>
            <span className="text-xs text-black/50">100+ loyiha</span>
          </div>
        </motion.div>
      </div>

      {/* bottom row */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        custom={3}
        className="relative z-10 mt-10 flex w-full flex-col gap-6 border-t border-black/10 pt-6 text-sm text-black/50 md:flex-row md:items-end md:justify-between"
      >
        <p className="max-w-md">
          Audit → Strategiya → Dizayn → Natija. Har loyihada shaxsan
          ishtirok etaman.
        </p>
        <div className="flex items-center gap-6 text-black/60">
          <span>100+ loyiha</span>
          <span>2–15 kunda tayyor</span>
        </div>
      </motion.div>
    </section>
  );
}
