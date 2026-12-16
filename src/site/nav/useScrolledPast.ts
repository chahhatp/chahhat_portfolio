import { useEffect, useState } from "react";

/**
 * True once the element with `id` has scrolled up out of view. It checks on
 * mount and on every scroll or resize, so a page the browser reopens partway
 * down (scroll restoration after a reload) is caught too.
 */
export function useScrolledPast(id: string): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const target = document.getElementById(id);
    if (!target) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      setPast(target.getBoundingClientRect().bottom <= 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [id]);

  return past;
}
