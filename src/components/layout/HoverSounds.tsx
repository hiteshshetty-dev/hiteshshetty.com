"use client";

import { useEffect } from "react";
import { isSoundEnabled, playSound, type SoundName } from "@/lib/sound";

/** Wait this long before playing, so a cursor just passing over stays silent. */
const INTENT_DELAY_MS = 120;
/** The same element won't play again within this window. */
const ELEMENT_COOLDOWN_MS = 1_000;

const HOVER_SOUNDS = new Set<SoundName>(["rise", "thup"]);

/**
 * Plays a quiet sound when a mouse rests on an element marked with
 * `data-hover-sound="rise"` or `data-hover-sound="thup"`. Mounted once in the
 * root layout; one delegated listener, so server components only need the
 * data attribute.
 *
 * Safeguards (from UI-sound guidance):
 * - mouse only: never on touch, pen or keyboard focus, so a tap doesn't play
 *   a hover sound on top of the click sound
 * - only after the visitor has clicked or pressed a key on the page (browsers
 *   block audio before that anyway)
 * - an intent delay, a per-element cooldown, and the global mute toggle
 */
export default function HoverSounds() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const lastPlayed = new WeakMap<Element, number>();
    let pending: { el: Element; timer: number } | null = null;

    const cancel = () => {
      if (pending) window.clearTimeout(pending.timer);
      pending = null;
    };

    const onOver = (event: PointerEvent) => {
      if (!isSoundEnabled()) return;
      if (event.pointerType !== "mouse" || !finePointer.matches) return;
      if (!navigator.userActivation?.hasBeenActive) return;

      const el = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-hover-sound]",
      );
      if (!el) return;
      // Moving between children of the same element is not a new hover.
      if (
        event.relatedTarget instanceof Node &&
        el.contains(event.relatedTarget)
      ) {
        return;
      }

      const name = el.dataset.hoverSound as SoundName;
      if (!HOVER_SOUNDS.has(name)) return;

      cancel();
      pending = {
        el,
        timer: window.setTimeout(() => {
          pending = null;
          const now = performance.now();
          const last = lastPlayed.get(el);
          if (last !== undefined && now - last < ELEMENT_COOLDOWN_MS) return;
          lastPlayed.set(el, now);
          playSound(name);
        }, INTENT_DELAY_MS),
      };
    };

    const onOut = (event: PointerEvent) => {
      if (!pending) return;
      const next = event.relatedTarget;
      if (next instanceof Node && pending.el.contains(next)) return;
      cancel();
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      cancel();
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}
