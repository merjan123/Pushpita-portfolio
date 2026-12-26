import { ArrowDown, Download, MapPin } from "lucide-react";
import type { CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pt-14 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-10 lg:pt-24 lg:pb-32">
        <div>
          <p
            className="hero-rise inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted-foreground"
            style={delay("0s")}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-rose-deep" />
            </span>
            Open to New Career Opportunities
          </p>

          <h1
            className="hero-rise mt-8 font-display text-6xl leading-[0.98] font-medium sm:text-7xl lg:text-[6.5rem]"
            style={delay("0.1s")}
          >
            Hello, I'm <em className="text-rose-deep">Merjan Rahman.</em>
          </h1>

          <p
            className="hero-rise mt-7 max-w-xl font-display text-2xl leading-snug text-foreground/85 italic sm:text-3xl"
            style={delay("0.2s")}
          >
            An Ambitious Graduate. A Curious Mind. A Future Full of Possibilities.
          </p>

          <p
            className="hero-rise mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={delay("0.3s")}
          >
            I am a graduate from IUB, based in Gazipur, Bangladesh. I am currently exploring
            professional opportunities where I can learn, grow, contribute, and build a meaningful
            career. I believe in continuous development, discovering new experiences, and creating
            a future full of possibilities.
          </p>

          <div className="hero-rise mt-10 flex flex-wrap gap-4" style={delay("0.4s")}>
            <Button asChild size="xl">
              <a href="#work">
                Explore My Portfolio <ArrowDown />
              </a>
            </Button>
            <Button asChild size="xl" variant="outline" className="border-foreground/25 bg-transparent">
              <a href={profile.resumeFile} download>
                Download My Resume <Download />
              </a>
            </Button>
          </div>
        </div>

        <div className="hero-rise relative mx-auto w-full max-w-sm lg:max-w-none" style={delay("0.3s")}>
          <div
            className="absolute -top-5 -right-5 bottom-10 left-8 rounded-t-full border border-rose/70"
            aria-hidden="true"
          />
          <div
            role="img"
            aria-label="Portrait of Merjan Rahman"
            className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-full shadow-soft"
            style={{ backgroundImage: "var(--gradient-champagne)" }}
          >
            <img
              src="/assets/portrait.jpg"
              alt="Merjan Rahman portrait"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute inset-4 rounded-t-full border border-background/50" />
          </div>
          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft sm:-left-8">
            <MapPin className="size-4 text-rose-deep" aria-hidden="true" />
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
                Based in
              </p>
              <p className="font-display text-lg leading-tight">{profile.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
