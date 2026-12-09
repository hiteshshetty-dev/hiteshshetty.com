"use client";

import { type ComponentPropsWithoutRef, useRef, useState } from "react";
import { HiCheck, HiClipboardCopy } from "react-icons/hi";
import { playSound } from "@/lib/sound";

/**
 * Code block for MDX posts: the highlighted <pre> from rehype-pretty-code,
 * plus a "Copy" button in the top-right corner.
 */
export default function CodeBlock({
  className,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const text = preRef.current?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setCopied(true);
      playSound("pop");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); leave the button as is.
    }
  };

  return (
    <div className="group relative my-6">
      <pre
        ref={preRef}
        className={`rounded-lg p-4 overflow-x-auto ${className ?? ""}`}
        {...props}
      />
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy code"}
        className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-md bg-brand-beige/10 px-2 py-1 text-xs font-medium text-brand-beige/80 opacity-100 backdrop-blur-sm transition hover:bg-brand-beige/20 hover:text-brand-beige focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        {copied ? <HiCheck size={14} /> : <HiClipboardCopy size={14} />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
