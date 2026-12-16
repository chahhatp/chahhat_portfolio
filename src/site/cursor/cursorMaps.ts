/**
 * Cursor sprite maps and palettes, copied exactly from spec §9. One
 * character = 1 art pixel; `.` is transparent. Pure data.
 */

export interface SpriteMap {
  readonly rows: readonly string[];
  readonly palette: Readonly<Record<string, string>>;
}

/**
 * Shared by the frog and its tapping hand. The spec (§9) drew a black dart frog
 * with blue spots; it's now a leaf-green frog with black spots and a red tongue.
 */
export const FROG_SKIN = "#2E9E44";
const FROG_SPOT = "#14141A";
const FROG_TONGUE = "#E2333B";
const WHITE = "#FFFFFF";

export const DART_FROG: SpriteMap = {
  rows: [
    "..kk....kk..",
    ".kWWk..kWWk.",
    ".kWKk..kKWk.",
    "kkkkkkkkkkkk",
    "kBkkkkkkkBkk",
    "kkkBkkkBkkkk",
    "kkkkkkkkkkBk",
    "kBkkBkkkkkkk",
    ".kkkkkBkkBk.",
    "..kkkkkkkk..",
    ".....RR.....",
    "......R.....",
  ],
  palette: { k: FROG_SKIN, B: FROG_SPOT, W: WHITE, K: "#000000", R: FROG_TONGUE },
};

/** Hover: the frog reaches out and taps. `t` = white tap marks, `B` toe pad. */
export const FROG_HAND: SpriteMap = {
  rows: [
    "t..t.............",
    ".t...............",
    "t..kk............",
    "..kBBk...........",
    "..kkkk...........",
    "...kkkk..........",
    "....kkkk..kk..kk.",
    ".....kkkkkWWkkWWk",
    "......kkkkWKkkKWk",
    ".......kkkkkkkkkk",
    "......kkBkkkkBkkk",
    "......kkkkkBkkkkk",
    "......kBkkkkkkkBk",
    ".......kkkBkkkkk.",
    "......kk.kk.kk.kk",
  ],
  palette: { t: WHITE, k: FROG_SKIN, B: FROG_SPOT, W: WHITE, K: "#000000" },
};
/** Second tap frame: hand rows 0–5 move 1 px down and right; the tap marks hide. */
export const TAP_HAND_LAST_ROW = 5;

export const BIRD: SpriteMap = {
  rows: [
    "oo.......kk...",
    "ookkk...kLbk..",
    ".kbWbk.kLbk...",
    ".kbbbbkLbk....",
    "..kbbbbbbk....",
    "..kwwbbbbbk...",
    "...kwwbbbbbk.k",
    "....kwwbbbbbkb",
    ".....kkkbbbbbk",
    "........kkkkk.",
  ],
  palette: {
    o: "#F28C3B",
    k: "#1E2340",
    b: "#3D5AA8",
    L: "#7FA6E8",
    W: WHITE,
    w: "#F4E7D6",
  },
};
/** Peck frame: the head (rows 0–3) dips 1 px. */
export const PECK_LAST_ROW = 3;

export const FIREFLY_CURSOR: SpriteMap = {
  rows: [
    "k.k......",
    ".kk......",
    ".kRk.....",
    "..kRRk...",
    ".LkddkL..",
    "LLkddkLL.",
    ".LkddkL..",
    "..kYYk...",
    "..YYYY...",
    "..YYYY...",
    "...YY....",
  ],
  palette: {
    k: "#1A1A22",
    R: "#E8553B",
    L: "#CFE8FF",
    d: "#2C2C38",
    Y: "#FFF27A",
  },
};
export const FIREFLY_GLOW = "#FFF27A";

/** Option B tints (spec §7). The evening rim uses the bird's beak orange. */
export const SUNSET_RIM = "#F28C3B";
export const NIGHT_SPOT = "#7FE3FF";
