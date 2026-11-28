import { SeedDivider } from "@/components/ui/SeedDivider";

interface EssencePillarsProps {
  title: string;
  manifesto: string;
}

export function EssencePillars({ title, manifesto }: EssencePillarsProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
          {title}
        </p>
        <h2 className="mt-4 font-serif text-3xl leading-snug text-brand-forest md:text-4xl">
          {manifesto}
        </h2>
      </div>

      <SeedDivider className="mt-12 mb-0" />
    </section>
  );
}
