import { ArrowUpRight, Compass, GraduationCap, Plus, ShoppingBag } from "lucide-react";

import graduation from "@/assets/graduation.jpg.asset.json";
import lifestyle from "@/assets/lifestyle.jpg.asset.json";
import travel from "@/assets/travel.jpg.asset.json";
import vision from "@/assets/vision.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { experiences, profile, projects, skillGroups, type Project } from "@/content/profile";

import { SectionHeading, ToAdd } from "./SectionHeading";

const shell = "mx-auto max-w-7xl px-6 lg:px-10";

export function About() {
  return (
    <section id="about" className="border-t border-border/70 py-24 lg:py-32">
      <div className={`${shell} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <SectionHeading index="01" eyebrow="About" title="More About Me" />
        <div className="reveal space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <p className="font-display text-2xl leading-snug text-foreground sm:text-3xl">
            I am Merjan Rahman, a university graduate from IUB, currently based in Gazipur, Bangladesh.
          </p>
          <p>
            I am at an exciting stage of my life where I am ready to step into the professional
            world, explore new opportunities, and develop my skills.
          </p>
          <p>
            I consider myself someone with ambitions beyond the ordinary. I want to build a
            successful and financially independent life while continuously learning and
            experiencing new things.
          </p>
          <p>
            Outside my professional journey, I enjoy shopping, traveling, discovering new places,
            and exploring different lifestyles and cultures. I believe life should be a balance
            between career growth, personal development, new experiences, and meaningful
            achievements.
          </p>
          <p>
            My goal is to create a career that provides opportunities for growth, independence, and
            a wider perspective of the world.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  const e = profile.education;
  const rows: [string, string][] = [
    ["Status", e.status],
    ["Academic CGPA", e.cgpa],
    ["Degree", e.degree],
    ["Major", e.major],
    ["Graduation Year", e.graduationYear],
  ];
  return (
    <section id="education" className="bg-muted/60 py-24 lg:py-32">
      <div className={shell}>
        <SectionHeading index="02" eyebrow="Education" title="My Educational Journey" />
        <article className="reveal mt-14 grid overflow-hidden rounded-3xl border border-border bg-card shadow-soft md:grid-cols-[0.8fr_1.2fr]">
          <img
            src={graduation.url}
            alt="A graduation cap resting on a stack of books beside a rolled diploma"
            width={1152}
            height={1440}
            loading="lazy"
            className="h-64 w-full object-cover md:h-full"
          />
          <div className="p-8 sm:p-12">
            <GraduationCap className="size-7 text-rose-deep" aria-hidden="true" />
            <h3 className="mt-5 font-display text-3xl leading-tight font-medium sm:text-4xl">
              {e.university}
            </h3>
            <dl className="mt-8 divide-y divide-border">
              {rows.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-[0.72rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-right font-display text-xl">{value || <ToAdd />}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section id="career" className="py-24 lg:py-32">
      <div className={`${shell} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <SectionHeading index="03" eyebrow="Career Objective" title="Where I Want to Go" />
        <div className="reveal">
          <div className="space-y-6 border-l border-rose pl-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p className="font-display text-2xl leading-snug text-foreground sm:text-3xl">
              I am currently seeking an opportunity to enter the professional world, gain practical
              experience, develop my abilities, and contribute positively to an organization.
            </p>
            <p>
              I am interested in working in an environment that encourages learning, professional
              development, collaboration, and long-term career growth.
            </p>
            <p>
              My long-term ambition is to achieve financial independence, establish a rewarding
              career, and create opportunities to explore the world.
            </p>
          </div>
          <Button asChild size="xl" className="mt-10">
            <a href="#contact">
              Let's Discuss Opportunities <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="bg-secondary/50 py-24 lg:py-32">
      <div className={shell}>
        <SectionHeading
          index="04"
          eyebrow="Skills & Development"
          title="What I Bring to the Table"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <article
              key={group.title}
              className="reveal rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="font-display text-lg text-rose-deep italic">0{i + 1}</p>
              <h3 className="mt-2 font-display text-3xl font-medium">{group.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.length > 0
                  ? group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-secondary px-4 py-1.5 text-sm text-secondary-foreground"
                      >
                        {item}
                      </li>
                    ))
                  : group.toAdd.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-taupe/70 px-4 py-1.5 text-sm text-muted-foreground"
                      >
                        <Plus className="size-3" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
              </ul>
              {group.items.length === 0 ? (
                <p className="mt-6 text-sm text-muted-foreground italic">
                  Details to be added soon.
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group reveal flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
      {project.image ? (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="aspect-[4/3]" style={{ backgroundImage: "var(--gradient-champagne)" }} />
      )}
      <div className="flex flex-1 flex-col p-8">
        <h3 className="font-display text-3xl font-medium">{project.title}</h3>
        <p className="mt-3 text-muted-foreground">{project.description}</p>
        <dl className="mt-6 space-y-3 text-sm">
          <div>
            <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-rose-deep">
              My contribution
            </dt>
            <dd className="mt-1">{project.contribution}</dd>
          </div>
          <div>
            <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-rose-deep">Outcome</dt>
            <dd className="mt-1">{project.outcome}</dd>
          </div>
        </dl>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <li key={tool} className="rounded-full bg-secondary px-3 py-1 text-xs">
              {tool}
            </li>
          ))}
        </ul>
        {project.url ? (
          <Button asChild variant="outline" className="mt-8 self-start rounded-full">
            <a href={project.url} target="_blank" rel="noreferrer">
              View Project <ArrowUpRight />
            </a>
          </Button>
        ) : null}
      </div>
    </article>
  );
}

