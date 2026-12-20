import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Braces, Layers3, Library, PanelsTopLeft, Sparkles, Type } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CollectionCta } from "@/components/collection-cta";
import { FooterLandscape, HeroLandscape } from "@/components/hero-landscape";
import { SkillInstallCommand } from "@/components/skill-install-command";
import { Button } from "@/components/ui/button";
import { Safari } from "@/components/ui/safari";
import { collectionCategories, collectionLinks, type CollectionLink } from "@/lib/collection";
import collectionThumbnails from "@/lib/collection-thumbnails.json";

const featuredThumbnails: Readonly<Record<string, string>> = collectionThumbnails;

const categories = [
  { id: "design", icon: PanelsTopLeft },
  { id: "components", icon: Layers3 },
  { id: "agents", icon: Sparkles },
  { id: "type", icon: Type },
  { id: "learning", icon: BookOpen },
] as const;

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
    title: "Build",
    links: [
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
  const skillRepository = process.env.VIPEKIT_SKILL_REPOSITORY?.trim() || "Cattus9/vipekit-ext";
  const skillInstallCommand = skillRepository && /^[\w-]+\/[\w.-]+$/.test(skillRepository)
    ? `npx skills add ${skillRepository} --skill vipekit-frontend`
    : undefined;

  return (
    <>
      <main>
        <section className="landing-hero relative isolate grid place-items-center px-4 py-20 text-center sm:px-6" aria-labelledby="home-heading">
          <div className="relative z-10 flex max-w-hero-copy flex-col items-center gap-6">
            <h1 id="home-heading" className="hero-scroll-title text-hero font-normal">Good finds for your next project.</h1>
            <p className="max-w-hero-lead text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              A place for useful tools, inspiring interfaces, and ideas worth keeping.
            </p>
            <CollectionCta />
          </div>
          <HeroLandscape />
        </section>

        <section className="wrap landing-preview relative z-10 mx-auto -mt-14 max-w-landing px-4 pb-20 sm:-mt-20 sm:px-6 sm:pb-28" aria-labelledby="featured-heading">
          <Safari>
            <div className="p-4 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5">
                <div className="grid max-w-xl gap-2">
                  <h2 id="featured-heading" className="text-collection-title font-normal">A little less searching. A little more making.</h2>
                  <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">A growing collection of things found across the web, kept together for whatever you&apos;re building next.</p>
                </div>
                <Button asChild variant="ghost" className="px-3">
                  <Link href="/collection">Explore all links <ArrowRight aria-hidden="true" /></Link>
                </Button>
              </div>
              <ul className="grid grid-cols-2 gap-3 pt-5 sm:gap-4 lg:grid-cols-4">
                {featured.map((link) => <FeaturedLink key={link.href} link={link} />)}
              </ul>
            </div>
          </Safari>
        </section>

        <section className="border-y bg-card" aria-labelledby="browse-heading">
          <div className="mx-auto grid max-w-landing gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col items-start gap-5">
              <Library className="size-6 text-muted-foreground" aria-hidden="true" />
              <h2 id="browse-heading" className="text-section font-normal">Follow your curiosity.</h2>
              <p className="max-w-md leading-relaxed text-muted-foreground">From interface details to tools for working with agents, there&apos;s more than one way into the collection.</p>
              <Button asChild variant="outline" className="mt-2 min-h-10 px-4">
                <Link href="/collection">Browse the collection <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <SkillInstallCommand command={skillInstallCommand} />
            </div>
            <ul className="border-t">
              {categories.map(({ id, icon: Icon }) => (
                <li key={id} className="border-b">
                  <Link href={`/collection?category=${id}`} className="group flex min-h-14 items-center gap-4 rounded-sm px-2 hover:bg-accent hover:text-accent-foreground">
                    <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                    <span className="flex-1 text-sm">{collectionCategories[id]}</span>
                    <ArrowRight className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-landing px-4 py-20 sm:px-6 sm:py-28" aria-labelledby="next-heading">
          <div className="grid gap-6 border-b pb-8 md:grid-cols-2 md:gap-16">
            <h2 id="next-heading" className="text-section font-normal">More ways to make<br />something with a find.</h2>
            <p className="max-w-md self-end leading-relaxed text-muted-foreground">Vipekit starts with a collection. Over time, the things found here can become practical guides and experiments.</p>
          </div>
          <div className="grid md:grid-cols-2">
            <ComingSoon href="/docs" icon={Braces} title="Docs" description="Prompts and skills that bring useful tools together for your agent." />
            <ComingSoon href="/showcase" icon={Layers3} title="Showcase" description="Experiments and ideas made while exploring the web." />
          </div>
        </section>

        <section className="mx-auto max-w-landing px-4 pb-20 sm:px-6 sm:pb-28" aria-labelledby="closing-heading">
          <div className="flex flex-wrap items-end justify-between gap-8 border-t pt-10">
            <div className="grid max-w-xl gap-4">
              <ArrowDown className="size-5 text-muted-foreground" aria-hidden="true" />
              <h2 id="closing-heading" className="text-section font-normal">Something good is waiting to be found.</h2>
              <p className="leading-relaxed text-muted-foreground">Start with a link. See where it takes you.</p>
            </div>
            <CollectionCta />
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
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-8">
            {footerGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="mb-1 text-sm font-medium">{title}</h2>
                <ul>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex min-h-8 items-center rounded-sm text-nav text-foreground/85 hover:text-foreground">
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
      <a href={link.href} className="group flex h-full flex-col overflow-clip rounded-lg border bg-card text-card-foreground hover:border-ring">
        <div aria-hidden="true" data-category={link.category} className="collection-cover isolate flex aspect-video items-end">
          {thumbnail ? (
            <img src={thumbnail} alt="" loading="lazy" decoding="async" className="relative size-full object-cover" />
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
          <p className="self-end text-xs text-muted-foreground">{collectionCategories[link.category]}</p>
        </div>
      </a>
    </li>
  );
}

function ComingSoon({ href, icon: Icon, title, description }: { href: string; icon: typeof Braces; title: string; description: string }) {
  return (
    <Link href={href} className="group grid gap-6 border-b py-8 hover:text-foreground md:border-b-0 md:py-10 md:first:border-r md:first:pr-10 md:last:pl-10">
      <div className="flex items-center justify-between gap-4">
        <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
        <span className="text-xs text-muted-foreground">Coming soon</span>
      </div>
      <div className="grid gap-2">
        <h3 className="font-display text-2xl font-normal tracking-tight">{title}</h3>
        <p className="max-w-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">Learn more <ArrowRight className="size-4" aria-hidden="true" /></span>
    </Link>
  );
}
