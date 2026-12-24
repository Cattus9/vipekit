import { ArrowUpRight, Plus } from "lucide-react";
import { SkillPreview } from "@/components/skill-preview";
import "@fontsource/instrument-serif/latin-400-italic.css";
import Image from "next/image";
import Link from "next/link";
import { CollectionCta } from "@/components/collection-cta";
import { FooterLandscape, HeroLandscape } from "@/components/hero-landscape";
import { SkillInstallCommand } from "@/components/skill-install-command";
import { CatalogShowcase } from "@/components/catalog-showcase";
import { collectionCategories, collectionLinks, type CollectionLink } from "@/lib/collection";
import collectionThumbnails from "@/lib/collection-thumbnails.json";
import { spireSkillId, vipekitRepository } from "@/lib/vipekit-repo";

const featuredThumbnails: Readonly<Record<string, string>> = collectionThumbnails;

export const metadata = {
  title: { absolute: "Vipekit — Frontend design skill for React" },
  description: "Give your coding agent a curated React component catalog and practical guidance on layout, motion, and accessibility.",
};

const footerGroups = [
  {
    title: "Collection",
    links: [
      { href: "/collection", label: "All links" },
      { href: "/collection?category=components", label: collectionCategories.components },
      { href: "/collection?category=motion", label: collectionCategories.motion },
      { href: "/collection?category=icons", label: collectionCategories.icons },
      { href: "/collection?category=tools", label: collectionCategories.tools },
    ],
  },
  {
    title: "Discover",
    links: [
      { href: "/collection?category=design", label: collectionCategories.design },
      { href: "/collection?category=agents", label: collectionCategories.agents },
      { href: "/collection?category=type", label: collectionCategories.type },
      { href: "/collection?category=learning", label: collectionCategories.learning },
    ],
  },
  {
    title: "Build",
    links: [
      { href: "#get-started", label: "Get started" },
      { href: "/docs", label: "Docs" },
      { href: "/showcase", label: "Showcase" },
    ],
  },
  {
    title: "Vipekit",
    links: [
      { href: "/", label: "Home" },
      { href: "/collection?category=featured", label: "Featured" },
      { href: "/collection?category=honorable", label: "Honorable" },
    ],
  },
] as const;