export function Work() {
  const empty = projects.length === 0 && experiences.length === 0;
  return (
    <section id="work" className="py-24 lg:py-32">
      <div className={shell}>
        <SectionHeading index="05" eyebrow="Projects & Experience" title="My Work & Experiences" />

        {empty ? (
          <div className="reveal mt-14 rounded-3xl border border-dashed border-taupe/60 bg-card px-8 py-16 text-center sm:px-16 sm:py-20">
            <p className="mx-auto max-w-2xl font-display text-3xl leading-snug sm:text-4xl">
              This chapter is just beginning.
            </p>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
              I am at the start of my professional journey. Projects and experiences will be shared
              here as I take on new opportunities.
            </p>
            <Button asChild size="xl" variant="outline" className="mt-9 border-foreground/25 bg-transparent">
              <a href="#contact">Offer an Opportunity</a>
            </Button>
          </div>
        ) : null}

        {projects.length > 0 ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        ) : null}

        {experiences.length > 0 ? (
          <div className="mt-16">
            <h3 className="font-display text-3xl font-medium">Experience</h3>
            <ol className="mt-8 space-y-6">
              {experiences.map((x) => (
                <li
                  key={`${x.organization}-${x.title}`}
                  className="reveal rounded-3xl border border-border bg-card p-8"
                >
                  <p className="text-[0.72rem] uppercase tracking-[0.2em] text-rose-deep">
                    {x.duration}
                  </p>
                  <h4 className="mt-2 font-display text-2xl font-medium">
                    {x.title} · {x.organization}
                  </h4>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-muted-foreground">
                    {[...x.responsibilities, ...x.contributions].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}

const interests = [
  {
    icon: Compass,
    title: "Travel & Exploration",
    text: "I love traveling, discovering new places, experiencing different cultures, and exploring the world. Traveling represents freedom, inspiration, and personal growth.",
    image: travel.url,
    alt: "A leather suitcase and a folded map on a sunlit terrace above the coast",
  },
  {
    icon: ShoppingBag,
    title: "Shopping & Lifestyle",
    text: "I enjoy shopping, exploring fashion, discovering new products, and experiencing different lifestyle trends.",
    image: lifestyle.url,
    alt: "Cream shopping bags, a folded camel coat and sunglasses in a softly lit boutique",
  },
];

export function Interests() {
  return (
    <section id="interests" className="bg-muted/60 py-24 lg:py-32">
      <div className={shell}>
        <SectionHeading
          index="06"
          eyebrow="Personal Interests"
          title="Beyond My Professional Life"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {interests.map((item, i) => (
            <article
              key={item.title}
              className={`group reveal ${i === 1 ? "md:mt-16" : ""}`}
            >
              <div className="overflow-hidden rounded-3xl shadow-soft">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={1152}
                  height={1440}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-7 flex items-start gap-4">
                <item.icon className="mt-1.5 size-5 shrink-0 text-rose-deep" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-3xl font-medium">{item.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const dreams = [
  "Building a successful and rewarding professional career.",
  "Achieving financial independence.",
  "Developing multiple opportunities for income and growth.",
  "Traveling around the world.",
  "Exploring different countries and cultures.",
  "Creating a balanced, independent, and fulfilling life.",
];

export function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden bg-ink py-24 text-ink-foreground lg:py-36">
      <img
        src={vision.url}
        alt=""
        width={1792}
        height={1008}
        loading="lazy"
        className="absolute inset-0 size-full object-cover opacity-45"
      />
      <div className={`${shell} relative`}>
        <SectionHeading
          index="07"
          eyebrow="Future Vision"
          title="A Vision Beyond Boundaries"
          tone="dark"
        />
        <p className="reveal mt-12 max-w-4xl font-display text-5xl leading-[1.05] italic sm:text-6xl lg:text-7xl">
          Dream Big. <span className="text-rose">Build Independently.</span> Explore Fearlessly.
        </p>
        <ol className="mt-16 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {dreams.map((dream, i) => (
            <li key={dream} className="reveal border-t border-ink-foreground/20 py-7">
              <span className="font-display text-xl text-rose italic">0{i + 1}</span>
              <p className="mt-2 text-lg leading-relaxed text-ink-foreground/90">{dream}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
