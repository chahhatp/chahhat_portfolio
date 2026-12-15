/**
 * DOM side of the custom cursor: pre-renders each phase's frames, moves the
 * layer with the pointer in requestAnimationFrame and swaps hover frames.
 * React owns which phase canvas is visible (and its cross-fade).
 */
import { pixelLayer, type Layer } from "@/site/art/layers";
import { DESKTOP_QUERY } from "@/site/art/pixels";
import { currentArtScale } from "@/site/art/useArtCanvas";
import { CURSOR_PHASES, type CursorPhase } from "./cursorPhase";
import { cursorFrames, hoverFrame, unionBounds, type CursorStyle } from "./cursorSprites";

/** What counts as clickable for the hover frames (spec §7: links and buttons). */
export const HOVER_SELECTOR = 'a[href], button, [role="button"]';

export type PhaseCanvases = Record<CursorPhase, HTMLCanvasElement | null>;

interface PhaseSheet {
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  /** [idle, ...hover] pre-rendered at art size. */
  readonly frames: readonly Layer[];
  readonly hoverCount: number;
  readonly minX: number;
  readonly minY: number;
  drawn: number;
}

function buildSheet(canvas: HTMLCanvasElement, style: CursorStyle, phase: CursorPhase) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const { idle, hover } = cursorFrames(style, phase);
  const bounds = unionBounds([idle, ...hover]);
  const frames = [idle, ...hover].map((sprite) =>
    pixelLayer(
      bounds.width,
      bounds.height,
      sprite.map((p) => ({ ...p, x: p.x - bounds.minX, y: p.y - bounds.minY })),
    ),
  );
  canvas.width = bounds.width;
  canvas.height = bounds.height;
  ctx.imageSmoothingEnabled = false;
  const sheet: PhaseSheet = {
    canvas,
    ctx,
    frames,
    hoverCount: hover.length,
    minX: bounds.minX,
    minY: bounds.minY,
    drawn: -1,
  };
  return sheet;
}

/** Screen size and offset so every phase's hotspot (0, 0) lands on the layer's origin. */
function placeSheet(sheet: PhaseSheet, scale: number) {
  const { style } = sheet.canvas;
  style.width = `${sheet.canvas.width * scale}px`;
  style.height = `${sheet.canvas.height * scale}px`;
  style.left = `${sheet.minX * scale}px`;
  style.top = `${sheet.minY * scale}px`;
}

/** Starts the cursor on `root`; returns the cleanup. */
export function attachCursor(root: HTMLElement, canvases: PhaseCanvases, style: CursorStyle) {
  const sheets = CURSOR_PHASES.flatMap((phase) => {
    const canvas = canvases[phase];
    const sheet = canvas && buildSheet(canvas, style, phase);
    return sheet ? [sheet] : [];
  });
  const desktop = window.matchMedia(DESKTOP_QUERY);
  const place = () => sheets.forEach((s) => placeSheet(s, currentArtScale()));

  let pointer: { x: number; y: number } | null = null;
  let hoverSince: number | null = null;
  let frameId = 0;

  const render = (now: number) => {
    root.style.opacity = pointer ? "1" : "0";
    if (pointer) root.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
    for (const sheet of sheets) {
      const index =
        hoverSince === null ? 0 : 1 + hoverFrame((now - hoverSince) / 1000, sheet.hoverCount);
      if (index === sheet.drawn) continue;
      sheet.drawn = index;
      sheet.ctx.clearRect(0, 0, sheet.canvas.width, sheet.canvas.height);
      sheet.ctx.drawImage(sheet.frames[index], 0, 0);
    }
    frameId = requestAnimationFrame(render);
  };
  const start = () => {
    cancelAnimationFrame(frameId);
    if (!document.hidden) frameId = requestAnimationFrame(render);
  };

  const onPointerMove = (e: PointerEvent) => {
    pointer = e.pointerType === "touch" ? null : { x: e.clientX, y: e.clientY };
  };
  const onPointerOver = (e: PointerEvent) => {
    const overClickable = e.target instanceof Element && e.target.closest(HOVER_SELECTOR) !== null;
    if (!overClickable) hoverSince = null;
    else hoverSince ??= performance.now();
  };
  const onLeave = () => {
    pointer = null;
    hoverSince = null;
  };

  root.style.opacity = "0";
  place();
  start();
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerover", onPointerOver, { passive: true });
  window.addEventListener("blur", onLeave);
  document.documentElement.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", start);
  desktop.addEventListener("change", place);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerover", onPointerOver);
    window.removeEventListener("blur", onLeave);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", start);
    desktop.removeEventListener("change", place);
  };
}
