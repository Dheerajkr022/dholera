interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${
          align === "center" ? "justify-center" : ""
        } ${isDark ? "text-sand" : "text-forest"}`}
      >
        <span
          className={`inline-block h-px w-6 ${isDark ? "bg-sand" : "bg-forest"}`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </p>

      <h2
        className={`mt-4 font-serif text-3xl font-normal leading-[1.14] tracking-tight sm:text-4xl lg:text-[44px] ${
          isDark ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isDark ? "text-cream/80" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
