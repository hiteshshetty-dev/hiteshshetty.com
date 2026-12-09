"use client";

import { useSyncExternalStore } from "react";
import { HiVolumeOff, HiVolumeUp } from "react-icons/hi";
import {
  getServerSoundSnapshot,
  isSoundEnabled,
  playSound,
  setSoundEnabled,
  subscribeToSound,
} from "@/lib/sound";

export default function SoundToggle() {
  const enabled = useSyncExternalStore(
    subscribeToSound,
    isSoundEnabled,
    getServerSoundSnapshot,
  );

  const toggle = () => {
    if (enabled) {
      playSound("toggleOff", { force: true });
      setSoundEnabled(false);
    } else {
      setSoundEnabled(true);
      playSound("toggleOn");
    }
  };

  const label = enabled ? "Disable sounds" : "Enable sounds";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-testid="header-sound-toggle"
      className="text-brand-beige p-2 rounded-lg hover:bg-brand-steel/20 hover:text-brand-amber transition-colors"
    >
      {enabled ? (
        <HiVolumeUp size={22} aria-hidden />
      ) : (
        <HiVolumeOff size={22} aria-hidden />
      )}
    </button>
  );
}
