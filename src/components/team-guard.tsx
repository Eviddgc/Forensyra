"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Best-effort (/team only) deterrents. A web page cannot truly block screenshots
 * (phone screenshots, OS capture and cameras are outside its control), so this
 * only raises the effort and adds a faint watermark that helps trace leaks.
 *
 * - no right-click, long-press menu, drag, text selection, copy or cut
 *   (form fields and editable areas are exempt, so typing and paste still work)
 * - blocks Ctrl/Cmd + S, P, U and common screenshot shortcuts
 * - blurs the page while the tab is hidden or the window loses focus
 *   (also fires when a phone app switcher opens)
 * - hides the page when printing
 * - tiled watermark overlay (see .fx-watermark in globals.css)
 */
const EDITABLE = "input, textarea, select, [contenteditable='true']";

function isEditable(target: EventTarget | null) {
  return target instanceof Element && target.closest(EDITABLE) !== null;
}

export function TeamGuard() {
  const [shielded, setShielded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const hold = (ms: number) => {
      setShielded(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setShielded(false), ms);
    };
    const block = (event: Event) => {
      if (!isEditable(event.target)) event.preventDefault();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") setShielded(true);
      else if (document.hasFocus()) setShielded(false);
    };
    const onBlur = () => {
      // Clicking the Turnstile captcha iframe moves focus there; do not blur.
      if (document.activeElement instanceof HTMLIFrameElement) return;
      setShielded(true);
    };
    const onFocus = () => setShielded(false);
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const printScreen = key === "printscreen" || event.code === "PrintScreen";
      const mod = event.ctrlKey || event.metaKey;
      const shot =
        (event.metaKey && event.shiftKey && ["s", "3", "4", "5"].includes(key)) ||
        (event.metaKey &&
          event.shiftKey &&
          ["Digit3", "Digit4", "Digit5"].includes(event.code));
      if (printScreen || shot) {
        hold(2500);
        if (printScreen) navigator.clipboard?.writeText(" ").catch(() => undefined);
        return;
      }
      if (event.type === "keydown" && mod && !isEditable(event.target)) {
        if (["s", "p", "u"].includes(key)) event.preventDefault();
        if (event.ctrlKey && event.shiftKey && key === "s") event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    document.addEventListener("copy", block);
    document.addEventListener("cut", block);
    document.addEventListener("selectstart", block);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
      document.removeEventListener("copy", block);
      document.removeEventListener("cut", block);
      document.removeEventListener("selectstart", block);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fxGuard = "true";
    return () => {
      delete root.dataset.fxGuard;
      delete root.dataset.shielded;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.shielded = shielded ? "true" : "false";
  }, [shielded]);

  return <div aria-hidden="true" className="fx-watermark" />;
}
