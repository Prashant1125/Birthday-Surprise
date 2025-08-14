export function HeadlineSection() {
  const lines = [
    "A small surprise",
    "gift 🎁 by",
    "sakha",
    "for its",
    "beautiful",
    "Sakhii 🍫",
  ];
  const fullText = lines.join(" ");
  let charIndex = 0;

  return (
    <div className="text-4xl md:text-5xl font-black text-center glow" aria-label={fullText}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="waving-text block mb-4">
          {Array.from(line).map((char, index) => (
            <span key={index} style={{ '--i': charIndex++ } as React.CSSProperties}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
