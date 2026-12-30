import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/content/site";

export function Why() {
  return (
    <section className="section bg-soft">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading titleKey="home.why.title" textKey="home.why.text" />
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {differentiators.map((d, i) => (
            <li key={d.title} className="border-t border-line py-6">
              <Reveal delay={(i % 2) * 0.08}>
                <h3 className="flex items-start gap-3 font-display font-bold">
                  <span aria-hidden="true" className="mt-1.5 size-2.5 shrink-0 rounded-full bg-teal ring-4 ring-teal/20" />
                  {d.title}
                </h3>
                <p className="mt-2 pl-[1.4rem] text-sm leading-7 text-ink">{d.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
