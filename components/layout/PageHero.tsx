import { NeuralCanvas } from "@/components/animations/NeuralCanvas";
import { TextReveal } from "@/components/animations/TextReveal";
import { BuildJourney } from "@/components/sections/BuildJourney";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PageHero({
  title,
  text,
  crumbs,
  children,
  visual,
}: {
  title: string;
  text: string;
  crumbs: { name: string; href: string }[];
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  // Every page under the Solutions, Industries and Resources menus shows the build journey.
  const inMenu = /^\/(solutions|industries|resources)/.test(crumbs[0]?.href ?? "");
  const last = crumbs[crumbs.length - 1];

  return (
    <>
    <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(70%_90%_at_85%_10%,var(--c-hero-glow)_0%,transparent_70%)]">
      <NeuralCanvas density={visual ? 0.45 : 0.75} className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(100deg,transparent_35%,black)]" />
      <div className={`shell relative grid items-center gap-10 py-14 md:py-20 ${visual ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
        <div className="max-w-3xl">
          <Breadcrumbs items={crumbs} />
          <h1 className="h-display mt-6 !text-[clamp(2.2rem,4.6vw,3.6rem)]">
            <TextReveal text={title} immediate />
          </h1>
          <p className="lead mt-5 max-w-2xl">{text}</p>
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
        {visual && <div className="h-[320px] sm:h-[400px] lg:h-[460px]">{visual}</div>}
      </div>
    </section>
    {inMenu && <BuildJourney key={last.href} slug={last.href.split("/").pop() ?? ""} name={crumbs[0].href === "/resources" ? "your business" : last.name} />}
    </>
  );
}
