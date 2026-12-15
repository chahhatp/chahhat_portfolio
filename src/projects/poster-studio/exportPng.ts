import { POSTER_HEIGHT, POSTER_WIDTH, TEXT_LAYOUT } from "./layout";

/** Export at twice the SVG size: 2000 × 2828 px. */
const SCALE = 2;
const TITLE_FONT = `700 ${TEXT_LAYOUT.titleSize}px "Bricolage Grotesque", sans-serif`;
const CAPTION_FONT = `400 ${TEXT_LAYOUT.captionSize}px "IBM Plex Mono", monospace`;

export interface PosterText {
  readonly title: string;
  readonly caption: string;
  readonly color: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not rasterise the poster SVG"));
    image.src = src;
  });
}

function download(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: url, download: fileName });
  document.body.append(link);
  link.click();
  link.remove();
  // Give the browser a moment to start the download before freeing the blob.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Downloads the poster as a PNG: the SVG (without text and guides) is drawn
 * onto a canvas, then the title and caption are painted with canvas text so
 * they use the page's loaded web fonts.
 */
export async function exportPng(svg: SVGSVGElement, text: PosterText, fileName: string) {
  const clone = svg.cloneNode(true);
  if (!(clone instanceof SVGSVGElement)) throw new Error("Expected an <svg> element");
  clone.querySelectorAll('[data-export="skip"]').forEach((node) => node.remove());
  clone.setAttribute("width", String(POSTER_WIDTH));
  clone.setAttribute("height", String(POSTER_HEIGHT));
  const markup = new XMLSerializer().serializeToString(clone);
  const image = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`);

  const canvas = document.createElement("canvas");
  canvas.width = POSTER_WIDTH * SCALE;
  canvas.height = POSTER_HEIGHT * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is not available");
  ctx.scale(SCALE, SCALE);
  ctx.drawImage(image, 0, 0, POSTER_WIDTH, POSTER_HEIGHT);

  await Promise.all([document.fonts.load(TITLE_FONT), document.fonts.load(CAPTION_FONT)]);
  ctx.fillStyle = text.color;
  ctx.font = TITLE_FONT;
  ctx.fillText(text.title, TEXT_LAYOUT.x, TEXT_LAYOUT.titleY);
  ctx.font = CAPTION_FONT;
  ctx.fillText(text.caption, TEXT_LAYOUT.x, TEXT_LAYOUT.captionY);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not encode the PNG");
  download(blob, fileName);
}
