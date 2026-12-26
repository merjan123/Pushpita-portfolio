import { Download, Eye } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { experiences, profile, projects, skillGroups } from "@/content/profile";

import { SectionHeading, ToAdd } from "./SectionHeading";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border py-5">
      <h4 className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-rose-deep">
        {title}
      </h4>
      <div className="mt-2 text-sm leading-relaxed">{children}</div>
    </section>
  );
}

function ResumeSheet() {
  const e = profile.education;
  const skills = skillGroups.flatMap((g) => g.items);
  return (
    <div className="rounded-2xl border border-border bg-card p-7 sm:p-10">
      <p className="font-display text-4xl font-medium">{profile.fullName || profile.name}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        {profile.location} · {profile.email}
        {profile.phone ? ` · ${profile.phone}` : ""}
      </p>
      <div className="mt-6">
        <Block title="Professional Summary">
          A graduate from IUB, based in Gazipur, Bangladesh, seeking an opportunity to enter the
          professional world, gain practical experience, and contribute positively to an
          organization.
        </Block>
        <Block title="Education">
          <p className="font-display text-lg">{e.university}</p>
          <p>
            {e.status} · CGPA {e.cgpa}
          </p>
          <p>
            {[e.degree, e.major, e.graduationYear].filter(Boolean).join(" · ") || (
              <ToAdd>Degree, major and graduation year to be added</ToAdd>
            )}
          </p>
        </Block>
        <Block title="Skills">{skills.length ? skills.join(" · ") : <ToAdd />}</Block>
        <Block title="Projects">
          {projects.length ? projects.map((p) => p.title).join(" · ") : <ToAdd />}
        </Block>
        <Block title="Experience">
          {experiences.length ? (
            experiences.map((x) => `${x.title}, ${x.organization}`).join(" · ")
          ) : (
            <ToAdd />
          )}
        </Block>
        <Block title="Certifications">
          {profile.certifications.length ? profile.certifications.join(" · ") : <ToAdd />}
        </Block>
        <Block title="Languages">
          {profile.languages.length ? profile.languages.join(" · ") : <ToAdd />}
        </Block>
      </div>
    </div>
  );
}

export function Resume() {
  return (
    <section id="resume" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <SectionHeading index="08" eyebrow="Resume / CV" title="Let's Take the Next Step" />
          <p className="reveal mt-7 max-w-md leading-relaxed text-muted-foreground sm:text-lg">
            A concise overview of my education and profile, ready to download or preview.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <Button asChild size="xl">
              <a href={profile.resumeFile} download>
                Download My CV <Download />
              </a>
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="xl" variant="outline" className="border-foreground/25 bg-transparent">
                  Preview Resume <Eye />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl font-medium">
                    Resume preview
                  </DialogTitle>
                  <DialogDescription>A summary of Merjan Rahman's resume.</DialogDescription>
                </DialogHeader>
                <ResumeSheet />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="reveal relative">
          <div
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-secondary"
            aria-hidden="true"
          />
          <div className="relative shadow-soft">
            <ResumeSheet />
          </div>
        </div>
      </div>
    </section>
  );
}
