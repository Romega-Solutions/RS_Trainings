import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-provider";

const programs = [
  {
    title: "OpenClaw",
    href: "/openclaw",
    eyebrow: "AI workflow training",
    description:
      "Internal training for reusable AI skills, practical automation, and team workflows that move from request to result.",
    meta: ["15-slide deck", "Sales, ops, and development", "Hands-on examples"],
  },
];

const pillars = [
  "Reusable workflows",
  "Team enablement",
  "Operational visibility",
  "Practical automation",
];

export default function TrainingHomePage() {
  return (
    <main className="page-shell min-h-screen">
      <div
        className="sticky top-0 z-20 border-b backdrop-blur-xl"
        style={{ borderColor: "var(--card-border)", backgroundColor: "var(--nav-bg)" }}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-12">
          <Link href="/home" className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Romega Training
            </p>
            <p className="text-sm" style={{ color: "var(--text-faintest)" }}>
              Internal learning hub
            </p>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/openclaw"
              className="rounded-md border px-3 py-2 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: "var(--card-border)", color: "var(--text-body)" }}
            >
              OpenClaw
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-20">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
            Training at Romega Solutions
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
            Build shared skills for faster, clearer work.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 sm:text-lg" style={{ color: "var(--text-body)" }}>
            This is the home for Romega training materials, internal enablement sessions,
            and practical playbooks the team can revisit after live walkthroughs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/openclaw"
              className="rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
            >
              Open OpenClaw training
            </Link>
            <a
              href="https://romega-solutions.com"
              className="rounded-md border px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: "var(--card-border)", color: "var(--text-body)" }}
            >
              Romega Solutions
            </a>
          </div>
        </div>

        <div
          className="overflow-hidden rounded-lg border"
          style={{ borderColor: "var(--card-border)", backgroundColor: "var(--card-bg)" }}
        >
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/openclaw-design.png"
              alt="OpenClaw training visual"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar}
                className="rounded-md border px-4 py-3 text-sm font-semibold"
                style={{ borderColor: "var(--card-border)", color: "var(--text-body)" }}
              >
                {pillar}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-12">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Courses
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              Available training
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {programs.map((program) => (
            <Link
              key={program.href}
              href={program.href}
              className="group rounded-lg border p-5 transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: "var(--card-border)", backgroundColor: "var(--card-bg)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                {program.eyebrow}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {program.title}
              </h3>
              <p className="mt-3 text-base leading-7" style={{ color: "var(--text-body)" }}>
                {program.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {program.meta.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border px-3 py-2 text-sm"
                    style={{ borderColor: "var(--card-border)", color: "var(--text-muted-strong)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-sm font-semibold text-[var(--accent)]">
                View training
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
