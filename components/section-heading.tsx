import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("fade-up max-w-2xl", className)}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)] uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl leading-tight tracking-tight text-[var(--brand-ink)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-[var(--brand-muted)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
