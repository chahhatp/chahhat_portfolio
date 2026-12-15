import { createRng } from "@/lib/rng";
import { PALETTES } from "../palettes";
import { ART_BOX } from "../layout";
import { dots } from "./dots";
import { tiles } from "./tiles";
import type { PatternFn, PatternId, PosterSettings, Shape } from "./types";
import { waves } from "./waves";

export const PATTERNS: Record<PatternId, PatternFn> = { dots, waves, tiles };
export const PATTERN_IDS = Object.keys(PATTERNS) as PatternId[];

/** Settings → shapes. Pure: a poster is nothing but its settings. */
export function drawPattern(settings: PosterSettings): Shape[] {
  const rng = createRng(settings.seed);
  const palette = PALETTES[settings.palette];
  return PATTERNS[settings.pattern](
    { density: settings.density, colors: palette.colors, box: ART_BOX },
    rng,
  );
}
