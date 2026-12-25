"use client";

import katex from "katex";

interface MathTextProps {
  text: string;
  block?: boolean;
}

export function FormulaBlock({ tex }: { tex: string }) {
  const html = katex.renderToString(tex, {
    displayMode: true,
    throwOnError: false,
  });
  return (
    <div
      className="overflow-x-auto py-1"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathText({ text }: MathTextProps) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span>
      {parts.map((part, idx) => {
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          const expr = part.slice(1, -1);
          const html = katex.renderToString(expr, {
            displayMode: false,
            throwOnError: false,
          });
          return (
            <span key={idx} dangerouslySetInnerHTML={{ __html: html }} />
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}