export default function HomePage() {
  const featured = collectionLinks.filter((link) => link.featured).slice(0, 4);
  const skillRepository = process.env.VIPEKIT_SKILL_REPOSITORY?.trim() || vipekitRepository;
  const skillInstallCommand = skillRepository && /^[\w-]+\/[\w.-]+$/.test(skillRepository)
    ? `npx skills add ${skillRepository} --skill ${spireSkillId}`
    : undefined;

  return (
    <>
      <main className="home">
        <section className="landing-hero relative isolate grid place-items-center px-4 text-center sm:px-6" aria-labelledby="home-heading">
          <div className="hero-content relative z-10 flex w-full max-w-hero-copy min-w-0 flex-col items-center">
            <Ornament />
            <h1 id="home-heading" className="hero-scroll-title font-normal">
              Give your agent <em>an eye for design.</em>
            </h1>
            <p className="hero-lead text-balance leading-relaxed">
              Spire is Vipekit’s frontend skill for choosing React components, planning layouts, and fine-tuning motion.
            </p>
            <div className="hero-actions flex w-full flex-col items-center justify-center gap-3 lg:flex-row">
              <SkillInstallCommand command={skillInstallCommand} />
              <CollectionCta />
            </div>
          </div>
          <HeroLandscape />
        </section>

        {skillInstallCommand && (
          <section className="wrap landing-preview relative z-10 mx-auto -mt-14 max-w-landing px-4 sm:-mt-20 sm:px-6" aria-label="Vipekit walkthrough">
            <SkillPreview command={skillInstallCommand} />
          </section>
        )}

        <section className="home-catalog mx-auto max-w-landing px-4 sm:px-6" aria-labelledby="catalog-heading">
          <Ornament />
          <h2 id="catalog-heading" className="text-center text-section">Try the <em>components.</em></h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-balance text-muted-foreground">
            Drag the divider, inspect a trend, or tap an icon. These are the React components your agent can pick from the catalog.
          </p>
          <CatalogShowcase />
        </section>

        <section className="home-library mx-auto max-w-landing px-4 sm:px-6" aria-labelledby="featured-heading">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="grid max-w-xl gap-3">
              <h2 id="featured-heading" className="text-section">Inside the collection</h2>
              <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">Explore the libraries, tools, and design references behind Vipekit.</p>
            </div>
            <CollectionCta />
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featured.map((link) => <FeaturedLink key={link.href} link={link} />)}
          </ul>
        </section>
        <section id="get-started" aria-labelledby="setup-heading" className="mx-auto grid max-w-landing scroll-mt-24 gap-6 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2">
          <h2 id="setup-heading" className="text-section">Using Vipekit</h2>
          <div>
            {[
              ["Where do I install the skill?", "Copy the command at the top of this page and run it in your project folder. Choose your coding agent when the installer asks."],
              ["What should I ask my agent?", `Try “Use ${spireSkillId} to build a café landing page with a menu and opening hours.” Give your agent the details and photos you want to use.`],
              ["How was the café demo made?", "The walkthrough simulates an agent session. The café is an interactive React example with an expanding arrow button from beUI and a menu icon from Arc UI."],
              ["How does it pick components?", "The skill matches each task to a shortlist from its catalog. Your agent checks the component’s props, dependencies, and fit with your design before integrating it."],
            ].map(([question, answer]) => (
              <details key={question} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-sm text-sm font-medium sm:text-base">
                  {question}
                  <Plus className="size-4 shrink-0 text-muted-foreground group-open:rotate-45 motion-safe:transition-transform" aria-hidden="true" />
                </summary>
                <p className="pb-5 pr-6 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="landing-footer relative isolate flex flex-col justify-end">
        <FooterLandscape />
        <div className="relative z-10 mx-auto grid w-full max-w-landing gap-5 px-4 pt-20 pb-12 sm:gap-7 sm:px-6 sm:pt-24 sm:pb-24">
          <Link href="/" className="inline-flex w-fit items-center gap-2 rounded-sm font-display text-lg font-medium tracking-tight">
            <Image src="/images/falconIc.png" alt="" width={24} height={24} className="size-6 object-contain" />
            Vipekit
          </Link>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-8">
            {footerGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="mb-1 text-sm font-medium">{title}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-11 items-center rounded-sm text-nav text-foreground/85 hover:text-foreground">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}

function FeaturedLink({ link }: { link: CollectionLink }) {
  const domain = new URL(link.href).hostname.replace(/^www\./, "");
  const thumbnail = featuredThumbnails[link.href];

  return (
    <li className="min-w-0">
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-clip rounded-lg border bg-card text-card-foreground hover:border-ring">
        <div aria-hidden="true" data-category={link.category} className="collection-cover isolate flex aspect-video items-end overflow-clip">
          {thumbnail ? (
            <img src={thumbnail} alt="" loading="lazy" decoding="async" className="relative size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-103" />
          ) : (
            <span className="relative p-5 font-display text-3xl font-medium tracking-tight">{link.mark || link.name}</span>
          )}
        </div>
        <div className="grid flex-1 gap-2 p-3 sm:gap-4 sm:p-5">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="grid min-w-0 gap-1">
              <h3 className="font-display text-base font-medium tracking-tight sm:text-lg">{link.name}</h3>
              <p className="break-all text-xs text-muted-foreground">{domain}</p>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
          </div>
          <p className="sr-only text-sm leading-relaxed text-muted-foreground sm:not-sr-only">{link.description}</p>
        </div>
      </a>
    </li>
  );
}

function Ornament() {
  return (
    <svg className="home-ornament" aria-hidden="true" viewBox="0 0 220 40" fill="none">
      <path d="M110 1C111 14 115 19 125 20C115 21 111 26 110 39C109 26 105 21 95 20C105 19 109 14 110 1Z" fill="currentColor" />
      <path d="M110 12L113 20L110 28L107 20Z" fill="var(--background)" />
      {[false, true].map((flip) => (
        <g key={String(flip)} transform={flip ? "translate(220 0) scale(-1 1)" : undefined}>
          <path stroke="currentColor" d="M8 20H81M90 20Q99 19 103 10M90 20Q99 21 103 30M60 20C82 20 78 10 90 15M60 20C82 20 78 30 90 25" />
          <path fill="currentColor" d="M0 20L7 19L14 20L7 21ZM82 20L86 16L90 20L86 24Z" />
        </g>
      ))}
    </svg>
  );
}
