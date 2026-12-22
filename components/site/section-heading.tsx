type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const TitleTag = as;

  return (
    <div className={`mb-12 max-w-3xl space-y-3 ${alignment}`}>
      {eyebrow ? (
        <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-secondary"><span aria-hidden className="h-0.5 w-10 rounded bg-accent" />{eyebrow}</p>
      ) : null}
      <TitleTag className="font-display text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[1.02] leading-tight text-foreground">
        {title}
      </TitleTag>
      {description ? <p className="text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  );
}
