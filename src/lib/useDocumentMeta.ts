import { useEffect } from "react";

/**
 * Sets the page <title> and meta description while a route is shown and
 * puts the previous values back when it leaves. Note: crawlers that don't
 * run JavaScript only see index.html's defaults.
 */
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !meta;
    const previousDescription = meta?.content ?? "";
    if (description !== undefined) {
      meta ??= Object.assign(document.createElement("meta"), { name: "description" });
      meta.content = description;
      if (created) document.head.append(meta);
    }

    return () => {
      document.title = previousTitle;
      if (!meta) return;
      if (created) meta.remove();
      else meta.content = previousDescription;
    };
  }, [title, description]);
}
