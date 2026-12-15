import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/* ── Collection card ─────────────────────────────────────────────── */
function CollectionCard({
  eyebrow,
  title,
  tagline,
  image,
  imagePosition = "50% 40%",
  href,
  cta,
  accent,
  tags,
  className,
}: {
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  imagePosition?: string;
  href: string;
  cta: string;
  accent: string;
  tags: string[];
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${title} — open collection`}
      className={cn(
        "group relative flex min-h-[20rem] flex-col justify-end overflow-hidden border border-line transition-colors duration-500 hover:border-white/20 sm:min-h-[26rem]",
        className
      )}
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        style={{ objectPosition: imagePosition }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(6,7,10,0.05) 0%, rgba(6,7,10,0.55) 55%, rgba(6,7,10,0.94) 100%), linear-gradient(120deg, rgba(6,7,10,0.35) 0%, transparent 60%)`,
        }}
      />
      <div className="relative p-6 sm:p-7">
        <p
          className="font-mono text-[0.55rem] uppercase tracking-[0.28em]"
          style={{ color: accent }}
        >
          {eyebrow}
        </p>
        <h3 className="mt-2 font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-bone sm:text-6xl">
          {title}
        </h3>
        <p className="mt-3 max-w-sm text-[0.8rem] leading-snug text-fog">{tagline}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/90 backdrop-blur-sm"
            >
              {t}
            </li>
          ))}
        </ul>
        <p
          className="mt-5 inline-flex items-center gap-2 font-mono text-[0.62rem] font-bold uppercase tracking-[0.22em]"
          style={{ color: accent }}
        >
          {cta}
          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
        </p>
      </div>
    </Link>
  );
}

