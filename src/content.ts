import type { WorkProject } from "@/projects/office/officeTypes";

// All site copy. Source of truth: docs/portfolio-build-spec.md §10.
// Unknown values stay as [bracketed placeholders]; never invent facts.

export const content = {
  name: "Chahhat Pandit",
  initials: "CP",
  tagline: "Senior full-stack developer · Design-led, from Figma to production",
  about: [
    "I'm a senior full-stack developer with US work experience. I build enterprise integration platforms end to end, from the screens customers click to the AWS services running behind them.",
    "After my MS in Computer Science at San Diego State University, I joined MasterControl, a US software company in Salt Lake City, first as an intern and then as a software engineer. There I built the integrations platform frontend from scratch and helped design its UI, including a no-code marketplace that let customers self-install 20 integrations. I care about making complex tools simple for non-technical people, and this site is where I show the design side of that.",
  ],
  quickFacts: {
    basedIn: "Pune, India",
    // Each line is shown on its own row.
    education: [
      "MS Computer Science, San Diego State University, USA (2024)",
      "B.Tech Computer Engineering, Dr. Babasaheb Ambedkar Technological University (2020)",
    ],
    experience: ["4+ years", "US master's degree (San Diego State University)"],
    openTo: "Full-stack, frontend & design-engineer roles",
  },
  skills: {
    fullstack: [
      "TypeScript",
      "JavaScript",
      "React",
      "Java",
      "Spring Boot",
      "Node.js",
      "Express",
      "Python",
      "Django",
      "AWS (Lambda, EventBridge, Fargate, CloudWatch, Secrets Manager)",
      "MySQL",
      "DynamoDB",
      "S3",
      "Docker",
      "Microservices",
      "REST / OpenAPI",
      "Event-driven workflows",
      "Grafana",
      "Jenkins",
    ],
    design: [
      "Figma",
      "Design tokens",
      "UI design",
      "No-code UX",
      "Guided setup flows",
      "shadcn/ui",
      "Tailwind CSS",
      "Pixel art",
    ],
    ai: ["Claude Code", "Cursor", "Codex", "Copilot", "MCP", "RAG"],
  },
  projects: [
    // ---------- WORK (MasterControl) ----------
    {
      slug: "integrations-platform",
      route: "/work/integrations-platform",
      group: "work",
      title: "Integrations Platform UI",
      cover: "/covers/marketplace.png",
      coverAlt: "Pixel art: a little shop with integration boxes on its shelves",
      meta: "MasterControl · React, TypeScript, microservices (ADAPT platform)",
      result: "20 no-code integrations customers self-install",
      role: "Frontend lead for the Integrations tab: build + UI design support",
      timeline: "2024 – 2026",
      team: "[team size]",
      tools: ["React", "TypeScript", "Microservices", "AWS Secrets Manager", "Localization"],
      problem:
        "Customers needed to connect MasterControl to their ERP, HR, equipment, labeling, LMS, CMMS and database systems without writing code or waiting on engineers.",
      whatIDid: [
        "Built the integrations platform frontend from scratch on the ADAPT microservices platform and helped design the screens in the Integrations tab.",
        "Helped design a no-code marketplace: browse by category, read use cases, available actions and installation requirements, then self-install.",
        "Built a guided setup flow (General → Configuration). Credentials such as passkeys and private keys go to AWS Secrets Manager and are never sent back to the UI.",
        "Built operational views: a searchable status table, execution history with filtering, logs and summaries, Run Now, enable/disable, and a change-history panel showing who changed what and when.",
        "Designed the backend data structures and translation data for marketplace listings.",
      ],
      visuals: [
        {
          kind: "marketplace",
          caption: "Redrawn marketplace grid with fake integrations",
          search: "Search integrations",
          installLabel: "Install",
          items: [
            { name: "Acme ERP", category: "ERP", blurb: "Sync sample work orders" },
            { name: "Globex HR", category: "HR", blurb: "Import sample employee records" },
            { name: "Initech Labels", category: "Labeling", blurb: "Print sample labels" },
            { name: "Umbrella LMS", category: "LMS", blurb: "Send sample training records" },
            { name: "Stark CMMS", category: "CMMS", blurb: "Pull sample equipment data" },
            { name: "Sample Database", category: "Database", blurb: "Read sample tables" },
          ],
        },
        {
          kind: "setup",
          caption: "Setup flow: 2 steps",
          steps: [
            {
              title: "1 · General",
              fields: [
                { label: "Name", value: "Acme ERP sync" },
                { label: "Description", value: "Sample integration" },
              ],
            },
            {
              title: "2 · Configuration",
              fields: [
                { label: "Endpoint", value: "https://erp.example.com" },
                { label: "Private key", value: "••••••••••••", secret: true },
              ],
            },
          ],
          secretNote: "Stored in AWS Secrets Manager, never sent back to the UI",
        },
        {
          kind: "status",
          caption: "Status table + history panel",
          columns: ["Integration", "Status", "Last run"],
          rows: [
            ["Acme ERP sync", "Enabled", "Today 12:00"],
            ["Globex HR import", "Enabled", "Today 11:30"],
            ["Initech Labels", "Disabled", "Yesterday 17:05"],
          ],
          actions: ["Run now", "Disable"],
          historyTitle: "Change history",
          history: [
            { who: "Sample User", what: "Enabled Acme ERP sync", when: "Mon 09:12" },
            { who: "Sample Admin", what: "Updated the endpoint", when: "Fri 16:40" },
          ],
        },
        {
          kind: "flow",
          caption: "User flow diagram: browse → install → monitor",
          nodes: [
            { label: "Browse", note: "by category, use cases, actions" },
            { label: "Install", note: "General → Configuration" },
            { label: "Monitor", note: "status, history, Run now" },
          ],
        },
      ],
      outcome: "20 self-installable integrations released to customers.",
    } satisfies WorkProject,
    {
      slug: "scheduled-integrations",
      route: "/work/scheduled-integrations",
      group: "work",
      title: "Scheduled Integrations",
      cover: "/covers/scheduled.png",
      coverAlt: "Pixel art: a clock and a calendar",
      meta: "MasterControl · AWS EventBridge Scheduler, Lambda, Java/Spring Boot",
      result: "Plain-English schedules replace raw cron",
      role: "Designed and built end to end",
      timeline: "[dates]",
      team: "[team size]",
      tools: [
        "AWS EventBridge Scheduler",
        "AWS Lambda",
        "Java",
        "Spring Boot",
        "AWS SDK for Java",
        "React",
      ],
      problem:
        "Integrations could only run when triggered manually or from a customer's ERP. Scheduling them meant writing 6-field cron expressions, which non-technical customers can't be expected to do.",
      whatIDid: [
        "Designed the end-to-end workflow: EventBridge Scheduler invokes a Lambda that triggers each integration run.",
        "Replaced raw cron with friendly options such as every 30 minutes, every weekend, or the 1st or nth day of each month.",
        "The Spring Boot backend converts those choices into EventBridge cron expressions using the AWS SDK for Java.",
        "Customers can start and stop schedules from the UI, and every change is recorded in the integration's history panel.",
        "The IDs, configurations and data structures each scheduled run needs are stored in AWS Secrets Manager.",
      ],
      visuals: [
        {
          kind: "beforeAfter",
          caption: "Before/after: cron string vs. friendly picker",
          before: { label: "Before", code: "0 0/30 * * * ?", note: "A 6-field cron expression" },
          after: {
            label: "After",
            options: [
              "Every 30 minutes",
              "Every weekend",
              "1st day of each month",
              "nth day of each month",
            ],
            selected: 0,
            note: "Plain-English options",
          },
        },
        {
          kind: "flow",
          caption: "Architecture: Scheduler → Lambda → Engine",
          nodes: [
            { label: "Friendly picker", note: "React UI" },
            { label: "Spring Boot", note: "choice → cron via AWS SDK" },
            { label: "EventBridge Scheduler", note: "fires on time" },
            { label: "Lambda", note: "triggers the run" },
            { label: "Integration Engine", note: "runs the integration" },
          ],
        },
        {
          kind: "schedule",
          caption: "Schedule on/off + history entries",
          toggleLabel: "Schedule",
          state: "On",
          summary: "Every 30 minutes",
          historyTitle: "History",
          history: [
            { who: "Sample User", what: "Turned the schedule on", when: "Mon 09:15" },
            { who: "Sample User", what: "Changed to every 30 minutes", when: "Mon 09:14" },
            { who: "Sample Admin", what: "Turned the schedule off", when: "Fri 18:02" },
          ],
        },
      ],
      outcome:
        "Customers schedule integrations in plain language, alongside manual and ERP-triggered runs.",
    } satisfies WorkProject,
    {
      slug: "integration-engine",
      route: "/work/integration-engine",
      group: "work",
      title: "Integration Engine",
      cover: "/covers/engine.png",
      coverAlt: "Pixel art: conveyor belts moving data crates",
      meta: "MasterControl · Java, Spring Boot, AWS Fargate, SQL, Grafana, CloudWatch",
      result: "~10,000 workflow runs a day",
      role: "Backend engineer",
      timeline: "2024 – 2026",
      team: "[team size]",
      tools: [
        "Java",
        "Spring Boot",
        "AWS Fargate",
        "SQL",
        "Swagger/OpenAPI",
        "Grafana",
        "CloudWatch",
      ],
      problem:
        "Customers needed to bring third-party data from systems such as Amazon S3, SSH servers, Oracle and MongoDB into MasterControl, securely and at scale.",
      whatIDid: [
        "Contributed to the Spring Boot Integration Engine running scheduled and event-driven workflows.",
        "Implemented per-integration container execution on AWS Fargate for long-running jobs and batches of 10k+ records per run.",
        "Designed a low-code integration framework (JavaScript + JSON configs) for user-defined integrations, reducing custom development.",
        "Built backend APIs and complex SQL for execution tracking, transformation and reporting, with API-first design (Swagger/OpenAPI).",
        "Added observability with Grafana dashboards and CloudWatch, and built reusable modules (MX, AQEM, TEMDB, CSV parser, logging).",
      ],
      visuals: [
        {
          kind: "flow",
          caption: "Architecture diagram: triggers → engine → Fargate tasks → sources",
          nodes: [
            { label: "Triggers", items: ["Schedule", "Event", "Run now"] },
            { label: "Integration Engine", note: "Spring Boot" },
            { label: "Fargate tasks", note: "one container per integration" },
            { label: "Sources", items: ["Amazon S3", "SSH server", "Oracle", "MongoDB"] },
          ],
        },
        {
          kind: "code",
          caption: "Sample JSON config (fake)",
          fileName: "sample-integration.json",
          code: `{
  "name": "Sample Integration",
  "trigger": { "type": "schedule" },
  "source": { "type": "s3", "bucket": "example-bucket" },
  "transform": "map-sample-fields.js",
  "target": "Sample Records",
  "batchSize": 500
}`,
        },
        {
          kind: "dashboard",
          caption: "Redrawn monitoring dashboard",
          panels: [
            { title: "Runs per hour", values: [3, 5, 4, 7, 6, 8, 5, 6], unit: "runs" },
            { title: "Failed runs", values: [0, 1, 0, 0, 2, 0, 1, 0], unit: "runs" },
            { title: "Run time", values: [4, 6, 5, 9, 7, 6, 5, 8], unit: "min" },
          ],
        },
      ],
      outcome: "~10,000 daily workflow executions, serving 20–30 customers after GA.",
    } satisfies WorkProject,
    // ---------- PERSONAL ----------
    {
      slug: "poster-studio",
      route: "/projects/poster-studio",
      group: "personal",
      title: "Poster Studio",
      cover: "/covers/poster-studio.png",
      meta: "UI/UX + build · Figma, React, SVG",
      result: "A design tool: 5 controls, live preview, undo",
      role: "UI/UX designer + developer",
      timeline: "[dates]",
      team: "Solo",
      tools: ["Figma", "React", "TypeScript", "SVG"],
      // Own theme: studio paper #F4F1EA, ink #161616, signal blue #2D4BFF (actions), highlight #FFD23F.
      // Bricolage Grotesque (display) + IBM Plex Sans / Mono (UI). 1px ink borders, radius 8, hard 8px ink shadow on the app frame.
      sections: [
        "Hero + 'View the code on GitHub'",
        "WORKING TOOL (the centrepiece): toolbar (file name poster-NNNN.png, Undo, Export PNG) + control panel (Pattern segmented: Golden dots / Waves / Tiles; Palette: Garden, Shirty, Rootine, Mono; Density slider 20–100; Seed with Shuffle; Title input max 22 chars with counter; 'Show golden-ratio guides' checkbox) + live A-ratio SVG poster printed with 'No. 0042 · pattern · palette'. Seeded RNG (mulberry32) so settings = poster. Undo stack for pattern/palette/seed. Export downloads a real PNG in the build.",
        "Problem / goal",
        "Two personas (design student, developer)",
        "Five design decisions: visible seed, five controls only, undo everything, live preview, guides on demand",
        "Flow chips",
        "Design system: button (default/hover/focus/disabled), segmented control, text field (default/focus/limit), tokens",
        "Code: component tree + pure pattern functions, GitHub link",
        "Prev (Integration Engine) / next (Keep It Shirty)",
      ],
    },
    {
      slug: "ecommerce-brand",
      route: "/projects/ecommerce-brand",
      group: "personal",
      title: "E-commerce brand",
      cover: "/covers/ecommerce-brand.png",
      brand: "Keep It Shirty",
      meta: "Brand identity · Figma, Illustrator",
      result: "Logo, store, packaging and social, as one system",
      role: "Brand designer",
      timeline: "[dates]",
      team: "Solo",
      tools: ["Figma", "Illustrator"],
      // IDENTITY (v2), built on the golden ratio. No pink-second-button signature any more.
      // Logo: a heart drawn in ONE continuous thread that ends in a button (monoline, round caps).
      //   Built on circles: big lobe R, small loop R/φ, button R/φ³, stroke R/φ⁴. Copy the exact SVG paths
      //   from public/brand/heart-mark-{white,pink,forest}.svg.
      // Signature: the heart mark stitched inside the side seam (inseam) of every shirt.
      // Palette: golden-angle hues from heart pink 327°: tangerine +2×137.5° (19.8°), forest +3×137.5° (157.3°).
      //   heart-pink #E0007A · forest #0E3A29 · tangerine #FF6214 · cream #FFF3ED · pink-ink #B00060
      //   φ tints of pink: #F25BAD #F79ACD #FAC1E0 #FCD8EC
      //   Area split: 61.8% cream / 23.6% pink / 9% forest / 5.6% tangerine.
      //   Text: white on pink (4.7:1), forest on cream (11.7:1), pink-ink on cream (6.4:1).
      // Type: Fraunces (700/900) + DM Sans, scale 16 · 26 · 42 · 68 · 110. Spacing 8 · 13 · 21 · 34 · 55 · 89.
      // Pattern: dashed "running stitch" lines in pink as dividers. Pill buttons.
      sections: [
        "Hero: small heart mark, 'Keep It Shirty', 'One shirt for every time, everywhere.', chips, plus an INTERACTIVE SHIRT on a pink panel",
        "Interactive shirt: 6 colours (Heart pink, Blush, Forest, Tangerine, Cotton white, Pink stripe); pop the collar; undo the top button; 'Peek at the inseam' reveals the stitched heart on the side seam; 'Add the tote' (tote with the heart mark). Real <button>s overlay the SVG.",
        "Brief: problem / idea / who it's for",
        "The mark: big logo with a 'Show the construction' toggle drawing the golden circles (R, R/φ, button), plus 4 colourways (white on pink, pink on forest, app icon, forest on blush) and 2 wordmark lockups",
        "Colour by the golden ratio: colour wheel showing the 137.5° steps, swatches, the 61.8/23.6/9/5.6 area bar, and the φ tint scale",
        "Type scale (16×φ) + Fibonacci spacing bars + voice",
        "Pick a moment (interactive): the same shirt restyles for office, café, airport, night out",
        "The range: The Everyday, The Weekend, The Office + The Tote (shirt illustrations)",
        "Signatures: heart in the inseam, named after moments, doorstep returns",
        "STOREFRONT UX (working): browser-frame shop with a progress stepper (Shirt → Bag → Address → Done). Product page: colour dots, size chips XS–XL plus a crossed-out sold-out XXL, 'Not sure? Find my size' finder (usual size + Relaxed / Extra roomy → our pick + 'Use M'), 'Add to bag' with an inline error pointing to the finder if no size, returns promise under the button. Bag: item, free shipping + returns, Keep shopping / Checkout. Address: guest checkout, 6-digit PIN code field with specific inline errors. Done: pink confirmation with the heart mark.",
        "UX process: journey chips (reel → product → which size? → bag → guest checkout → doorstep), 4 decisions (size finder next to sizes, errors that help, no account wall, sold out not hidden)",
        "Store components: size chip (rest/selected/focus/sold out), primary button states, field error",
        "From brand to code: φ tokens snippet + 'View on GitHub' (storefront in React + TypeScript)",
        "What I learned (3 cards) + prev/next",
      ],
      assets: ["public/brand/heart-mark-*.svg", "real product photos when shot"],
    },
    {
      slug: "plant-app",
      route: "/projects/plant-app",
      group: "personal",
      title: "Plant-care app concept",
      appName: "Rootine",
      cover: "/covers/plant-app.png",
      meta: "Product design · Figma, React prototype",
      result: "From idea to a clickable prototype",
      role: "Product designer + developer",
      timeline: "[dates]",
      team: "Solo",
      tools: ["Figma", "React", "TypeScript"],
      // Own theme (not the pixel template): GLASS UI in greens and browns.
      // Page ground #1C2618 with big flat leaf shapes (moss #2F4A2A, fern #5E8C4A, soil #6B4A2F, clay #B9835A) behind frosted panels.
      // Dark glass: rgba(28,38,24,0.5) + blur(21px) + 1px border rgba(244,239,227,0.28), linen text #F4EFE3.
      // Light glass (inside the phone): rgba(244,239,227,0.78) + blur(21px) + 1px rgba(255,255,255,0.6), bark text #2A1D12.
      // Actions: leaf #3F6B33 with white text; secondary sage #A9C49A with bark text. Fonts: Instrument Serif + Manrope.
      sections: [
        "Hero: 'Rootine', 'Water on time, every time.', chips + a WORKING PHONE PROTOTYPE",
        "Phone: Today list (thirsty plants first, Water button, progress bar), plant detail (moisture %, every / amount / light, tip, Water now), Add plant form (name required with inline error, interval 3/5/7/14 days), glass tab bar",
        "Problem / goal (dark glass cards)",
        "User flow: nudge → Today list → water + tap → plant page",
        "Visual system: 8 swatches (Moss, Leaf, Fern, Sage, Bark, Soil, Clay, Linen), the glass recipe, the readability rule, type",
        "Who it's for: two personas (busy beginner, plant parent)",
        "Design decisions: thirsty first, kind not guilty, one button per row, progress you can feel",
        "Components and states: the plant row in 4 states (thirsty / due / done / upcoming), Water button (default/pressed/focus), Done chip, name field with error",
        "Built, not just drawn: isThirsty() logic + .glass token, buttons 'View the code on GitHub' and 'Open the live prototype'",
        "Prev (E-commerce brand) / next (Integrations Platform UI)",
      ],
    },
    {
      // A browser game with its own repo and live build (github.com/chahhatp/city-light).
      slug: "city-light",
      route: "/projects/city-light",
      group: "personal",
      title: "City Light",
      cover: "/covers/city-light.png",
      coverAlt:
        "Pixel art: a dark Indian city skyline with temple towers, one glowing light in the street and red eyes in the shadows",
      meta: "Browser game · React Three Fiber, Three.js, TypeScript",
      result: "Survival horror in a medieval Indian city, playable in the browser",
      role: "Game design + development",
      timeline: "[dates]",
      team: "[team size]",
      tools: [
        "TypeScript",
        "React 19",
        "Three.js",
        "React Three Fiber",
        "Drei",
        "Zustand",
        "Vite",
        "Web Audio API",
      ],
    },
  ],
  alsoBuilt: [
    "Figma-to-code pipeline with MCP (design tokens → production components)",
    "Connect IDE for Domo: real-time GitHub collaboration, 33% faster app",
    "Integrations AI: 2nd place, MasterControl Masters Hackathon 2025 (RAG prototype)",
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "MasterControl",
      place: "Salt Lake City, USA",
      dates: "Jun 2024 – Jun 2026",
    },
    {
      role: "Software Engineer Intern",
      company: "MasterControl",
      place: "Salt Lake City, USA",
      dates: "May – Aug 2023",
    },
    {
      role: "Software Engineer",
      company: "Persistent Systems",
      place: "Pune, India",
      dates: "Nov 2020 – Jul 2022",
    },
  ],
  contact: {
    email: "chahhatp86@gmail.com",
    linkedin: "https://linkedin.com/in/chahhat-pandit-a28ab8131",
    // Added on request (spec §10b had left GitHub off the contact card).
    github: "https://github.com/chahhatp",
    // Phone number stays off the pages; it is only in the downloadable résumé PDF.
  },
  resumeUrl: "/resume.pdf",
  sourceUrl: "https://github.com/chahhatp/chahhat_portfolio",
  // Not in spec §10: section headings and nav copy (spec §2, §2a, §2c).
  sections: {
    about: "About me",
    skills: "Skills",
    work: "Selected work",
    experience: "Experience",
    contact: "Let's build something",
  },
  // Not in spec §10: home section labels, from the approved board (docs/designs/01-home-desktop.png).
  home: {
    viewWork: "View my work",
    quickFacts: {
      title: "Quick facts",
      basedIn: "Based in",
      education: "Education",
      experience: "Experience",
      openTo: "Open to",
    },
    skillGroups: {
      fullstack: "Full-stack",
      design: "Design & UX",
      ai: "AI-assisted dev",
    },
    workSubtitle: "Each project has its own page.",
    groups: {
      work: { title: "Office projects", subtitle: "At MasterControl" },
      personal: { title: "Personal projects", subtitle: "UI/UX design + code, made on my own" },
    },
    viewCaseStudy: "View case study →",
    // Case studies kept off the home grid and prev/next links for now (their pages still work). Remove a slug to show it again.
    hiddenProjects: ["ecommerce-brand"] as readonly string[],
    alsoBuilt: "Also built:",
    linkedin: "LinkedIn",
    github: "GitHub",
    footer: "© 2026 Chahhat Pandit · made of pixels",
  },
  nav: {
    home: "Chahhat Pandit, home",
    links: { about: "About", skills: "Skills", work: "Work", contact: "Contact" },
    resume: "Resume",
    email: "Email",
    menu: "Menu",
    menuTitle: "Sections",
    closeMenu: "Close menu",
    mainLabel: "Main",
    stickyLabel: "Quick links",
  },
  recruiter: {
    skipToWork: "⏩ Skip to work",
    barLabel: "Recruiter mode",
    links: { work: "Work", experience: "Experience" },
    exit: "✕ Exit recruiter mode",
  },
  // Spec §2 item 8, corrected to match how the site is actually built.
  howIBuiltThis: {
    trigger: "How I built this ✦",
    title: "How I built this",
    description: "A quick tour of the engineering behind this site.",
    points: [
      "React 19 + TypeScript + Vite, styled with Tailwind CSS v4 and shadcn/ui; about 160 KB of gzipped JS",
      "Scroll-driven day → night: the sky, meadow, creatures and cursors are drawn on <canvas> from hand-made sprite maps",
      "Organic sky: 2-octave value noise warps the colour lookup, with 4×4 Bayer ordered dithering",
      "Up to 150 butterflies with wander and flee steering, drawn from a pre-rendered sprite atlas",
      "Accessibility: reduced-motion mode, touch fallback, keyboard focus, normal-cursor toggle, recruiter mode",
      "Pure logic is unit-tested with Vitest; lint, tests and build run in GitHub Actions before every deploy",
    ],
    sourceLabel: "Source code on GitHub",
    close: "Close",
  },
  // Not in spec §10: label for the cursor switch (spec §7).
  cursor: {
    normalCursor: "Normal cursor",
  },
  // Not in spec §10: case-study page copy (spec §2b).
  caseStudy: {
    allWork: "← All work",
    backToAll: "Back to all work",
    previous: "← Previous project",
    next: "Next project →",
    pagerLabel: "More projects",
    sections: {
      problem: "The problem",
      whatIDid: "What I did",
      result: "Result",
    },
    facts: { role: "Role", timeline: "Timeline", team: "Team", tools: "Tools" },
    confidential: "Visuals are recreated to respect confidentiality.",
    sampleData: "Sample data",
    titleSuffix: " · Chahhat Pandit",
  },
  // Poster Studio page copy, from the approved board (docs/designs/02-poster-studio-desktop.png).
  posterStudio: {
    topBar: "Chahhat Pandit · Personal project",
    eyebrow: "Personal project · UI/UX design + development",
    tagline: "Make a poster from rules, not brushes.",
    intro:
      "A small web tool I designed and built. Pick a pattern, a palette and a seed, and the poster draws itself. Every poster has a number, so the same settings always make the same poster.",
    codeLink: "View the code on GitHub",
    codeUrl: "https://github.com/chahhatp/chahhat_portfolio/tree/main/src/projects/poster-studio",
    tool: {
      label: "Poster Studio, a working tool",
      appName: "Poster Studio",
      undo: "Undo",
      exportPng: "Export PNG",
      exported: "Exported",
      exportFailed: "Couldn't export the poster. Please try again.",
      controls: "Controls",
      controlsTitle: "Poster controls",
      controlsDescription: "Pattern, palette, density, seed and title.",
      pattern: "Pattern",
      patterns: { dots: "Golden dots", waves: "Waves", tiles: "Tiles" },
      palette: "Palette",
      palettes: { garden: "Garden", shirty: "Shirty", rootine: "Rootine", mono: "Mono" },
      density: "Density",
      seed: "Seed",
      seedPrefix: "No.",
      seedError: "Use a whole number from 0 to 9999.",
      shuffle: "Shuffle",
      title: "Title",
      characters: "characters",
      limitReached: "limit reached",
      guides: "Show golden-ratio guides",
      posterLabel: "Poster preview",
    },
    problem: {
      eyebrow: "The problem",
      title: "Generative art lives in code",
      cards: [
        {
          title: "What I saw",
          body: "Tools for pattern art are either code editors or sliders with no limits. Designers bounce off the first; the second makes mush.",
        },
        {
          title: "The goal",
          body: "A good-looking poster in under a minute, with only five controls and no wrong answers.",
        },
      ],
    },
    personas: {
      eyebrow: "Who it's for",
      items: [
        {
          name: "The design student",
          body: "Wants striking posters for a portfolio, can't code. Needs: start from something good, then make it hers.",
        },
        {
          name: "The developer",
          body: "Wants a nice header image for a blog or a talk. Needs: fast, and the same result every time.",
        },
      ],
    },
    decisions: {
      eyebrow: "Design decisions",
      title: "Five choices that shaped it",
      items: [
        {
          title: "The seed is visible",
          body: '"No. 0042" is printed on the poster, so a result can always be found again.',
        },
        {
          title: "Five controls only",
          body: "Pattern, palette, density, seed, title. Every combination looks intentional.",
        },
        {
          title: "Undo everything",
          body: "Shuffling is scary if you lose a good one. Undo makes exploring safe.",
        },
        {
          title: 'Live, never "apply"',
          body: "The poster redraws as you move the slider, so cause and effect are obvious.",
        },
        {
          title: "Guides on demand",
          body: "Golden-ratio guides teach layout without cluttering the poster.",
        },
      ],
    },
    flow: {
      eyebrow: "User flow",
      label: "User flow",
      steps: [
        "Pick a pattern",
        "Pick a palette",
        "Shuffle until it clicks",
        "Add a title",
        "Export",
      ],
    },
    designSystem: {
      eyebrow: "Design system",
      title: "Components, with every state",
      button: {
        title: "Button",
        label: "Export",
        secondary: "Undo",
        states: { default: "Default", hover: "Hover", focus: "Focus", disabled: "Disabled" },
      },
      segmented: {
        title: "Segmented control",
        items: ["Selected", "Rest", "Hover"],
        note: "One choice at a time, announced as a radio group.",
      },
      textField: {
        title: "Text field",
        value: "Golden hour",
        states: { default: "default", focus: "focus", limit: "limit" },
        limitValue: "Golden hour by the sea",
      },
      tokens: {
        title: "Tokens",
        note: "Signal blue #2D4BFF · Highlight #FFD23F · Paper #F4F1EA. Bricolage Grotesque for display, IBM Plex for the UI. Radius 8, borders 1px ink.",
      },
    },
    code: {
      eyebrow: "The code",
      title: "Same seed, same poster",
      body: "A seeded random generator means a poster is just its settings. The UI is three React components; each pattern is a pure function from settings to SVG shapes, which makes them easy to test.",
      link: "Read it on GitHub",
      snippet: `<PosterStudio>
  <Toolbar onUndo onExport />
  <ControlPanel settings onChange />
  <PosterCanvas settings guides />
</PosterStudio>

const rng = createRng(settings.seed); // mulberry32
const shapes = PATTERNS[settings.pattern](
  { density, colors, box }, rng,
); // pure: same input, same poster`,
    },
  },
  // Rootine page copy, from the approved board (docs/designs/04-rootine-desktop.png).
  // Keep It Shirty page copy, from the approved board (docs/designs/03-keep-it-shirty-desktop.png).
  shirty: {
    topBar: "Chahhat Pandit · Personal project",
    eyebrow: "Personal project · Brand identity",
    tagline: "One shirt for every time, everywhere.",
    intro:
      "An online store for women's loose, relaxed-fit shirts, with tote bags to carry the day. Every shirt hides a small stitched heart in its inseam. I designed the identity end to end and set every rule with the golden ratio: the logo, the palette, the type and the spacing.",
    chips: {
      role: "Role: brand designer",
      tools: "Tools: Figma, Illustrator",
      team: "Team: solo",
      timeline: "Timeline: {timeline}",
    },
    codeUrl: "https://github.com/chahhatp/chahhat_portfolio/tree/main/src/projects/keep-it-shirty",
    colours: {
      heartPink: "Heart pink",
      blush: "Blush",
      forest: "Forest",
      tangerine: "Tangerine",
      cottonWhite: "Cotton white",
      pinkStripe: "Pink stripe",
    },
    playground: {
      title: "Play with the shirt",
      hint: "Tap the collar. Tap the top button. Then peek inside.",
      colourLabel: "Shirt colour",
      peek: "Peek at the inseam",
      collar: "Pop the collar",
      button: "Undo the button",
      tote: "Add the tote",
      art: "A {colour} shirt",
      artCollar: "collar popped",
      artButton: "top button undone",
      artInseam: "the side seam folded open to show the stitched heart",
      artTote: "with the heart-mark tote",
    },
    brief: [
      {
        eyebrow: "The problem",
        title: "Loose shirts, wrong cut",
        body: "Women love the easy fit of a big shirt, but men's shirts aren't cut, coloured or sized for them.",
      },
      {
        eyebrow: "The idea",
        title: "One shirt, everywhere",
        body: "One relaxed shirt for the office, the café, the airport and a night out, with a tote that matches. Made with love, and it shows on the inside.",
      },
      {
        eyebrow: "Who it's for",
        title: "City women, 22–30",
        body: "Early-career and creative. They find brands in reels and buy when a brand feels real and the risk is low.",
      },
    ],
    mark: {
      eyebrow: "The mark",
      title: "A heart, sewn in one thread",
      body: "One line of thread loops into a heart and ends in a button. I rebuilt it on golden-ratio circles so every curve has a reason: the big lobe has radius R, the small loop R/φ, the button R/φ³ and the thread R/φ⁴.",
      show: "Show the construction",
      hide: "Hide the construction",
      labels: { big: "R", small: "R/φ", button: "R/φ² · button R/φ³" },
      logo: "The Keep It Shirty heart mark",
      colourways: "Colourways",
      colourwayNames: ["White on pink", "Pink on forest", "App icon", "Forest on blush"],
      lockups: "Wordmark lockups",
      lockupTagline: "One shirt · every time · everywhere",
    },
    colour: {
      eyebrow: "Colour, by the golden ratio",
      title: "Three hues, 137.5° apart",
      wheel:
        "Colour wheel: heart pink at 327°, tangerine two golden-angle steps on, forest one more",
      wheelNote:
        "Start at heart pink (327°) and add the golden angle, 137.5°, again and again. Two steps out lands on tangerine; one more lands on forest green.",
      swatches: [
        { name: "Heart pink", note: "#E0007A · 327°" },
        { name: "Forest", note: "#0E3A29 · 157.3°" },
        { name: "Tangerine", note: "#FF6214 · 19.8°" },
        { name: "Cream", note: "#FFF3ED · ground" },
      ],
      areaTitle: "Area split: each share is the last one ÷ φ",
      area: { cream: "61.8% cream", pink: "23.6% pink", forest: "9%", tangerine: "5.6% tangerine" },
      areaNote: "Forest 9% and tangerine 5.6% split the last 14.6% by φ again.",
      tintsTitle: "Pink tints: each step closes the gap to white by 61.8%",
    },
    type: {
      eyebrow: "Type scale · 16 × φ",
      samples: ["Shirty.", "Big shirt energy", "The Chai Break", "Relaxed fit, dropped shoulders"],
      body: "100% cotton poplin, pre-washed. Fraunces for headlines, DM Sans for everything else.",
      sizes: "Sizes: 110 · 68 · 42 · 26 · 16 px.",
      spacingEyebrow: "Spacing · Fibonacci",
      spacingNote:
        "Every gap, padding and radius on this page comes from this scale. Voice: bold, cheeky, warm, like her best friend texting.",
    },
    moments: {
      eyebrow: "One shirt, every moment",
      title: "Pick a moment",
      sameShirt: "Same shirt: Heart pink.",
      items: [
        {
          id: "monday",
          name: "The Monday Meeting",
          when: "9:30 AM · Office",
          body: "Buttoned up, collar down, tucked into the matching trouser. The tote holds the laptop.",
        },
        {
          id: "chai",
          name: "The Chai Break",
          when: "4:30 PM · Café",
          body: "Sleeves rolled, top button open, one side tucked into wide-leg jeans. The tote holds a book.",
        },
        {
          id: "checkout",
          name: "The Late Checkout",
          when: "11:00 AM · Airport",
          body: "Worn open over a white tee with joggers. Roomy enough to nap in; the tote fits in the overhead bin.",
        },
        {
          id: "night",
          name: "The Night Out",
          when: "9:00 PM · Night out",
          body: "Collar popped, knotted at the waist over a black skirt, gold hoops. The tote stays home tonight.",
        },
      ],
    },
    range: {
      eyebrow: "The range",
      title: "Shirts. And one tote.",
      items: [
        {
          name: "The Everyday",
          body: "Clean, relaxed shirts in colours men's shirts don't come in.",
        },
        {
          name: "The Weekend",
          body: "Bolder colours and the pink stripe, cut a little longer.",
        },
        {
          name: "The Office",
          body: "A crisper cut for work days, with an optional matching trouser.",
        },
        {
          name: "The Tote",
          body: "Canvas, roomy enough for a laptop and a spare shirt.",
        },
      ],
    },
    signatures: {
      label: "Signatures",
      items: [
        {
          title: "A heart in the inseam",
          body: "Every shirt has the mark stitched inside its side seam. You know it's there; everyone else just sees a great shirt.",
        },
        {
          title: "Named after moments",
          body: 'Shirts are called "The Chai Break" or "The Late Checkout", never product codes.',
        },
        { title: "Doorstep returns", body: "If it doesn't fit, we pick it up from your door." },
      ],
    },
    store: {
      eyebrow: "Storefront UX",
      title: "Shop it for real",
      intro:
        'Loose shirts make sizing scary, so the store\'s main job is to answer "which size?" before she has to ask. Try the whole path: pick a colour, use the size finder, add to bag, check out.',
      label: "Keep It Shirty shop, a working prototype",
      steps: { shirt: "Shirt", bag: "Bag", address: "Address", done: "Done" },
      stepsLabel: "Checkout progress",
      stepCurrent: "{step} (current step)",
      product: {
        collection: "The Everyday",
        name: "The Chai Break",
        fabric: "100% cotton poplin",
        colour: "Colour: {colour}",
        colourLabel: "Colour",
        size: "Size",
        soldOut: "{size}, sold out",
        findSize: "Not sure? Find my size",
        addToBag: "Add to bag",
        sizeError: "Pick a size first. Not sure? Use “Find my size” above.",
        returns: "Wrong size? We pick it up from your door, free.",
        art: "The Chai Break shirt in {colour}",
      },
      finder: {
        title: "Find my size",
        usual: "Your usual size",
        fit: "How do you like it?",
        fits: { relaxed: "Relaxed", roomy: "Extra roomy" },
        pick: "Our pick: {size}",
        sizedUp: "One size up from your usual, for extra room.",
        same: "Our shirts are cut loose, so your usual size already fits relaxed.",
        capped: "{size} is the roomiest size in stock right now.",
        use: "Use {size}",
        close: "Close",
      },
      bag: {
        title: "Your bag",
        item: "{name} · {colour} · {size}",
        perks: "Free shipping and free doorstep returns",
        keepShopping: "Keep shopping",
        checkout: "Checkout",
      },
      address: {
        title: "Where should it go?",
        guest: "Guest checkout: no account needed.",
        name: "Full name",
        nameError: "Enter the name for the delivery.",
        street: "Address",
        streetError: "Enter the street address.",
        pin: "PIN code",
        pinHint: "6 digits, like 411001",
        errors: {
          empty: "Enter your PIN code.",
          notDigits: "PIN codes only use numbers.",
          tooShort: "PIN codes have 6 digits. This one has {count}.",
          tooLong: "PIN codes have 6 digits. This one has {count}.",
          leadingZero: "PIN codes don't start with 0.",
        },
        back: "Back to bag",
        submit: "Place order",
      },
      done: {
        title: "It's on its way",
        body: "Thanks, {name}. Your shirt ships to {pin}. If it doesn't fit, we pick it up from your door.",
        again: "Shop again",
      },
    },
    process: {
      eyebrow: "UX process",
      title: "From reel to doorstep",
      journey: [
        "Sees a reel",
        "Product page",
        '"Which size?"',
        "Bag",
        "Guest checkout",
        "Doorstep",
      ],
      journeyLabel: "Customer journey",
      decisions: [
        {
          title: "The biggest fear: size",
          body: 'So the size finder sits right next to the size buttons, and the returns promise sits right under "Add to bag".',
        },
        {
          title: "Errors that help",
          body: "No size picked? The message points to the finder. Wrong PIN code? It says exactly what's missing.",
        },
        {
          title: "No account wall",
          body: "Guest checkout and a 3-step progress bar, so she always knows how close she is.",
        },
        {
          title: "Sold out, not hidden",
          body: "Sold-out sizes stay visible but crossed out, so nobody wonders if their size exists.",
        },
      ],
    },
    components: {
      eyebrow: "Store components",
      chip: "Size chip",
      chipStates: ["Rest", "Selected", "Focus", "Sold out"],
      button: "Primary button and field",
      buttonStates: ["Add to bag", "Hover", "Disabled"],
      fieldExample: "4110",
      fieldError: "PIN codes have 6 digits",
    },
    code: {
      eyebrow: "From brand to code",
      title: "The rules become tokens",
      body: "The same golden-ratio rules, exported as design tokens, the way I wire Figma to code at work. The storefront above is built from them: change the shirt colour and every screen follows.",
      snippet: `:root {
  --phi: 1.618;
  --heart-pink: #E0007A;  /* 327°           */
  --tangerine: #FF6214;   /* +2 × 137.5°    */
  --forest: #0E3A29;      /* +3 × 137.5°    */
  --cream: #FFF3ED;
  --space: 8px 13px 21px 34px 55px 89px;
  --type: 16px 26px 42px 68px 110px;
}`,
      cardTitle: "Read the storefront code",
      cardBody:
        "React + TypeScript. Size finder, bag and checkout are small, tested components that read these tokens.",
      link: "View on GitHub",
    },
    learned: {
      eyebrow: "What I learned",
      title: "Three lessons",
      items: [
        {
          title: "A signature sells",
          body: "In a buyer panel, plain shirts didn't stand out. A signature detail plus free doorstep returns took interest from 1 in 6 to 3 in 6. The heart in the inseam is that signature now.",
        },
        {
          title: "No fake hype",
          body: '"200 numbered pieces" read as pressure. Urgency is only ever real, like a launch price with a fixed end date.',
        },
        {
          title: "Rules over taste",
          body: "Building the mark, palette and spacing on φ made every decision explainable, and made the hand-off to code easy.",
        },
      ],
    },
  },
  rootine: {
    topBar: "Chahhat Pandit · Personal project",
    eyebrow: "Personal project · Product design",
    tagline: "Water on time, every time.",
    intro:
      "A plant-care app that knows when each plant is thirsty, so you don't have to remember. I took it from idea to flows to a glass UI in greens and browns, then built the clickable prototype in React.",
    hint: "The phone works: water a plant, open one, or add your own.",
    codeUrl: "https://github.com/chahhatp/chahhat_portfolio/tree/main/src/projects/rootine",
    app: {
      label: "Rootine, a working prototype",
      clock: "9:41",
      greetings: { morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening" },
      todayTitle: "Today",
      progress: "{done} of {total} watered today",
      nothingDue: "Nothing to water today",
      listLabel: "Your plants",
      water: "Water",
      waterLabel: "Water {name}",
      done: "Done",
      status: {
        late: { one: "Thirsty · {n} day late", other: "Thirsty · {n} days late" },
        due: "Due today",
        upcoming: { one: "Next in {n} day", other: "Next in {n} days" },
        done: "Watered just now",
      },
      tabs: { label: "Rootine", today: "Today", add: "+ Add plant" },
      detail: {
        back: "Back to Today",
        moisture: "Moisture",
        moistureNote: "estimated from the schedule",
        every: "Every",
        days: "{n} days",
        amount: "Amount",
        light: "Light",
        tip: "Tip",
        waterNow: "Water now",
        wateredNow: "Watered today",
      },
      add: {
        title: "Add a plant",
        nameLabel: "What's it called?",
        namePlaceholder: "e.g. Kitchen basil",
        nameError: "Give your plant a name first.",
        interval: "Water every",
        intervalHint: "We'll count from today, so water it when you bring it home.",
        submit: "Add plant",
        newPlant: {
          amount: "Not set yet",
          light: "Not set yet",
          tip: "Add care notes once you get to know it.",
        },
      },
      toasts: { watered: "{name} watered", added: "{name} added" },
      // Demo garden: `wateredDaysAgo` is counted back from the visitor's today.
      demoPlants: [
        {
          name: "Boston fern",
          everyDays: 3,
          wateredDaysAgo: 4,
          amount: "A good soak",
          light: "Bright, indirect",
          tip: "Likes humid air: mist the fronds or stand it on a tray of wet pebbles.",
        },
        {
          name: "Monstera",
          everyDays: 7,
          wateredDaysAgo: 7,
          amount: "About 500 ml",
          light: "Bright, indirect",
          tip: "Let the top few centimetres of soil dry out before you water.",
        },
        {
          name: "Pothos",
          everyDays: 5,
          wateredDaysAgo: 5,
          amount: "About 250 ml",
          light: "Low to bright",
          tip: "Droopy leaves mean it's thirsty. It perks up within hours.",
        },
        {
          name: "Snake plant",
          everyDays: 14,
          wateredDaysAgo: 4,
          amount: "A small cup",
          light: "Anywhere",
          tip: "Less is more: soggy soil is the one thing that really hurts it.",
        },
      ],
    },
    problem: [
      {
        eyebrow: "The problem",
        title: "Too much, too little",
        body: "Every plant needs water on its own schedule. People forget some and drown others.",
      },
      {
        eyebrow: "The goal",
        title: "One tap a day",
        body: "Open the app, see who's thirsty, water, tap. Everything else can wait for the plant's own page.",
      },
    ],
    flow: {
      eyebrow: "User flow",
      title: "From reminder to watered",
      steps: [
        { title: "Morning nudge", note: '"3 plants are thirsty"' },
        { title: "Today list", note: "Thirsty first" },
        { title: "Water + tap", note: "Schedule resets" },
        { title: "Plant page", note: "Moisture, light, tips" },
      ],
    },
    personas: {
      eyebrow: "Who it's for",
      items: [
        {
          name: "The busy beginner",
          body: "Bought three plants for her first flat. Forgets them in a busy week, then overwaters to make up for it.",
        },
        {
          name: "The plant parent",
          body: "Twenty plants, each with its own needs. Keeps notes in her phone and still mixes them up.",
        },
      ],
    },
    decisions: {
      eyebrow: "Design decisions",
      title: "Small choices, calmer plants",
      items: [
        {
          title: "Thirsty first",
          body: "The list sorts by how late each plant is, so the one that needs you most is always on top.",
        },
        {
          title: "Kind, not guilty",
          body: '"Thirsty · 1 day late", never red alarms. People forget plants; the app shouldn\'t scold them.',
        },
        {
          title: "One button per row",
          body: "Only due plants get a Water button. Everything else is quiet, so there's nothing to misread.",
        },
        {
          title: "Progress you can feel",
          body: '"2 of 3 watered today" fills as you go. Finishing the list feels like a small win.',
        },
      ],
    },
    states: {
      eyebrow: "Components and states",
      title: "One plant row, four moods",
      rowsLabel: "The plant row: thirsty, due, done, upcoming",
      button: { default: "Default", pressed: "Pressed", focus: "Focus", completed: "Completed" },
      fieldLabel: "Name field with its error",
    },
    visual: {
      eyebrow: "Visual system",
      title: "Frosted glass over a garden",
      swatchesTitle: "Greens grow, browns hold",
      swatches: [
        { key: "moss", name: "Moss", role: "" },
        { key: "leaf", name: "Leaf", role: "actions" },
        { key: "fern", name: "Fern", role: "" },
        { key: "sage", name: "Sage", role: "" },
        { key: "bark", name: "Bark", role: "text" },
        { key: "soil", name: "Soil", role: "" },
        { key: "clay", name: "Clay", role: "pots" },
        { key: "linen", name: "Linen", role: "glass" },
      ],
      recipe: {
        title: "The glass recipe",
        body: "Linen at 78% opacity · 21px blur · 1px white edge at 60%. Dark glass: the garden ground at 50%.",
      },
      readable: {
        title: "Glass that stays readable",
        body: "Glass is pretty but risky. Text never sits on thin glass: light cards are 78% opaque with bark text, dark ones 50% opaque with linen text, so every line passes 4.5:1 whatever's behind it. A test checks it.",
      },
      type: {
        title: "Instrument Serif",
        body: "for names and moments; Manrope for everything you tap.",
      },
    },
    code: {
      eyebrow: "Built, not just drawn",
      title: "A real React prototype",
      body: 'The prototype runs on real schedule logic: each plant stores how often it needs water and when it last got some, and "thirsty" is worked out from that. The glass recipe lives in tokens, so Figma and code stay in step.',
      link: "View the code on GitHub",
      prototypeLink: "Open the live prototype",
      snippet: `const isThirsty = (plant, today) =>
  daysSince(plant.lastWatered, today)
    >= plant.everyDays;

.glass-light {
  background: rgb(244 239 227 / 0.78);
  backdrop-filter: blur(21px);
  border: 1px solid rgb(255 255 255 / 0.6);
}`,
    },
  },
  // For absolute Open Graph image URLs once the site is live (spec §2b).
  siteUrl: "https://chahhatp.github.io/chahhat_portfolio/",
  // City Light page copy, from the game's README (github.com/chahhatp/city-light).
  cityLight: {
    tagline: "When light dies, something awakens.",
    playLabel: "Play the game",
    playUrl: "https://chahhatp.github.io/city-light/",
    codeLabel: "View the code on GitHub",
    codeUrl: "https://github.com/chahhatp/city-light",
    sections: {
      game: "The game",
      goal: "How to play",
      controls: "Controls",
      built: "How it's built",
    },
    premise:
      "A top-down survival horror game set in a medieval Indian city that has fallen into darkness. You aren't a character: you are a small floating light. Guide it through stone streets, courtyards and stepwells to push back the dark, rescue survivors, fight what hunts in the shadows and restore power to the city.",
    goal: "Find the 3 missing electrical components (Main Fuse, Voltage Regulator, Power Switch), bring them to the Central Power Plant and switch the city's lights back on.",
    alongTheWay: [
      "Light up the city: activate 19 light sources, from oil lamps and braziers to street lanterns, to make your light stronger.",
      "Find weapons: a Dagger, Short Sword, Indian Talwar and Heavy Sword are hidden around the city.",
      "Fight 10 monsters of 4 kinds: fast Stalkers, aggressive Ravagers, slow Brutes that block narrow streets, and Possessed spirits that dim your light.",
      "Save 6 survivors before monsters drag them off to their lairs.",
      "Stay alive: monsters drain your light's health, and it flickers and dims as it weakens.",
    ],
    replay:
      "The component locations change every game, and progress saves automatically in your browser.",
    controls: [
      { input: "Mouse move, or arrow keys", action: "Move your light through the streets" },
      { input: "Left click", action: "Interact, collect, attack, or send out a light pulse" },
      { input: "1 – 4", action: "Switch weapon" },
      { input: "Esc", action: "Pause" },
      { input: "M", action: "Mute or unmute audio" },
    ],
    built: [
      "The whole city on one screen: a fixed top-down 3D view of 400+ procedurally laid-out buildings across 7 districts.",
      "Real-time lighting: dynamic point lights, shadows and a darkness layer that reveals the city only where light reaches.",
      "Monster AI: a 10-state behaviour system (patrol, investigate, chase, attack, abduct, flee…) with A* pathfinding along the streets.",
      "Procedural art: materials, textures and geometry are generated in code, with no image files.",
      "Generated sound: all audio is synthesised at runtime with the Web Audio API.",
      "Built for performance: instanced and batched geometry, frame loops that avoid allocations, quality settings and automatic save and load.",
    ],
  },
  // Not in spec §10: copy for the 404 page (spec §2b), kept here so no text lives in components.
  notFound: {
    title: "This butterfly flew away",
    pageTitle: "Page not found · Chahhat Pandit",
    homeLink: "Back to the garden",
  },
  // Not in spec §10: shown while a case-study page's code loads on a first visit.
  routeLoading: "Loading…",
};
