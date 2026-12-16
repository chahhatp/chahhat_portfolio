import { describe, expect, it } from "vitest";
import type { Sprite } from "@/site/art/atlas";
import type { Pixel } from "@/site/art/pixels";
import { BIRD, DART_FROG, FIREFLY_GLOW, FROG_HAND, NIGHT_SPOT, SUNSET_RIM } from "./cursorMaps";
import { CURSOR_PHASES } from "./cursorPhase";
import {
  OUTLINE,
  cursorFrames,
  hoverFrame,
  mixHex,
  outlinePixels,
  unionBounds,
  type CursorStyle,
} from "./cursorSprites";

const at = (sprite: Sprite, x: number, y: number) => sprite.find((p) => p.x === x && p.y === y);
const isOutline = (p: Pixel | undefined) => p?.color === OUTLINE.color && p.alpha === OUTLINE.alpha;
const noHalo = (sprite: Sprite) => sprite.filter((p) => p.color !== FIREFLY_GLOW || !p.alpha);
const colors = (sprite: Sprite) => new Set(sprite.map((p) => p.color));
const STYLES: CursorStyle[] = ["classic", "frog"];

describe("cursor maps", () => {
  it("keep the spec's sizes", () => {
    for (const [map, w, h] of [
      [DART_FROG, 12, 12],
      [FROG_HAND, 17, 15],
      [BIRD, 14, 10],
    ] as const) {
      expect(map.rows).toHaveLength(h);
      for (const row of map.rows) expect(row).toHaveLength(w);
    }
  });

  it("give every character a colour", () => {
    for (const map of [DART_FROG, FROG_HAND, BIRD]) {
      for (const char of map.rows.join("").replaceAll(".", "")) {
        expect(map.palette[char]).toMatch(/^#[0-9A-F]{6}$/i);
      }
    }
  });
});

describe("cursorFrames", () => {
  it("puts every idle sprite's outlined top-left corner on the hotspot (0, 0)", () => {
    for (const style of STYLES) {
      for (const phase of CURSOR_PHASES) {
        const body = noHalo(cursorFrames(style, phase).idle);
        expect(Math.min(...body.map((p) => p.x))).toBe(0);
        expect(Math.min(...body.map((p) => p.y))).toBe(0);
      }
    }
  });

  it("outlines the frog 1 px out: the map grows by 2 in each direction", () => {
    const { idle } = cursorFrames("classic", "day");
    const b = unionBounds([idle]);
    expect([b.width, b.height]).toEqual([14, 14]);
    // Map (2, 0) is frog skin, so the pixel above it is outline and it sits at (3, 1).
    expect(at(idle, 3, 1)?.color).toBe(DART_FROG.palette.k);
    expect(isOutline(at(idle, 3, 0))).toBe(true);
  });

  it("taps with 2 frames, the second moved 1 px down and right without tap marks", () => {
    const [first, second] = cursorFrames("classic", "day").hover;
    // Map (3, 2) is the top of the hand; +1 outline offset.
    expect(at(first, 4, 3)?.color).toBe(FROG_HAND.palette.k);
    expect(at(second, 5, 4)?.color).toBe(FROG_HAND.palette.k);
    // Map (0, 0) is a tap mark: shown in frame 1, gone in frame 2.
    expect(at(first, 1, 1)?.color).toBe("#FFFFFF");
    expect(at(first, 1, 1)?.alpha).toBeUndefined();
    expect(at(second, 1, 1)).toBeUndefined();
  });

  it("pecks by dipping the bird's head 1 px", () => {
    const { idle, hover } = cursorFrames("classic", "evening");
    expect(hover).toHaveLength(2);
    // Beak at map (0, 0) → (1, 1); in the peck frame it moves to (1, 2).
    expect(at(idle, 1, 1)?.color).toBe(BIRD.palette.o);
    expect(at(hover[0], 1, 1)?.color).not.toBe(BIRD.palette.o);
    expect(at(hover[0], 1, 2)?.color).toBe(BIRD.palette.o);
  });

  it("gives the firefly a halo that grows on hover", () => {
    const { idle, hover } = cursorFrames("classic", "night");
    const halo = (s: Sprite) => s.filter((p) => p.color === FIREFLY_GLOW && p.alpha);
    expect(halo(idle).length).toBeGreaterThan(0);
    expect(halo(hover[0]).length).toBeGreaterThan(halo(idle).length);
    expect(unionBounds(hover).width).toBeGreaterThan(unionBounds([idle]).width);
  });

  it("never stacks two pixels on one spot", () => {
    for (const style of STYLES) {
      for (const phase of CURSOR_PHASES) {
        const { idle, hover } = cursorFrames(style, phase);
        for (const sprite of [idle, ...hover]) {
          const seen = new Set(sprite.map((p) => `${p.x},${p.y}`));
          expect(seen.size).toBe(sprite.length);
        }
      }
    }
  });

  it("option B keeps the frog and tints it by phase", () => {
    const day = cursorFrames("frog", "day");
    const evening = cursorFrames("frog", "evening");
    const night = cursorFrames("frog", "night");
    expect(day.idle).toEqual(cursorFrames("classic", "day").idle);
    expect(colors(evening.idle).has(SUNSET_RIM)).toBe(true);
    expect(colors(night.idle).has(NIGHT_SPOT)).toBe(true);
    expect(colors(night.idle).has(DART_FROG.palette.B)).toBe(false);
    // Hover is the tinted tapping hand.
    expect(evening.hover).toHaveLength(2);
    expect(colors(evening.hover[0]).has(SUNSET_RIM)).toBe(true);
    expect(colors(night.hover[1]).has(NIGHT_SPOT)).toBe(true);
  });

  it("puts the sunset rim on the right edge only", () => {
    const { idle } = cursorFrames("frog", "evening");
    for (const p of idle.filter((q) => q.color === SUNSET_RIM)) {
      expect(isOutline(at(idle, p.x + 1, p.y))).toBe(true);
    }
  });
});

describe("outlinePixels", () => {
  it("surrounds a single pixel on 4 sides", () => {
    const out = outlinePixels([{ x: 0, y: 0, color: "#000000" }]);
    expect(out.map((p) => [p.x, p.y]).sort()).toEqual([
      [-1, 0],
      [0, -1],
      [0, 1],
      [1, 0],
    ]);
  });
});

describe("hoverFrame", () => {
  it("steps through frames every 180 ms and loops", () => {
    expect(hoverFrame(0, 2)).toBe(0);
    expect(hoverFrame(0.17, 2)).toBe(0);
    expect(hoverFrame(0.18, 2)).toBe(1);
    expect(hoverFrame(0.36, 2)).toBe(0);
    expect(hoverFrame(5, 1)).toBe(0);
  });
});

describe("mixHex", () => {
  it("blends two colours", () => {
    expect(mixHex("#000000", "#FFFFFF", 0)).toBe("#000000");
    expect(mixHex("#000000", "#FFFFFF", 1)).toBe("#FFFFFF");
    expect(mixHex("#000000", "#FF0000", 0.5)).toBe("#800000");
  });
});