/* ── I.E.A. Archives flagship card ───────────────────────────────── */
function IeaFlagshipCard() {
  return (
    <div className="group relative flex min-h-[26rem] flex-col overflow-hidden border border-[#f2a93b]/20 bg-[#070a10] transition-colors duration-500 hover:border-[#f2a93b]/45 sm:min-h-[34rem] lg:min-h-[38rem]">
      <Image
        src="/images/iea/iea-plate.svg"
        alt="I.E.A. Archives — interdimensional archive visual identity"
        fill
        priority={false}
        sizes="100vw"
        unoptimized
        className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.02]"
        style={{ objectPosition: "50% 45%" }}
      />
      {/* cinematic overlays */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,11,0.18) 0%, rgba(5,7,11,0.10) 28%, rgba(5,7,11,0.62) 62%, rgba(5,7,11,0.96) 100%), linear-gradient(90deg, rgba(5,7,11,0.78) 0%, rgba(5,7,11,0.35) 42%, rgba(5,7,11,0.10) 72%, rgba(5,7,11,0.45) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse 45% 55% at 50% 42%, rgba(242,169,59,0.22) 0%, rgba(242,169,59,0.0) 70%)",
        }}
      />

      <div className="relative mt-auto grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:p-10">
        <div className="lg:col-span-7">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.3em] text-[#f2a93b]">
            FLAGSHIP INDEPENDENT PROJECT — INTERACTIVE 3D EXPERIENCE
          </p>
          <h3 className="mt-3 font-display text-5xl font-bold uppercase leading-[0.88] tracking-tight text-[#f3efe8] sm:text-7xl lg:text-8xl">
            I.E.A.
            <br />
            <span className="text-[#f2a93b]">Archives.</span>
          </h3>
          <p className="mt-4 max-w-xl font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[#7de7f5]/85">
            Beyond the boundaries of known existence.
          </p>
          <p className="mt-4 max-w-2xl text-[0.9rem] leading-relaxed text-[#d6d2cb]/85 sm:text-[0.95rem]">
            An immersive interdimensional exploration platform built around a fictional
            exploration agency — interactive 3D environments, classified archives,
            extraterrestrial exploration, dimensional gateways and a living Omniverse Core.
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {["Next.js", "React", "Three.js / R3F", "Babylon.js", "TypeScript", "WebGL"].map((t) => (
              <li
                key={t}
                className="rounded-full border border-[#f2a93b]/25 bg-black/40 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-[#f3efe8]/90 backdrop-blur-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <a
              href="https://iea-archives.onrender.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f2a93b] px-7 py-3.5 font-mono text-[0.66rem] font-bold uppercase tracking-[0.2em] text-[#0a0a08] transition hover:bg-[#ffbf5f]"
              aria-label="Explore I.E.A. Archives (opens in a new tab)"
            >
              Explore Project
              <ExternalLink size={14} aria-hidden />
            </a>
            <Link
              href="/projects/iea-archives"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#7de7f5]/35 bg-black/20 px-7 py-3.5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[#e9f8fb] backdrop-blur-sm transition-colors hover:border-[#7de7f5]/70 hover:text-[#7de7f5]"
            >
              View Case Study
              <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
          <p className="mt-4 font-mono text-[0.52rem] uppercase tracking-[0.22em] text-[#d6d2cb]/55">
            Live independent product · opens in a new tab
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Compact library tile ────────────────────────────────────────── */
function LibraryTile({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`${project.name} — case study`}
      className="group flex h-full flex-col overflow-hidden border border-line bg-graphite transition-colors duration-400 hover:border-accent/35"
    >
      <div className="relative h-24 w-full overflow-hidden sm:h-28">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} cover`}
            fill
            sizes="(max-width: 768px) 33vw, 14vw"
            unoptimized={project.image.endsWith(".svg")}
            className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div aria-hidden className="blueprint-grid size-full bg-void" />
        )}
        <span
          aria-hidden
          className="absolute left-2 top-2 font-mono text-[0.5rem] uppercase tracking-[0.22em] text-bone/70"
        >
          {project.index}
        </span>
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 p-2.5">
        <span className="font-display text-[0.68rem] font-bold uppercase leading-tight tracking-wide text-bone transition-colors group-hover:text-accent sm:text-[0.72rem]">
          {project.name}
        </span>
        <ArrowUpRight
          size={13}
          className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden
        />
      </div>
    </Link>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-label="Selected work"
      className="relative scroll-mt-20 border-t border-line bg-void py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            code="SEC.03 — The Digital Gallery"
            className="mb-0"
            title={
              <>
                Selected
                <br />
                <span className="text-accent">collections.</span>
              </>
            }
          />
          <Reveal className="max-w-xs pb-2" y={20}>
            <p className="text-sm leading-relaxed text-fog">
              Three bodies of work: I.E.A. Archives — an immersive independent
              3D product — the NOVA concept family, and DESIGN BROOKS, a live
              client platform.
            </p>
          </Reveal>
        </div>

        {/* ── Flagship: I.E.A. Archives ─────────────────────────── */}
        <div className="mt-10">
          <Reveal y={44}>
            <IeaFlagshipCard />
          </Reveal>
        </div>

        {/* ── Collections row ───────────────────────────────────── */}
        <div className="mt-4 grid gap-4 sm:gap-5 lg:grid-cols-12">
          <Reveal className="flex lg:col-span-7" y={44}>
            <CollectionCard
              eyebrow="COLLECTION 01 — THE NOVA FAMILY"
              title="Nova Core"
              tagline="Crypto Nova · Nova Store · Nova Leap — plus Sport, Fashion and Finance. Six engineered concept systems, one universe."
              image="/images/nova/novaleap-hero.jpg"
              imagePosition="50% 55%"
              href="/collections/nova-core"
              cta="Open the family"
              accent="#7dd3fc"
              tags={["Crypto Nova", "Nova Store", "Nova Leap", "+ 3 more"]}
              className="w-full"
            />
          </Reveal>
          <Reveal className="flex lg:col-span-5" y={44} delay={0.08}>
            <CollectionCard
              eyebrow="COLLECTION 02 — CLIENT WORK"
              title="Design Brooks"
              tagline="A real architectural studio product — public website, admin console and private client document portal. Live."
              image="/images/design-brooks/house.jpg"
              imagePosition="50% 30%"
              href="/collections/design-brooks"
              cta="Open the engagement"
              accent="#f97316"
              tags={["Public Site", "Admin Console", "Client Portal"]}
              className="w-full"
            />
          </Reveal>
        </div>

        {/* ── Full library strip ─────────────────────────────────── */}
        <div className="mt-8">
          <p className="tech-label flex items-center justify-between">
            <span>FULL LIBRARY — INDIVIDUAL EXHIBITS</span>
            <span className="text-accent">{String(projects.length).padStart(2, "0")}</span>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-8">
            {projects.map((project) => (
              <LibraryTile key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-[0.58rem] uppercase tracking-[0.26em] text-muted">
          Other projects — forthcoming · not yet published
        </p>
      </div>
    </section>
  );
}
