export default function RichText({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/).filter(Boolean);

  function renderInline(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  }

  return (
    <div className="flex flex-col gap-6 text-[16px] sm:text-[17px] leading-[1.7] text-ink-muted">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink pt-4"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="font-sans text-xl font-semibold tracking-[-0.02em] text-ink pt-2"
            >
              {trimmed.slice(4)}
            </h3>
          );
        }
        if (trimmed.split("\n").every((line) => line.trim().startsWith("- "))) {
          const items = trimmed
            .split("\n")
            .map((l) => l.trim().replace(/^- /, ""));
          return (
            <ul key={idx} className="list-disc pl-6 flex flex-col gap-2.5">
              {items.map((item, i) => (
                <li key={i}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

