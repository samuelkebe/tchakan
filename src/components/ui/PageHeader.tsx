import { Annotation, BrushUnderline } from "./Brand";
import { cn } from "@/lib/format";

/** En-tête éditorial des pages intérieures. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  note,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  note?: string;
  className?: string;
}) {
  return (
    <header className={cn("container-x pb-10 pt-10 md:pb-14 md:pt-16", className)}>
      {eyebrow && <p className="eyebrow text-leaf">{eyebrow}</p>}
      <h1 className="brush-title relative mt-4 w-fit text-[3rem] text-ink sm:text-6xl lg:text-[5.5rem]">
        {title}
        <BrushUnderline className="absolute -bottom-3 left-0 h-3 w-2/3 text-sage md:h-4" />
      </h1>
      {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p>}
      {note && <Annotation className="mt-4 block text-leaf">{note}</Annotation>}
    </header>
  );
}
