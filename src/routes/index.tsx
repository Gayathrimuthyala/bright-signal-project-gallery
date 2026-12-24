import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Check,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  LineChart,
  Mail,
  Server,
  Sparkles,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { GithubIcon, LinkedinIcon, ProjectArt } from "@/components/portfolio/art";
import { Constellation, TypedRole } from "@/components/portfolio/hero-extras";
import { goals, interests, projects, skillGroups } from "@/lib/portfolio-data";

const title = "Muthyala Gayathri — AI/ML & Data Science Portfolio";
const description =
  "Portfolio of Muthyala Gayathri: Python, data science and machine learning projects including Product Sentiment Analysis, Smart Budget Planner and Sign Language Recognition AI.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const icons: Record<string, LucideIcon> = {
  code: Code2,
  database: Database,
  brain: Brain,
  chart: BarChart3,
  server: Server,
  wrench: Wrench,
  cpu: Cpu,
  line: LineChart,
  terminal: Terminal,
};

const nav = ["About", "Skills", "Interests", "Projects", "Goals", "Education", "Contact"];
const card = "rounded-3xl border border-border bg-card/70";

function IconBadge({ name }: { name: string }) {
  const Icon = icons[name] ?? Sparkles;
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-chip text-brand-cyan">
      <Icon className="size-5" />
    </span>
  );
}

function Section(props: { id: string; label: string; heading: ReactNode; intro?: string; children: ReactNode }) {
  return (
    <section id={props.id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.35em] text-brand-cyan uppercase">{props.label}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{props.heading}</h2>
        {props.intro && <p className="mt-4 text-muted-foreground">{props.intro}</p>}
        <div className="bg-gradient-brand mx-auto mt-6 h-px w-24" />
      </div>
      <div className="mt-14">{props.children}</div>
    </section>
  );
}

