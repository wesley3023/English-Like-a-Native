/** Starting a step removes its start button; keep the keyboard next to the picture. */
export const focusStage = () => document.getElementById("stage")?.focus({ preventScroll: true });
