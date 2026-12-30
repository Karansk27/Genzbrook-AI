import { FlowLines } from "@/components/animations/FlowLines";
import { Localized, LocalizedOr } from "@/components/i18n/language";
import { HeroHeadline } from "@/components/hero/HeroHeadline";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import type { SiteSettings } from "@/types/content";

export function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <section id="hero" className="relative overflow-hidden bg-[radial-gradient(55%_70%_at_76%_42%,var(--c-hero-glow)_0%,transparent_70%)]">
      <div
        aria-hidden="true"
        className="grid-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(45%_55%_at_76%_45%,black,transparent)]"
      />
      <FlowLines className="absolute inset-x-0 bottom-0 h-44 opacity-70" />
      <div className="shell relative grid items-center gap-4 pb-16 pt-10 lg:min-h-[min(46rem,calc(100svh-4.75rem))] lg:grid-cols-[1fr_1.02fr] lg:py-8">
        <div className="relative z-10">
          <p className="tech-label mb-6 flex items-center gap-2.5 text-link">
            <span aria-hidden="true" className="pulse-node size-2 rounded-full bg-teal" />
            <Localized k="hero.eyebrow" />
          </p>
          <h1 className="h-display">
            <HeroHeadline fallback={settings.heroHeadline} />
          </h1>
          <p className="lead mt-6 max-w-[34rem]">
            <LocalizedOr k="hero.text" fallback={settings.heroText} />
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/solutions" size="lg"><Localized k="hero.explore" /></ButtonLink>
            <ButtonLink href="/book-a-call" size="lg" variant="secondary"><Localized k="hero.consult" /></ButtonLink>
          </div>
        </div>
        <div className="h-[22rem] sm:h-[30rem] lg:h-[40rem] lg:-mr-8">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
