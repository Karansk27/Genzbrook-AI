import { NeuralCanvas } from "@/components/animations/NeuralCanvas";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Localized } from "@/components/i18n/language";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteSettings } from "@/types/content";

export function About({ settings }: { settings: SiteSettings }) {
  const items = [
    ["Who we are", settings.whoWeAre],
    ["What we build", settings.whatWeBuild],
    ["Our vision", settings.vision],
    ["Our mission", settings.mission],
    ["Our approach", settings.approach],
  ];
  return (
    <section className="section relative overflow-hidden bg-soft">
      <NeuralCanvas density={0.55} className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(90deg,black,transparent_55%)]" />
      <div className="shell relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading titleKey="home.about.title" textKey="home.about.text" />
          <div className="mt-8">
            <ButtonLink href="/company" variant="secondary"><Localized k="home.about.cta" /></ButtonLink>
          </div>
        </div>
        <div className="relative space-y-4 pl-9">
          <div aria-hidden="true" className="absolute bottom-8 left-[0.6rem] top-8 w-px bg-gradient-to-b from-blue via-teal to-transparent" />
          {items.map(([term, text], i) => (
            <Reveal key={term} delay={i * 0.05}>
              <div className="surface relative p-6">
                <span aria-hidden="true" className="absolute -left-[2.05rem] top-7 size-3.5 rounded-full border-[3px] border-blue bg-surface" />
                <h3 className="h-card">{term}</h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-ink">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
