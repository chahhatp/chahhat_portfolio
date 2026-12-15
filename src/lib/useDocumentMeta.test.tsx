import { render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useDocumentMeta } from "./useDocumentMeta";

function Page({ title, description }: { title: string; description?: string }) {
  useDocumentMeta(title, description);
  return null;
}

const description = () =>
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content;

afterEach(() => {
  document.title = "";
  document.querySelector('meta[name="description"]')?.remove();
});

describe("useDocumentMeta", () => {
  it("sets the title and description, then puts the old ones back", () => {
    document.title = "Home";
    const { unmount } = render(<Page title="Project" description="A project" />);
    expect(document.title).toBe("Project");
    expect(description()).toBe("A project");

    unmount();
    expect(document.title).toBe("Home");
    expect(description()).toBeUndefined();
  });

  it("restores an existing description instead of removing it", () => {
    const meta = Object.assign(document.createElement("meta"), {
      name: "description",
      content: "Site",
    });
    document.head.append(meta);
    const { unmount } = render(<Page title="Project" description="A project" />);
    expect(description()).toBe("A project");
    unmount();
    expect(description()).toBe("Site");
  });

  it("leaves the description alone when none is given", () => {
    render(<Page title="404" />);
    expect(document.title).toBe("404");
    expect(description()).toBeUndefined();
  });
});
