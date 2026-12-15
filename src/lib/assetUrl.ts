/**
 * Resolves a path to a file in `public/` against the deploy base path, so
 * "/covers/engine.png" works both at "/" and at "/chahhat_portfolio/".
 */
export function assetUrl(path: string, base: string = import.meta.env.BASE_URL): string {
  const trimmedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const trimmedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${trimmedBase}/${trimmedPath}`;
}
