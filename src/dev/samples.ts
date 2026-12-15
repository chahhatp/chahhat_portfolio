/**
 * Labels for the dev-only /dev/ui gallery. Kept out of content.ts on purpose:
 * this is tooling text, not site copy, and it never ships in a production build.
 */
export const themes = [
  { id: "pixel", className: "theme-pixel", name: "Pixel (home + office)" },
  { id: "shirty", className: "theme-shirty", name: "Keep It Shirty" },
  { id: "rootine", className: "theme-rootine", name: "Rootine" },
  { id: "studio", className: "theme-studio", name: "Poster Studio" },
] as const;

export type ThemeSample = (typeof themes)[number];

export const frames = [
  { id: "phone", label: "Phone · 360 px", width: 360 },
  { id: "desktop", label: "Desktop · 1024 px", width: 1024 },
] as const;

export const samples = {
  pageTitle: "UI kit",
  pageIntro:
    "Every shadcn component in all four themes. Dev-only: this route is not in the production build.",
  buttons: {
    title: "Button",
    default: "Default",
    pixel: "Pixel",
    glass: "Glass",
    outline: "Outline",
  },
  badges: { title: "Badge", default: "Default", chip: "Chip", second: "Design + Build" },
  card: {
    title: "Card title",
    description: "Card description in muted text.",
    body: "[Card body placeholder]",
  },
  field: {
    title: "Input + Label",
    label: "Plant name",
    placeholder: "e.g. Monstera",
    error: "Give your plant a name.",
  },
  switchLabel: "Normal cursor",
  toggle: {
    title: "ToggleGroup",
    label: "Watering interval",
    options: ["3 days", "5 days", "7 days", "14 days"],
  },
  slider: { title: "Slider", label: "Density" },
  tabs: {
    title: "Tabs",
    items: [
      { value: "morning", label: "Morning", body: "[Morning panel]" },
      { value: "office", label: "Office", body: "[Office panel]" },
      { value: "night", label: "Night", body: "[Night panel]" },
    ],
  },
  table: {
    title: "Table",
    caption: "Usability test [placeholder]",
    head: ["Task", "Result", "Note"],
    rows: [
      ["[Task 1]", "[Result]", "[Note]"],
      ["[Task 2]", "[Result]", "[Note]"],
    ],
  },
} as const;
