import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Orbit,
  Radio,
  Shield,
  Waypoints,
} from "lucide-react";

export const metadata: Metadata = {
  title: "I.E.A. Archives — Independent 3D Experience",
  description:
    "I.E.A. Archives is an immersive interdimensional exploration platform — interactive 3D environments, classified archives, extraterrestrial exploration, dimensional gateways and a living Omniverse Core.",
  alternates: { canonical: "/collections/iea-archives" },
};

const PILLARS = [
  {
    icon: Orbit,
    label: "Omniverse Core",
    text: "A living 3D centrepiece that anchors the archive — the visual and narrative heart of the I.E.A. system.",
  },
  {
    icon: Shield,
    label: "Classified Archives",
    text: "Structured records and discoveries presented as an operable agency archive, not static lore.",
  },
  {
    icon: Waypoints,
    label: "Dimensional Gateways",
    text: "Traversable routes into interdimensional realms, framing exploration as movement through a system.",
  },
  {
    icon: Radio,
    label: "THE WAYFARER: FIRST CONTACT",
    text: "A narrative expedition entry point that opens the archive through a first-contact mission.",
  },
];

export default function IeaArchivesPage() {
  return (
    <main className="min-h-dvh bg-[#05070b] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-[#a8b3c2] transition-colors hover:text-[#f2a93b]"
        >
          <ArrowLeft size={15} aria-hidden />
          Back to gallery
        </Link>

        {/* ── Header ─────────────────────────────────────────────── */}
        <header className="mt-6 border-b border-[#f2a93b]/15 pb-10 lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-[#f2a93b]">
              FLAGSHIP INDEPENDENT PROJECT — INTERACTIVE 3D EXPERIENCE
            </p>
            <h1 className="mt-4 font-display text-6xl font-bold uppercase leading-[0.86] tracking-tight text-[#f3efe8] sm:text-8xl">
              I.E.A.
              <br />
              <span className="text-[#f2a93b]">Archives.</span>
            </h1>
            <p className="mt-5 font-mono text-[0.72rem] uppercase tracking-[0.24em] text-[#7de7f5]/85">
              Beyond the boundaries of known existence.
            </p>
            <p className="mt-6 max-w-2xl leading-relaxed text-[#c9c5be]">
              I.E.A. Archives is an immersive interdimensional exploration platform
              built around a fictional exploration agency. The experience combines
              interactive 3D environments, classified archives, extraterrestrial
              exploration, dimensional gateways and a living Omniverse Core.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://iea-archives.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f2a93b] px-6 py-3.5 font-mono text-[0.66rem] font-bold uppercase tracking-[0.2em] text-[#0a0a08] transition hover:bg-[#ffbf5f]"
              >
                Explore Project
                <ExternalLink size={14} aria-hidden />
              </a>
              <Link
                href="/projects/iea-archives"
                className="inline-flex items-center gap-2 rounded-full border border-[#7de7f5]/35 px-6 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[#e9f8fb] transition-colors hover:border-[#7de7f5]/70 hover:text-[#7de7f5]"
              >
                View Case Study
                <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-[#f2a93b]/15 pt-6 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-10">
            {[
              ["3D", "real-time web"],
              ["01", "living core"],
              ["∞", "archive scope"],
            ].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <dd className="font-display text-4xl font-bold text-[#f3efe8] sm:text-5xl">{n}</dd>
                <dd className="mt-1 font-mono text-[0.5rem] uppercase leading-snug tracking-[0.2em] text-[#9aa6b5]">{l}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* ── Cinematic visual ───────────────────────────────────── */}
        <section className="mt-10 overflow-hidden border border-[#f2a93b]/20 bg-[#0a0e16]">
          <div className="relative min-h-[18rem] sm:min-h-[28rem] lg:min-h-[38rem]">
            <Image
              src="/images/iea/iea-plate.svg"
              alt="I.E.A. Archives — cinematic identity plate showing the Omniverse Core"
              fill
              priority
              sizes="100vw"
              unoptimized
              className="object-cover"
              style={{ objectPosition: "50% 45%" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(5,7,11,0.08) 0%, rgba(5,7,11,0.0) 35%, rgba(5,7,11,0.45) 100%)",
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.28em] text-[#f2a93b]/90">
                Omniverse Core / Archive Node 01
              </p>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.28em] text-[#7de7f5]/75">
                Live experience — Render deployment
              </p>
            </div>
          </div>
        </section>

        {/* ── Pillars ────────────────────────────────────────────── */}
        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PILLARS.map(({ icon: Icon, label, text }) => (
            <div
              key={label}
              className="border border-white/8 bg-[#0b1018] p-6 transition-colors duration-300 hover:border-[#f2a93b]/25"
            >
              <Icon size={18} className="text-[#f2a93b]" aria-hidden />
              <h2 className="mt-4 font-display text-xl font-bold uppercase leading-tight tracking-tight text-[#f3efe8]">
                {label}
              </h2>
              <p className="mt-3 text-[0.84rem] leading-relaxed text-[#b9c2cc]">{text}</p>
            </div>
          ))}
        </section>

        {/* ── Brief + tech ───────────────────────────────────────── */}
        <section className="mt-6 grid gap-6 border border-white/8 bg-[#0b1018] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.28em] text-[#9aa6b5]">
              Project brief
            </p>
            <p className="mt-4 text-[1rem] leading-relaxed text-[#ddd9d2]">
              I.E.A. Archives is built as a world, not a webpage. It treats a fictional
              interdimensional agency as a usable digital system — where exploration,
              archive records, gateways and first contact live inside one coherent,
              cinematic interface.
            </p>
            <p className="mt-4 leading-relaxed text-[#b9c2cc]">
              The result is a flagship independent product: a science-fiction experience
              designed to feel discovered, navigated and inhabited in real time on the web.
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.28em] text-[#9aa6b5]">
              Technology
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Next.js", "React", "Three.js", "React Three Fiber", "Babylon.js", "TypeScript", "WebGL"].map(
                (t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[#f2a93b]/25 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#f3efe8]"
                  >
                    {t}
                  </li>
                )
              )}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://iea-archives.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[0.64rem] font-bold uppercase tracking-[0.2em] text-[#f2a93b] transition hover:text-[#ffbf5f]"
              >
                Launch live experience
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        <p className="mt-10 border-t border-[#f2a93b]/15 pt-6 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.24em] text-[#8e98a6]">
          Independent product — designed & developed by Danny Adepitan · live at iea-archives.onrender.com
        </p>
      </div>
    </main>
  );
}
