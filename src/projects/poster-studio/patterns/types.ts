import type { Rng } from "@/lib/rng";

export type PatternId = "dots" | "waves" | "tiles";
export type PaletteId = "garden" | "shirty" | "rootine" | "mono";

/** Everything that decides a poster. Same settings, same poster. */
export interface PosterSettings {
  readonly pattern: PatternId;
  readonly palette: PaletteId;
  /** 20–100: how many dots, lines or tiles. */
  readonly density: number;
  /** 0–9999, printed on the poster as "No. 0042". */
  readonly seed: number;
  readonly title: string;
}

/** A rectangle in poster units. */
export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface CircleShape {
  readonly kind: "circle";
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly fill: string;
}

export interface PathShape {
  readonly kind: "path";
  readonly d: string;
  readonly fill?: string;
  readonly stroke?: string;
  readonly strokeWidth?: number;
}

/** What a pattern draws; PosterCanvas turns each one into an SVG element. */
export type Shape = CircleShape | PathShape;

/** What every pattern function receives besides the random generator. */
export interface PatternInput {
  readonly density: number;
  readonly colors: readonly string[];
  readonly box: Box;
}

/** A pattern is pure: the same input and seed always give the same shapes. */
export type PatternFn = (input: PatternInput, rng: Rng) => Shape[];
