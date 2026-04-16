interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlightedWord?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlightedWord,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  // Replace the highlighted word with a gold version
  const renderTitle = () => {
    if (!highlightedWord) return title;
    return title.split(highlightedWord).map((part, i, arr) => (
      <span key={i}>
        {part}
        {i < arr.length - 1 && (
          <span className="text-gradient-gold">{highlightedWord}</span>
        )}
      </span>
    ));
  };

  return (
    <div className={`mb-12 ${centered ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <p className="text-gold text-xs font-semibold tracking-[0.4em] uppercase mb-4">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-4xl sm:text-5xl font-bold mb-4 leading-tight ${
          light ? "text-white" : "text-white"
        }`}
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {renderTitle()}
      </h2>
      <div className={`gold-divider mb-6 ${centered ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