function Index() {
  return (
    <div className="bg-page-glow min-h-screen bg-background bg-no-repeat text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#top" className="flex min-w-0 items-center gap-3 font-display font-semibold">
            <span className="bg-gradient-brand grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold text-primary-foreground">
              MG
            </span>
            <span className="truncate">Muthyala Gayathri</span>
          </a>
          <nav className="hidden items-center gap-1 text-sm md:flex">
            {nav.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                className={
                  n === "Contact"
                    ? "rounded-full bg-secondary px-3 py-1.5 text-foreground"
                    : "rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {n}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full bg-secondary px-3 py-1.5 text-sm md:hidden">
            Contact
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <Constellation />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-[minmax(0,1fr)_auto] md:py-32">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-brand-cyan" />
                Hello, I'm
              </p>
              <h1 className="mt-6 text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl">
                Muthyala
                <br />
                Gayathri
              </h1>
              <TypedRole />
              <p className="mt-6 text-lg text-foreground/85">
                “Turning Data into Intelligence, and Ideas into Innovation.”
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Aspiring AI/ML Engineer | Data Science Enthusiast | Python Developer
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="bg-gradient-brand shadow-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  View Projects <ArrowRight className="size-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-accent"
                >
                  <Mail className="size-4" /> Contact Me
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-64 sm:w-80">
              <div className="shadow-glow grid aspect-[4/5] place-items-center rounded-[2rem] border-2 border-brand-blue bg-card">
                <div className="text-center">
                  <p className="text-gradient font-display text-7xl font-bold sm:text-8xl">MG</p>
                  <p className="mt-3 font-mono text-xs tracking-[0.4em] text-muted-foreground">AI · ML · DATA</p>
                </div>
              </div>
              <span className="absolute top-8 -left-6 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs">
                <span className="text-brand-cyan">import</span> pandas
              </span>
              <span className="absolute -right-6 bottom-16 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs">
                model.<span className="text-brand-cyan">fit</span>(X, y)
              </span>
            </div>
          </div>
        </section>

        <Section
          id="about"
          label="01 — About Me"
          heading={
            <>
              Curious about data,
              <br />
              driven by learning
            </>
          }
        >
          <div className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className={`${card} space-y-5 p-8 leading-relaxed text-muted-foreground`}>
              <p className="text-foreground">
                I am a passionate technology enthusiast with interests in Python programming, Data Science,
                Artificial Intelligence, and Machine Learning.
              </p>
              <p>
                I enjoy exploring datasets, discovering meaningful patterns, developing predictive models, and
                building practical technology solutions.
              </p>
              <p>
                I believe in continuous learning, experimenting with new technologies, and transforming
                theoretical knowledge into real-world applications.
              </p>
              <p>
                My goal is to grow into an AI/ML Engineer or Data Scientist and contribute to innovative projects
                that solve meaningful problems.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                ["Focus", "AI, ML & Data Science"],
                ["Core language", "Python"],
                ["Approach", "Learn, experiment, build"],
              ].map(([k, v]) => (
                <div key={k} className={`${card} p-6`}>
                  <p className="font-mono text-[11px] tracking-[0.3em] text-brand-cyan uppercase">{k}</p>
                  <p className="mt-2 font-display text-lg font-semibold">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section
          id="skills"
          label="02 — Technical Skills"
          heading="The toolkit I build with"
          intro="Languages, libraries and tools I use to explore data and build machine learning solutions."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.title} className={`${card} p-7`}>
                <div className="flex items-center gap-4">
                  <IconBadge name={g.icon} />
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {g.items.map((item) => (
                    <li key={item} className="text-sm">
                      {item}
                      <span className="mt-2 block h-0.5 rounded-full bg-muted">
                        <span className="bg-gradient-brand block h-full w-1/3 rounded-full" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="interests" label="03 — Areas of Interest" heading="What keeps me exploring">
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
            {interests.map((i) => (
              <li
                key={i}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm"
              >
                <Sparkles className="size-4 text-brand-cyan" /> {i}
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="projects"
          label="04 — Featured Projects"
          heading={
            <>
              Ideas turned into
              <br />
              working models
            </>
          }
          intro="Hands-on work across sentiment analysis, budgeting tools and computer vision."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article key={p.title} className={`${card} flex flex-col overflow-hidden`}>
                <div className="relative h-40 border-b border-border bg-muted/60 p-4">
                  <span className="absolute top-4 left-4 rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                    Project 0{i + 1}
                  </span>
                  <ProjectArt kind={p.art} />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-cyan" /> {f}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 mb-8 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full bg-chip px-3 py-1 font-mono text-[11px]">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${p.title} on GitHub`}
                    className="mt-auto inline-flex items-center gap-2 self-start rounded-full border border-border bg-background/60 px-5 py-2.5 text-sm font-medium transition-colors hover:border-brand-cyan hover:text-brand-cyan"
                  >
                    <GithubIcon className="size-4" /> View on GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="goals"
          label="05 — Career Goals"
          heading="Roles I am working towards"
          intro="The paths where I want to apply and grow my skills."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map((g) => (
              <div key={g.title} className={`${card} p-7`}>
                <IconBadge name={g.icon} />
                <h3 className="mt-6 text-lg font-semibold">{g.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" label="06 — Education" heading="Academic foundation">
          <div className={`${card} mx-auto flex max-w-3xl gap-5 border-l-4 border-l-brand-blue p-8`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-chip text-brand-cyan">
              <GraduationCap className="size-5" />
            </span>
            <div className="min-w-0">
              <span className="rounded-full bg-chip px-3 py-1 font-mono text-[11px] text-brand-cyan">
                Undergraduate
              </span>
              <h3 className="mt-4 text-xl font-semibold sm:text-2xl">B.Tech in Computer Science and Engineering</h3>
              <p className="mt-2">RGUKT RK Valley</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Rajiv Gandhi University of Knowledge Technologies, RK Valley
              </p>
            </div>
          </div>
        </Section>

        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-24">
          <div className={`${card} bg-page-glow px-6 py-16 text-center sm:px-12`}>
            <p className="font-mono text-xs tracking-[0.35em] text-brand-cyan uppercase">07 — Contact Me</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Let's build
              <br />
              something intelligent
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              I am open to internships, collaborations and conversations about AI, machine learning and data.
            </p>
            <div className="bg-gradient-brand mx-auto mt-6 h-px w-24" />
            <div className="mt-12 grid gap-5 text-left md:grid-cols-3">
              {[
                {
                  label: "Email",
                  text: "gayathrimuthyala23@gmail.com",
                  href: "mailto:gayathrimuthyala23@gmail.com",
                  icon: <Mail className="size-5" />,
                },
                {
                  label: "GitHub",
                  text: "github.com/Gayathrimuthyala",
                  href: "https://github.com/Gayathrimuthyala",
                  icon: <GithubIcon className="size-5" />,
                },
                {
                  label: "LinkedIn",
                  text: "linkedin.com/in/muthyala-gayathri-a55366323",
                  href: "https://www.linkedin.com/in/muthyala-gayathri-a55366323",
                  icon: <LinkedinIcon className="size-5" />,
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-5 transition-colors hover:border-brand-cyan"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-chip text-brand-cyan">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] tracking-[0.3em] text-muted-foreground uppercase">
                      {c.label}
                    </span>
                    <span className="mt-1 block text-sm break-all">{c.text}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 Muthyala Gayathri
      </footer>
    </div>
  );
}
