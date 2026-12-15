/**
 * Flat leaves on the phone's green screen (decorative). Moss behind the text,
 * clay low down behind the glass tab bar, so linen text never sits on a light leaf.
 */
export function PhoneScreenArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 340 680"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full"
    >
      <path
        d="M210 -20 C 330 0, 380 120, 360 210 C 280 190, 200 110, 210 -20 Z"
        className="fill-moss"
      />
      <path
        d="M-40 330 C 60 300, 150 360, 170 470 C 70 490, -10 430, -40 330 Z"
        className="fill-moss"
      />
      <path d="M380 610 C 310 600, 250 640, 250 720 L 380 720 Z" className="fill-clay" />
    </svg>
  );
}
