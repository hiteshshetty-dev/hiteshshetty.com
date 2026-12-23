import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  HiExclamation,
  HiInformationCircle,
  HiLightBulb,
} from "react-icons/hi";

type CalloutType = "note" | "tip" | "warning";

const variants: Record<
  CalloutType,
  { icon: IconType; label: string; box: string; accent: string }
> = {
  note: {
    icon: HiInformationCircle,
    label: "Note",
    box: "border-brand-steel bg-brand-steel/10",
    accent: "text-brand-steel-dark",
  },
  tip: {
    icon: HiLightBulb,
    label: "Tip",
    box: "border-brand-amber bg-brand-amber/15",
    accent: "text-brand-charcoal",
  },
  warning: {
    icon: HiExclamation,
    label: "Warning",
    box: "border-brand-rust bg-brand-rust/10",
    accent: "text-brand-rust",
  },
};

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

/**
 * Side note for blog posts. Available in every MDX post without an import:
 *
 *   <Callout type="tip" title="A quick aside">
 *     Markdown **works** in here.
 *   </Callout>
 */
export default function Callout({
  type = "note",
  title,
  children,
}: CalloutProps) {
  const { icon: Icon, label, box, accent } = variants[type];

  return (
    <aside
      aria-label={title ?? label}
      className={`not-prose my-8 rounded-r-lg border-l-4 px-5 py-4 text-brand-navy ${box}`}
    >
      <p className={`mb-2 flex items-center gap-2 font-semibold ${accent}`}>
        <Icon size={20} aria-hidden />
        <span>{title ?? label}</span>
      </p>
      <div className="space-y-3 leading-relaxed [&_a]:underline [&_code]:rounded [&_code]:bg-brand-navy/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm">
        {children}
      </div>
    </aside>
  );
}
