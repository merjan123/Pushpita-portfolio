import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Resume } from "@/components/site/Resume";
import {
  About,
  Career,
  Education,
  Interests,
  Skills,
  Vision,
  Work,
} from "@/components/site/Sections";

const title = "Merjan Rahman | Personal Portfolio & Professional Profile";
const description =
  "Explore Merjan Rahman's professional portfolio, educational background, career aspirations, projects, and personal interests. A graduate from IUB based in Gazipur, Bangladesh, currently exploring career opportunities.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Merjan Rahman Portfolio, IUB Graduate, Graduate Portfolio Bangladesh, Personal Portfolio Bangladesh, Job Seeker Bangladesh, Professional Portfolio, Gazipur Bangladesh",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <div
        className="page-loader fixed inset-0 z-50 flex items-center justify-center bg-background"
        aria-hidden="true"
      >
        <span className="font-display text-7xl text-rose-deep italic">P</span>
      </div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Career />
        <Skills />
        <Work />
        <Interests />
        <Vision />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
