import { Fragment } from "react";

/** Splits a heading into words that slide up one after another (see .words in globals.css). */
export default function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="words">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ transitionDelay: `${delay + i * 40}ms`, animationDelay: `${delay + i * 40}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
