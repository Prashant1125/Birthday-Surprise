export function HeadlineSection() {
  const text = "A small surprise by Sakha for a beautiful Sakhii";

  return (
    <h1 className="text-4xl md:text-5xl font-black text-center text-primary-foreground glow waving-text" aria-label={text}>
      {Array.from(text).map((char, index) => (
        <span key={index} style={{'--i': index} as React.CSSProperties}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </h1>
  );
}
