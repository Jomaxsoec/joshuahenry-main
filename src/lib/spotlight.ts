/**
 * Feeds the cursor position to whichever `.surface` card is under the pointer,
 * so its CSS glow follows the mouse. One listener for the whole app.
 */
export function startSpotlight() {
  const onMove = (e: PointerEvent) => {
    const card = (e.target as Element | null)?.closest?.<HTMLElement>(".surface");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  return () => document.removeEventListener("pointermove", onMove);
}
