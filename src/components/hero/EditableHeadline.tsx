"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { HiPencil } from "react-icons/hi";

const MAX_LENGTH = 120;

interface EditableHeadlineProps {
  text: string;
  /** Shown above the headline, inside the same <h1>. */
  children?: ReactNode;
  /** Type size of the headline. */
  className: string;
}

/**
 * The headline, framed like a selected field in a visual editor. Visitors can
 * click it and type. The change lives in this tab only: nothing is stored or
 * sent, and a reload brings the original back.
 */
export default function EditableHeadline({
  text,
  children,
  className,
}: EditableHeadlineProps) {
  const field = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isChanged, setIsChanged] = useState(false);

  const start = () => {
    if (isEditing) return;
    // Focus inside the tap itself, or phones don't open the keyboard.
    flushSync(() => setIsEditing(true));
    const element = field.current;
    if (!element) return;
    // Browsers without "plaintext-only" ignore it.
    if (!element.isContentEditable) element.contentEditable = "true";
    // Keep the height, so the page doesn't jump while someone types.
    element.style.minHeight = `${element.offsetHeight}px`;
    element.focus();
    const selection = window.getSelection();
    selection?.selectAllChildren(element);
    selection?.collapseToEnd();
  };

  const restore = () => {
    if (field.current) field.current.textContent = text;
    setIsChanged(false);
  };

  const finish = () => {
    const typed = field.current?.textContent?.trim();
    if (!typed) restore();
    else setIsChanged(typed !== text);
    field.current?.style.removeProperty("min-height");
    setIsEditing(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Enter" && event.key !== "Escape") return;
    event.preventDefault();
    if (event.key === "Escape") restore();
    finish();
    button.current?.focus();
  };

  const onBeforeInput = (event: React.InputEvent<HTMLSpanElement>) => {
    const length = field.current?.textContent?.length ?? 0;
    const isReplacing = !window.getSelection()?.isCollapsed;
    if (event.data && !isReplacing && length >= MAX_LENGTH) {
      event.preventDefault();
    }
  };

  const tagButton = `inline-flex min-h-9 items-center gap-1.5 px-3 text-sm font-medium bg-brand-steel-dark text-white`;

  return (
    <div data-testid="hero-headline" className="text-brand-navy">
      <h1>
        {children}
        <span
          className={`relative -mx-2 block border-2 px-2 py-1 sm:-mx-3 sm:px-3 sm:py-2 border-brand-steel ${
            // The frame is the focus ring while typing.
            isEditing ? "outline-2 outline-brand-steel" : ""
          }`}
        >
          {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -right-1"].map(
            (corner) => (
              <span
                key={corner}
                aria-hidden
                className={`absolute size-2 border-2 border-brand-steel bg-white ${corner}`}
              />
            ),
          )}
          {/* A click is a shortcut for the button below, which also works from the keyboard. */}
          {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: The label is only set together with the textbox role. */}
          {/* biome-ignore lint/a11y/noStaticElementInteractions: It takes the textbox role while it is one. */}
          <span
            ref={field}
            data-testid="hero-headline-text"
            onClick={() => {
              // Leave a visitor who is selecting text alone.
              if (window.getSelection()?.isCollapsed) start();
            }}
            onKeyDown={isEditing ? onKeyDown : undefined}
            onBeforeInput={onBeforeInput}
            contentEditable={isEditing ? "plaintext-only" : undefined}
            suppressContentEditableWarning
            role={isEditing ? "textbox" : undefined}
            aria-label={isEditing ? "Headline" : undefined}
            className={`block cursor-text wrap-anywhere outline-none! ${className}`}
          >
            {text}
          </span>
        </span>
      </h1>
      <div className="-mx-2 flex flex-wrap items-center sm:-mx-3">
        <span className="flex">
          <button
            ref={button}
            type="button"
            onClick={isEditing ? finish : start}
            data-umami-event={isEditing ? undefined : "Edit Headline"}
            data-testid="hero-headline-edit"
            className={tagButton}
          >
            <HiPencil size={14} aria-hidden />
            {isEditing ? "Done" : "Edit this headline"}
          </button>
          {(isEditing || isChanged) && (
            <button
              type="button"
              onClick={() => {
                restore();
                finish();
                button.current?.focus();
              }}
              data-testid="hero-headline-reset"
              className={`${tagButton} border-l border-current/30`}
            >
              Reset
            </button>
          )}
        </span>
        {(isEditing || isChanged) && (
          <p
            className="px-2 py-1.5 sm:px-3 sm:text-sm"
            data-testid="hero-headline-note"
          >
            <strong className="font-semibold">
              What you&apos;re doing right now is what I build.
            </strong>{" "}
            Only you can see your version.
          </p>
        )}
      </div>
    </div>
  );
}
