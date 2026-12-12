"use client";

import { useLayoutEffect, useRef } from "react";

// Elements that are "drawn" rather than written: revealed when the writing reaches them.
const DRAWN = ".brush-t, .brush-b, svg, .border, .print, .sticker";
// Roughly 1ms per character, kept between 0.7s and 2.2s whatever the page length.
const MS_PER_CHAR = 0.9;
const MIN_MS = 700;
const MAX_MS = 2200;

/**
 * Page transition: the page's text is written out in reading order. A CSS Custom Highlight
 * makes everything after the current "pencil" position transparent, and that position moves
 * forward through the text each frame. No DOM is rewritten, so React's tree is untouched.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const supported = typeof CSS !== "undefined" && "highlights" in CSS;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!supported || reduced) {
      root.classList.remove("unwritten");
      return;
    }

    const texts: { node: Text; start: number }[] = [];
    const marks: { el: Element; at: number }[] = [];
    let total = 0;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node instanceof Text) {
        if (!node.data.trim()) continue;
        texts.push({ node, start: total });
        total += node.length;
      } else if (node instanceof Element && node.matches(DRAWN)) {
        node.classList.add("undrawn");
        marks.push({ el: node, at: total });
      }
    }

    const range = document.createRange();
    range.setStart(root, 0);
    range.setEnd(root, root.childNodes.length);
    CSS.highlights.set("unwritten", new Highlight(range));
    root.classList.remove("unwritten");

    const duration = Math.min(MAX_MS, Math.max(MIN_MS, total * MS_PER_CHAR));
    const start = performance.now();
    let textIndex = 0;
    let markIndex = 0;
    let frame = 0;

    const step = (now: number) => {
      // rAF's timestamp is the frame's start time, which can be slightly before `start`.
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      const pos = total * progress;
      while (markIndex < marks.length && marks[markIndex].at <= pos) {
        marks[markIndex++].el.classList.remove("undrawn");
      }
      while (textIndex < texts.length - 1 && texts[textIndex + 1].start <= pos) textIndex++;
      const current = texts[textIndex];
      if (current) {
        const offset = Math.floor(pos - current.start);
        range.setStart(current.node, Math.max(0, Math.min(current.node.length, offset)));
      }
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        CSS.highlights.delete("unwritten");
        marks.forEach(({ el }) => el.classList.remove("undrawn"));
      }
    };
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      CSS.highlights.delete("unwritten");
      marks.forEach(({ el }) => el.classList.remove("undrawn"));
    };
  }, []);

  return (
    <div ref={ref} className="unwritten">
      {children}
    </div>
  );
}
