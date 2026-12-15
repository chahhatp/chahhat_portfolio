import { describe, expect, it } from "vitest";
import { neighbours } from "./caseStudyNav";

const projects = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];

describe("neighbours", () => {
  it("finds the projects either side", () => {
    expect(neighbours(projects, "b")).toEqual({ previous: { slug: "a" }, next: { slug: "c" } });
  });

  it("does not wrap round at the ends", () => {
    expect(neighbours(projects, "a")).toEqual({ previous: null, next: { slug: "b" } });
    expect(neighbours(projects, "c")).toEqual({ previous: { slug: "b" }, next: null });
  });

  it("returns nothing for an unknown slug", () => {
    expect(neighbours(projects, "zz")).toEqual({ previous: null, next: null });
  });
});
