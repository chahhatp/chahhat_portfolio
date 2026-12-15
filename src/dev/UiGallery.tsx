import "@/dev/fonts";
import { ThemePanel } from "@/dev/ThemePanel";
import { frames, samples, themes } from "@/dev/samples";

/**
 * Dev-only route (/dev/ui): all four themes side by side, once in phone-width
 * frames and once in desktop-width frames. Each row scrolls sideways.
 */
export default function UiGallery() {
  return (
    <main className="theme-pixel min-h-screen px-5 py-10">
      <h1 className="font-heading text-4xl font-bold">{samples.pageTitle}</h1>
      <p className="mt-2 max-w-2xl text-sm">{samples.pageIntro}</p>

      {frames.map((frame) => (
        <section key={frame.id} aria-label={frame.label} className="mt-10">
          <h2 className="mb-4 font-heading text-2xl font-bold">{frame.label}</h2>
          <div className="flex items-start gap-6 overflow-x-auto pb-4">
            {themes.map((theme) => (
              <div key={theme.id} className="shrink-0" style={{ width: frame.width }}>
                <ThemePanel theme={theme} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
