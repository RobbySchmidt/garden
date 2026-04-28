# Wildgarten Material You Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bestehende Wildgarten-Single-Page-Site auf das in [docs/superpowers/specs/2026-04-27-wildgarten-m3-redesign-design.md](../specs/2026-04-27-wildgarten-m3-redesign-design.md) beschriebene Material-You-Designsystem („Erde-Rot") umstellen — inkl. neuer Tonal-Palette, Bricolage × Inter Tight, organischer Hero-Shape und 12 photorealistischer Pollinations-Bilder statt SVG-Illustrationen.

**Architecture:** Nuxt 4 + Vue 3 + Tailwind CSS v4 + shadcn-vue (bestehender Stack). M3-Token werden im `@theme`-Block der Tailwind-CSS-Datei deklariert; shadcn-Variablen mappen auf die M3-Token. Bilder kommen statisch aus `public/images/`, vorgenerierte Pollinations-Assets, abgerufen über ein einmal laufendes Node-Skript. Section-Komponenten werden in-place überarbeitet, die 12 SVG-Illustrationen restlos entfernt.

**Tech Stack:** Nuxt 4.4, Vue 3.5, TypeScript, Tailwind CSS 4.2 (`@theme`-Tokens), shadcn-vue (Button, Card, Input), Google Fonts (Bricolage Grotesque, Inter Tight, Material Symbols Outlined), Pollinations.ai (Flux), Node.js (für Asset-Skript via `node:fs`/`node:fetch`).

**Hinweise vor Beginn:**
- Das Repo hat (Stand 2026-04-27) **noch keinen Commit**. Task 1 legt einen Baseline-Commit des aktuellen Standes an, damit alle weiteren Tasks sauber „diff & commit" arbeiten können.
- Es existiert keine Test-Infrastruktur (kein Vitest, kein Playwright), und die Spec verzichtet bewusst darauf. Die Tasks verifizieren stattdessen mit (a) Datei-Existenz-Checks, (b) Grep auf erwartete Strings und (c) am Ende einer manuellen Browser-Verifikation durch den User. **Der Dev-Server wird nicht eigenständig gestartet** — der User entscheidet, wann `yarn dev` läuft.
- Frequente Commits, ein Commit pro Task. Commit-Messages auf Deutsch, knapp, im Imperativ.

---

## Datei-Übersicht

**Bleibt (wird modifiziert):**
- `app/assets/css/tailwind.css` — komplett neu (Task 2)
- `app/data/arten.ts` — Datenform geändert (Task 4)
- `shared/types/art.ts` — Typ geändert (Task 4)
- `app/components/Header.vue` (Task 6)
- `app/components/Hero.vue` (Task 7)
- `app/components/ThemenKarten.vue` (Task 8)
- `app/components/ArtenkarteCard.vue` (Task 9)
- `app/components/Artenportraits.vue` (Task 10)
- `app/components/ZitatBlock.vue` (Task 11)
- `app/components/TagebuchVorschau.vue` (Task 12)
- `app/components/SiteFooter.vue` (Task 13)
- `app/pages/index.vue` (Task 14, ggf. Spot-Anpassung)
- `package.json` — neues npm-Script `fetch-images` (Task 3)

**Neu:**
- `public/images/*.jpg` × 12 (Task 3)
- `scripts/fetch-images.mjs` (Task 3)
- `app/components/Icon.vue` (Task 5)

**Gelöscht:**
- `app/components/illustrations/HeroIllustration.vue`
- `app/components/illustrations/IgelMini.vue`
- `app/components/illustrations/BieneMini.vue`
- `app/components/illustrations/VogelMini.vue`
- `app/components/illustrations/arten/Rotkehlchen.vue`
- `app/components/illustrations/arten/Igel.vue`
- `app/components/illustrations/arten/Mauerbiene.vue`
- `app/components/illustrations/arten/Tagpfauenauge.vue`
- `app/components/illustrations/arten/Zaunkoenig.vue`
- `app/components/illustrations/arten/Erdkroete.vue`
- `app/components/illustrations/arten/Hummel.vue`
- `app/components/illustrations/arten/Eichhoernchen.vue`
- Anschließend der leere Ordner `app/components/illustrations/` (Task 14)

---

## Task 1 — Baseline-Commit

Den aktuellen, ursprünglichen Stand der Site committen, damit das Redesign auf einer sauberen Git-Basis stattfindet und der User jederzeit zurückspringen kann.

**Files:** keine neuen, alle untracked Dateien werden committet außer Brainstorm-Artefakten (`.superpowers/`) und Standard-Ignore-Pfaden (durch existierende `.gitignore` abgedeckt).

- [ ] **Step 1: Status prüfen — sicherstellen, dass `.superpowers/` ignored ist und nichts Unerwartetes mit committed wird**

Run: `git status --short`

Erwartet: `.superpowers/` taucht **nicht** in der Liste auf (ist über `.gitignore` ausgeschlossen). Aufgelistet sind unter anderem: `.claude/`, `.gitignore`, `README.md`, `app/`, `components.json`, `docs/`, `nuxt.config.ts`, `package.json`, `package-lock.json`, `public/`, `shared/`, `tsconfig.json`, `yarn.lock`.

- [ ] **Step 2: Alles außer ignorierten Pfaden stagen**

Run: `git add -A`

Anschließend `git status --short` — alles in der Liste ist nun mit `A` markiert (Added). Wenn versehentlich `.superpowers/` auftaucht: `git reset HEAD -- .superpowers/` und `.gitignore` korrigieren.

- [ ] **Step 3: Initialen Commit anlegen**

Run:

```bash
git commit -m "$(cat <<'EOF'
chore: Baseline — Wildgarten v1 vor M3-Redesign

Nuxt 4 + shadcn-vue Setup mit der ursprünglichen "Waldlichtung"-
Magazin-Variante: Fraunces/Inter-Tight, warme Erdtöne, 12 SVG-
Illustrationen (Hero + 3 Mini-Banner + 8 Arten), Single-Page mit
Header, Hero, Themen, Artenporträts, Zitat, Tagebuch, Footer.

Diene als Baseline; das M3-Redesign laut
docs/superpowers/specs/2026-04-27-wildgarten-m3-redesign-design.md
folgt in den nächsten Commits.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

- [ ] **Step 4: Verifizieren**

Run: `git log --oneline`

Erwartet: ein Commit, Subject beginnt mit `chore: Baseline`.

---

## Task 2 — Tailwind-Theme auf M3 umstellen

Die komplette `app/assets/css/tailwind.css` wird neu geschrieben: M3-Tonal-Palette „Erde-Rot" als CSS-Variablen, Bricolage Grotesque + Inter Tight + Material Symbols als Fonts, M3-Surface-Variablen, shadcn-Mapping.

**Files:**
- Modify: `app/assets/css/tailwind.css`

- [ ] **Step 1: tailwind.css komplett ersetzen**

Datei-Inhalt von `app/assets/css/tailwind.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght,wdth@12..96,300..700,75..125&family=Inter+Tight:wght@400;500;600&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0..1,0&display=swap');

@import "tailwindcss";

@import "tw-animate-css";

@import "shadcn-vue/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme {
    /* === M3 Erde-Rot Tonal-Palette === */
    --color-p10:  #2A0B00;
    --color-p20:  #5A1F0E;
    --color-p30:  #6E2B19;
    --color-p40:  #8B3A23;
    --color-p50:  #A14E36;
    --color-p60:  #C2674A;
    --color-p70:  #DD8567;
    --color-p80:  #FFB59A;
    --color-p90:  #FFE3D5;
    --color-p95:  #FFEDE5;
    --color-p99:  #FFFBF8;

    /* Sekundär (Sage-Mooshell) */
    --color-s40:  #6B7F5A;
    --color-s60:  #9DB088;
    --color-s90:  #E0E9CC;

    /* Tertiär (Honig-Ocker) */
    --color-t40:  #7A5418;
    --color-t60:  #B58645;
    --color-t90:  #FFEDC9;

    /* Surfaces */
    --color-surf:           #FFF8F4;
    --color-surf-c:         #FFE8DC;
    --color-surf-c-high:    #FBDDCB;
    --color-surf-c-highest: #F4D1BB;

    /* On-/Outline */
    --color-on-surf:        #2A0B00;
    --color-on-surf-var:    #6E2B19;
    --color-outline:        #C2674A;

    /* Schriften */
    --font-display: "Bricolage Grotesque", system-ui, sans-serif;
    --font-sans:    "Inter Tight", system-ui, sans-serif;
    --font-heading: var(--font-display);

    /* Breakpoints */
    --breakpoint-3xl: 120rem;
    --breakpoint-4xl: 128rem;

    /* Fluid font sizes */
    --text-f-lg:  clamp(1rem, 0.97rem + 0.16vw, 1.125rem);
    --text-f-xl:  clamp(1rem, 0.93rem + 0.33vw, 1.25rem);
    --text-f-2xl: clamp(1.125rem, 1.03rem + 0.49vw, 1.5rem);
    --text-f-3xl: clamp(1.545rem, 1.46rem + 0.43vw, 1.875rem);
    --text-f-4xl: clamp(1.75rem, 1.62rem + 0.66vw, 2.25rem);
    --text-f-5xl: clamp(2rem, 1.74rem + 1.32vw, 3rem);
    --text-f-6xl: clamp(2.45rem, 2.11rem + 1.71vw, 3.75rem);
    --text-f-7xl: clamp(2.8rem, 2.35rem + 2.24vw, 4.5rem);
}

@theme inline {
    --color-sidebar-ring: var(--sidebar-ring);
    --color-sidebar-border: var(--sidebar-border);
    --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
    --color-sidebar-accent: var(--sidebar-accent);
    --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
    --color-sidebar-primary: var(--sidebar-primary);
    --color-sidebar-foreground: var(--sidebar-foreground);
    --color-sidebar: var(--sidebar);
    --color-ring: var(--ring);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
    --color-accent-foreground: var(--accent-foreground);
    --color-accent: var(--accent);
    --color-muted-foreground: var(--muted-foreground);
    --color-muted: var(--muted);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-secondary: var(--secondary);
    --color-primary-foreground: var(--primary-foreground);
    --color-primary: var(--primary);
    --color-popover-foreground: var(--popover-foreground);
    --color-popover: var(--popover);
    --color-card-foreground: var(--card-foreground);
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-background: var(--background);
    --radius-sm: calc(var(--radius) - 4px);
    --radius-md: calc(var(--radius) - 2px);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) + 4px);
}

/* === shadcn-vue Variablen → M3-Token === */
:root {
    --background: var(--color-surf);
    --foreground: var(--color-on-surf);
    --card: var(--color-p99);
    --card-foreground: var(--color-on-surf);
    --popover: var(--color-p99);
    --popover-foreground: var(--color-on-surf);
    --primary: var(--color-p40);
    --primary-foreground: var(--color-p95);
    --secondary: var(--color-s40);
    --secondary-foreground: var(--color-p95);
    --muted: var(--color-surf-c);
    --muted-foreground: var(--color-on-surf-var);
    --accent: var(--color-p40);
    --accent-foreground: var(--color-p95);
    --destructive: var(--color-p40);
    --destructive-foreground: var(--color-p95);
    --border: rgb(45 11 0 / 0.10);
    --input: rgb(45 11 0 / 0.15);
    --ring: var(--color-p40);
    --radius: 0.625rem;
}

@layer base {
    * {
        @apply border-border outline-ring/50;
    }
    body {
        background-color: var(--color-surf);
        color: var(--color-on-surf);
        font-family: var(--font-sans);
        font-feature-settings: "ss01", "ss02";
    }
    h1, h2, h3, h4, h5 {
        font-family: var(--font-display);
        font-weight: 600;
        letter-spacing: -0.02em;
    }
    .material-symbols-outlined {
        font-family: 'Material Symbols Outlined';
        font-weight: normal;
        font-style: normal;
        line-height: 1;
        letter-spacing: normal;
        text-transform: none;
        display: inline-block;
        white-space: nowrap;
        direction: ltr;
        -webkit-font-feature-settings: 'liga';
        -webkit-font-smoothing: antialiased;
    }
}

@utility eyebrow {
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-p40);
    font-weight: 500;
}

@utility italic-accent {
    font-style: italic;
    color: var(--color-p40);
    font-variation-settings: "opsz" 96, "wdth" 110;
}
```

Verwende den `Write`-Tool für die komplette Ersetzung. Wichtig: shadcn-vue CLI darf nicht mehr ausgeführt werden — es würde die Datei rückgängig machen. Diese Hinweis-Notiz ist kein Code-Bestandteil.

- [ ] **Step 2: Datei-Inhalt verifizieren**

Run: `grep -c "color-p40\|color-surf\|Bricolage\|Material Symbols" app/assets/css/tailwind.css`

Erwartet: Zahl ≥ 4 (alle vier Strings müssen mindestens einmal vorkommen).

- [ ] **Step 3: Commit**

```bash
git add app/assets/css/tailwind.css
git commit -m "$(cat <<'EOF'
feat(theme): M3 Erde-Rot Tonal-Palette + Bricolage/Inter Tight/Material Symbols

Tailwind v4 @theme-Block mit Primary-/Sekundär-/Tertiär-Tonal-Tokens
plus Surface-Container-Stack. shadcn-Variablen mappen auf M3-Token.
Body-Font Inter Tight, Headlines Bricolage Grotesque, Material
Symbols Outlined als Iconfont. eyebrow- und italic-accent-Utilities
für wiederkehrende Akzent-Patterns.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 3 — Bild-Pipeline (`scripts/fetch-images.mjs`) und 12 Bilder generieren

Ein einmal laufendes Node-Skript, das alle 12 Pollinations-Bilder herunterlädt und unter `public/images/` ablegt. Skript ist idempotent (überspringt vorhandene Dateien) und kann mit `--force` erzwungen werden.

**Files:**
- Create: `scripts/fetch-images.mjs`
- Modify: `package.json` (npm-Script `fetch-images`)
- Create: `public/images/hero-meadow.jpg`
- Create: `public/images/thema-igel.jpg`
- Create: `public/images/thema-bienen.jpg`
- Create: `public/images/thema-voegel.jpg`
- Create: `public/images/rotkehlchen.jpg`
- Create: `public/images/igel.jpg`
- Create: `public/images/mauerbiene.jpg`
- Create: `public/images/tagpfauenauge.jpg`
- Create: `public/images/zaunkoenig.jpg`
- Create: `public/images/erdkroete.jpg`
- Create: `public/images/hummel.jpg`
- Create: `public/images/eichhoernchen.jpg`

- [ ] **Step 1: Skript erstellen**

Datei `scripts/fetch-images.mjs`:

```js
#!/usr/bin/env node
/**
 * Lädt 12 Wildgarten-Bilder von Pollinations.ai (Flux) und legt sie in
 * public/images/ ab. Idempotent: vorhandene Dateien werden übersprungen,
 * außer --force ist gesetzt.
 *
 * Aufruf:
 *   node scripts/fetch-images.mjs
 *   node scripts/fetch-images.mjs --force
 */

import { mkdir, writeFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(__dirname);
const OUT_DIR = join(ROOT, "public", "images");

const FORCE = process.argv.includes("--force");

const ASSETS = [
  {
    slug: "hero-meadow",
    width: 1024,
    height: 1024,
    seed: 42,
    prompt:
      "wildflower meadow at golden hour, soft natural light, red poppies and wild herbs, hedgerow in soft blurred background, photorealistic, editorial magazine photography, shallow depth of field, warm muted earth tones",
  },
  {
    slug: "thema-igel",
    width: 1280,
    height: 360,
    seed: 510,
    prompt:
      "close-up of fallen oak leaves and ferns on a forest floor in autumn, golden hour, photorealistic, no animal visible, warm muted earth tones, shallow depth of field",
  },
  {
    slug: "thema-bienen",
    width: 1280,
    height: 360,
    seed: 511,
    prompt:
      "a wild bee insect hotel made of bamboo and drilled wood blocks among flowering herbs, soft natural light, photorealistic, editorial garden photography, warm muted tones",
  },
  {
    slug: "thema-voegel",
    width: 1280,
    height: 360,
    seed: 512,
    prompt:
      "a wooden bird feeder with seeds hanging from a branch in a hedgerow, soft natural light, photorealistic, editorial garden photography, warm muted earth tones",
  },
  {
    slug: "rotkehlchen",
    width: 900,
    height: 900,
    seed: 23,
    prompt:
      "european robin Erithacus rubecula perched on moss-covered branch, soft natural morning light, very shallow depth of field, photorealistic, nature photography, warm muted palette, detailed feathers",
  },
  {
    slug: "igel",
    width: 900,
    height: 900,
    seed: 87,
    prompt:
      "european hedgehog Erinaceus europaeus walking through autumn leaves and ferns, golden hour light, close-up, photorealistic, warm earth tones, soft natural light, shallow depth of field",
  },
  {
    slug: "mauerbiene",
    width: 900,
    height: 900,
    seed: 145,
    prompt:
      "gehörnte Mauerbiene Osmia cornuta on a flowering apple twig, photorealistic macro, soft natural light, shallow depth of field, warm muted earth tones, detailed wings and fur",
  },
  {
    slug: "tagpfauenauge",
    width: 900,
    height: 900,
    seed: 178,
    prompt:
      "european peacock butterfly Aglais io with wings open on a wild meadow flower, photorealistic close-up, soft natural light, shallow depth of field, warm muted palette",
  },
  {
    slug: "zaunkoenig",
    width: 900,
    height: 900,
    seed: 222,
    prompt:
      "european wren Troglodytes troglodytes with raised tail on a small twig in dense undergrowth, soft morning light, very shallow depth of field, photorealistic, nature photography, warm muted palette",
  },
  {
    slug: "erdkroete",
    width: 900,
    height: 900,
    seed: 287,
    prompt:
      "european common toad Bufo bufo on damp earth among wet leaves, golden eyes, soft overcast light, photorealistic close-up, very shallow depth of field, naturalistic earth tones",
  },
  {
    slug: "hummel",
    width: 900,
    height: 900,
    seed: 119,
    prompt:
      "red-tailed bumblebee on a red poppy flower, extreme macro photography, pollen visible on fur, soft warm natural light, very shallow depth of field, photorealistic, editorial",
  },
  {
    slug: "eichhoernchen",
    width: 900,
    height: 900,
    seed: 333,
    prompt:
      "red squirrel Sciurus vulgaris sitting on a moss-covered tree branch holding a nut, soft natural light, very shallow depth of field, photorealistic, nature photography, warm muted earth tones",
  },
];

function buildUrl(asset) {
  const params = new URLSearchParams({
    width: String(asset.width),
    height: String(asset.height),
    model: "flux",
    seed: String(asset.seed),
    nologo: "true",
  });
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(asset.prompt)}?${params}`;
}

async function fileExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function fetchOne(asset) {
  const out = join(OUT_DIR, `${asset.slug}.jpg`);
  if (!FORCE && (await fileExists(out))) {
    console.log(`  skip   ${asset.slug}.jpg (existiert)`);
    return { ok: true, skipped: true };
  }

  const url = buildUrl(asset);
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      console.log(`  fetch  ${asset.slug}.jpg (Versuch ${attempt})…`);
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 5_000) throw new Error(`zu klein (${buf.length} bytes)`);
      await writeFile(out, buf);
      console.log(`  ok     ${asset.slug}.jpg (${buf.length} bytes)`);
      return { ok: true, skipped: false };
    } catch (err) {
      console.log(`  warn   ${asset.slug}.jpg fehlgeschlagen: ${err.message}`);
      if (attempt === 2) return { ok: false, error: err.message };
    }
  }
  return { ok: false };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  console.log(`Pollinations → ${OUT_DIR}${FORCE ? " (force)" : ""}`);
  let okCount = 0;
  let skipCount = 0;
  let failCount = 0;
  for (const asset of ASSETS) {
    const r = await fetchOne(asset);
    if (r.ok && r.skipped) skipCount++;
    else if (r.ok) okCount++;
    else failCount++;
  }
  console.log(`\nfertig: ${okCount} neu, ${skipCount} übersprungen, ${failCount} fehlgeschlagen`);
  if (failCount > 0) process.exit(1);
}

main();
```

- [ ] **Step 2: npm-Script in `package.json` ergänzen**

`package.json` öffnen, im `"scripts"`-Block die Zeile

```json
"postinstall": "nuxt prepare"
```

ersetzen durch

```json
"postinstall": "nuxt prepare",
"fetch-images": "node scripts/fetch-images.mjs"
```

(Komma am Ende der `postinstall`-Zeile beachten.)

- [ ] **Step 3: Skript ausführen — alle 12 Bilder herunterladen**

Run: `node scripts/fetch-images.mjs`

Erwartet: 12 Zeilen `ok …`. Dauer: ca. 1–4 Minuten je nach Pollinations-Last. Bei vereinzeltem `warn`/`fail`: Skript erneut starten — vorhandene Dateien werden übersprungen, nur fehlende neu geholt.

- [ ] **Step 4: Bilder-Existenz verifizieren**

Run: `ls -la public/images/`

Erwartet: 12 `.jpg`-Dateien (`hero-meadow.jpg`, `thema-igel.jpg`, `thema-bienen.jpg`, `thema-voegel.jpg`, `rotkehlchen.jpg`, `igel.jpg`, `mauerbiene.jpg`, `tagpfauenauge.jpg`, `zaunkoenig.jpg`, `erdkroete.jpg`, `hummel.jpg`, `eichhoernchen.jpg`), jede typischerweise 40–150 KB groß.

- [ ] **Step 5: Commit**

```bash
git add scripts/fetch-images.mjs package.json public/images/
git commit -m "$(cat <<'EOF'
feat(images): Pollinations-Asset-Pipeline + 12 generierte Bilder

scripts/fetch-images.mjs lädt 12 photorealistische Bilder
(Hero-Wiese, 3 Themen-Banner, 8 Arten) per Flux-Modell von
Pollinations.ai und schreibt sie nach public/images/.
Idempotent — überspringt vorhandene Dateien, --force erzwingt
neu-laden. Über npm run fetch-images aufrufbar.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 4 — Datentyp und Datenmodell aktualisieren

Der Typ `Art` verliert das `illustration`-Komponentenfeld und bekommt stattdessen `image: { src, alt }`. `app/data/arten.ts` wird umgeschrieben — keine Komponenten-Imports mehr, dafür Bildpfade.

**Files:**
- Modify: `shared/types/art.ts`
- Modify: `app/data/arten.ts`

- [ ] **Step 1: `shared/types/art.ts` ersetzen**

Datei-Inhalt:

```ts
export type ArtKategorie =
  | "Vogel"
  | "Säugetier"
  | "Wildbiene"
  | "Schmetterling"
  | "Amphibie";

export type Art = {
  slug: string;
  name: string;
  latein: string;
  kategorie: ArtKategorie;
  groesse: string;
  lebensraum: string;
  aktiv: string;
  image: { src: string; alt: string };
};
```

Der bisherige `Component`-Import und das `illustration`-Feld werden vollständig entfernt.

- [ ] **Step 2: `app/data/arten.ts` ersetzen**

Datei-Inhalt:

```ts
import type { Art } from "#shared/types/art";

export const arten: Art[] = [
  {
    slug: "rotkehlchen",
    name: "Rotkehlchen",
    latein: "Erithacus rubecula",
    kategorie: "Vogel",
    groesse: "14 cm",
    lebensraum: "Hecke, Unterholz",
    aktiv: "Ganzjährig",
    image: {
      src: "/images/rotkehlchen.jpg",
      alt: "Rotkehlchen auf einem moosbewachsenen Zweig",
    },
  },
  {
    slug: "igel",
    name: "Igel",
    latein: "Erinaceus europaeus",
    kategorie: "Säugetier",
    groesse: "25 cm",
    lebensraum: "Laubhaufen, Hecken",
    aktiv: "Dämmerung, Nacht",
    image: {
      src: "/images/igel.jpg",
      alt: "Igel im herbstlichen Laub",
    },
  },
  {
    slug: "mauerbiene",
    name: "Gehörnte Mauerbiene",
    latein: "Osmia cornuta",
    kategorie: "Wildbiene",
    groesse: "12 mm",
    lebensraum: "Totholz, Lehmwände",
    aktiv: "März – Mai",
    image: {
      src: "/images/mauerbiene.jpg",
      alt: "Gehörnte Mauerbiene auf einer Apfelblüte",
    },
  },
  {
    slug: "tagpfauenauge",
    name: "Tagpfauenauge",
    latein: "Aglais io",
    kategorie: "Schmetterling",
    groesse: "6 cm Spw.",
    lebensraum: "Brennnessel, Sommerflieder",
    aktiv: "März – Oktober",
    image: {
      src: "/images/tagpfauenauge.jpg",
      alt: "Tagpfauenauge mit geöffneten Flügeln auf einer Wiesenblume",
    },
  },
  {
    slug: "zaunkoenig",
    name: "Zaunkönig",
    latein: "Troglodytes troglodytes",
    kategorie: "Vogel",
    groesse: "9 cm",
    lebensraum: "Dichtes Gebüsch",
    aktiv: "Ganzjährig",
    image: {
      src: "/images/zaunkoenig.jpg",
      alt: "Zaunkönig mit aufgestelltem Schwanz auf einem Zweig",
    },
  },
  {
    slug: "erdkroete",
    name: "Erdkröte",
    latein: "Bufo bufo",
    kategorie: "Amphibie",
    groesse: "12 cm",
    lebensraum: "Feuchte Ecken, Teich",
    aktiv: "Dämmerung",
    image: {
      src: "/images/erdkroete.jpg",
      alt: "Erdkröte auf feuchter Erde zwischen Blättern",
    },
  },
  {
    slug: "hummel",
    name: "Erdhummel",
    latein: "Bombus terrestris",
    kategorie: "Wildbiene",
    groesse: "18 mm",
    lebensraum: "Erdhöhlen, Wiesen",
    aktiv: "März – September",
    image: {
      src: "/images/hummel.jpg",
      alt: "Hummel auf einer roten Mohnblüte",
    },
  },
  {
    slug: "eichhoernchen",
    name: "Eichhörnchen",
    latein: "Sciurus vulgaris",
    kategorie: "Säugetier",
    groesse: "25 cm",
    lebensraum: "Hohe Bäume, Hecken",
    aktiv: "Tagsüber",
    image: {
      src: "/images/eichhoernchen.jpg",
      alt: "Eichhörnchen auf einem moosbewachsenen Ast mit einer Nuss",
    },
  },
];
```

- [ ] **Step 3: Verifizieren — keine alten Illustration-Imports mehr in der Datendatei**

Run: `grep -n "illustration\|/illustrations/" app/data/arten.ts`

Erwartet: kein Treffer (Exit-Code 1). Falls doch: weitere Reste entfernen.

- [ ] **Step 4: Commit**

```bash
git add shared/types/art.ts app/data/arten.ts
git commit -m "$(cat <<'EOF'
refactor(data): Art-Typ verwendet image-Pfad statt SVG-Komponente

Der bisherige illustration: Component verschwindet — die acht
Arten verweisen jetzt auf statische Bilder unter /images/<slug>.jpg
mit deutschen Alt-Texten.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 5 — Icon-Komponente für Material Symbols

Kleine Wrapper-Komponente, damit wir Icons konsistent verwenden, ohne den Material-Symbols-Span jedes Mal frei Hand zu schreiben.

**Files:**
- Create: `app/components/Icon.vue`

- [ ] **Step 1: Komponente anlegen**

Datei `app/components/Icon.vue`:

```vue
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    name: string;
    filled?: boolean;
    size?: number;
    weight?: 300 | 400 | 500 | 600 | 700;
  }>(),
  {
    filled: false,
    size: 20,
    weight: 400,
  }
);
</script>

<template>
  <span
    class="material-symbols-outlined"
    :style="{
      fontSize: props.size + 'px',
      fontVariationSettings: `'FILL' ${props.filled ? 1 : 0}, 'wght' ${props.weight}, 'opsz' ${props.size}`,
    }"
    aria-hidden="true"
  >{{ name }}</span>
</template>
```

- [ ] **Step 2: Existenz prüfen**

Run: `grep -c "material-symbols-outlined" app/components/Icon.vue`

Erwartet: Zahl ≥ 1.

- [ ] **Step 3: Commit**

```bash
git add app/components/Icon.vue
git commit -m "$(cat <<'EOF'
feat(ui): Icon-Komponente als Material-Symbols-Wrapper

Kapselt das material-symbols-outlined-Span mit Props für name,
size, filled und weight, damit Icons konsistent in den
Section-Komponenten genutzt werden.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 6 — Header.vue auf M3 umstellen

Sticky Top App Bar mit Material-You-Logo-Mark (asymmetrische Shape) und Pill-Navigation. Der bisherige `bg-pergament/80`-Header wird ersetzt.

**Files:**
- Modify: `app/components/Header.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/Header.vue`:

```vue
<script setup lang="ts">
const navLinks = [
  { label: "Heim", href: "#", active: true },
  { label: "Lebensräume", href: "#lebensraeume" },
  { label: "Pflanzen", href: "#pflanzen" },
  { label: "Tagebuch", href: "#tagebuch" },
];
</script>

<template>
  <header
    class="sticky top-0 z-40 backdrop-blur-md"
    style="background-color: color-mix(in srgb, var(--color-surf) 85%, transparent);"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
      <a href="#" class="flex items-center gap-2.5 group">
        <span
          class="relative inline-flex h-7 w-7 items-center justify-center bg-p40"
          style="border-radius: 50% 60% 50% 60% / 60% 50% 60% 50%;"
        >
          <span class="block h-2 w-2 rounded-full bg-t60" />
        </span>
        <span class="font-display text-[17px] font-semibold tracking-tight text-on-surf"
          style="font-variation-settings: 'opsz' 24, 'wdth' 95;">
          Wildgarten
        </span>
      </a>
      <nav class="hidden items-center gap-1 md:flex">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          :class="[
            'rounded-full px-3.5 py-2 text-[13px] transition-colors',
            link.active
              ? 'bg-p40 text-p95 font-medium'
              : 'text-on-surf-var hover:bg-p90',
          ]"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
```

- [ ] **Step 2: Verifizieren — keine Reste alter Klassen**

Run: `grep -n "tannendunkel\|eichenrinde\|honigholz\|pergament" app/components/Header.vue`

Erwartet: kein Treffer.

- [ ] **Step 3: Commit**

```bash
git add app/components/Header.vue
git commit -m "$(cat <<'EOF'
feat(header): M3 Top App Bar mit Pill-Navigation

Logo-Mark als asymmetrische Signatur-Shape mit Tertiär-Punkt,
Wortmarke in Bricolage. Nav-Links als M3-Pills, aktiver Link in
bg-p40/text-p95, inaktive in text-on-surf-var mit hover bg-p90.
Sticky mit translucentem Surface-Background.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 7 — Hero.vue komplett umbauen

Hero-Sektion bekommt das Signaturelement: organische Shape-Mask mit Hero-Bild, dekorativer Float-Blob, italic-Akzentwort in der Headline. Der bisherige SVG-Import entfällt.

**Files:**
- Modify: `app/components/Hero.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/Hero.vue`:

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button";
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Float-Blob hinter dem Hero -->
    <div
      class="absolute -top-12 -right-24 z-0 hidden h-60 w-60 md:block"
      style="background: var(--color-p90); border-radius: 50% 60% 50% 60% / 60% 50% 60% 50%;"
      aria-hidden="true"
    />
    <div class="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20 md:px-8 md:pt-16 md:pb-28">
      <div class="grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-16">
        <div>
          <span
            class="inline-block rounded-full bg-p90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-p40"
          >
            Ausgabe Nº 04 — Frühling
          </span>
          <h1
            class="font-display text-[44px] leading-[1.0] font-semibold tracking-tight text-p10 sm:text-[56px] md:text-[64px] lg:text-[72px]"
            style="font-variation-settings: 'opsz' 96, 'wdth' 92; letter-spacing: -0.035em;"
          >
            Ein Garten,<br />
            der <em class="italic-accent">atmet,</em><br />
            summt und lebt.
          </h1>
          <p class="mt-7 max-w-[440px] text-[15px] leading-relaxed text-on-surf-var md:text-[16px]">
            Geschichten, Anleitungen und Pflanzporträts für alle, die ihren Garten
            mit Wildbienen, Igeln und Vögeln teilen wollen.
          </p>
          <div class="mt-9 flex items-center gap-3">
            <Button
              as="a"
              href="#tagebuch"
              size="lg"
              class="h-11 rounded-full bg-p40 px-6 text-[14px] font-medium text-p95 hover:bg-p30 tracking-wide"
            >
              Tagebuch lesen →
            </Button>
            <Button
              as="a"
              href="#"
              variant="ghost"
              size="lg"
              class="h-11 rounded-full px-4 text-[14px] font-medium text-p40 hover:bg-p90"
            >
              Über uns
            </Button>
          </div>
        </div>

        <div class="relative">
          <div
            class="aspect-square w-full overflow-hidden bg-t90"
            style="border-radius: 38% 62% 60% 40% / 50% 40% 60% 50%; box-shadow: 0 8px 32px rgba(122, 84, 24, 0.18);"
          >
            <img
              src="/images/hero-meadow.jpg"
              alt="Wildblumenwiese im warmen Goldlicht"
              class="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
```

- [ ] **Step 2: Alten SVG-Import-Pfad nicht mehr referenzieren**

Run: `grep -n "HeroIllustration\|illustrations/" app/components/Hero.vue`

Erwartet: kein Treffer.

- [ ] **Step 3: Commit**

```bash
git add app/components/Hero.vue
git commit -m "$(cat <<'EOF'
feat(hero): organische Shape-Mask mit Hero-Bild + italic-Akzent

Hero-Bild (public/images/hero-meadow.jpg) sitzt in einer
asymmetrischen CSS-Shape mit border-radius 38% 62% 60% 40% / 50%
40% 60% 50% und sichtbarem Schatten. Headline H1 in Bricolage
mit italic-Akzentwort 'atmet'. Eyebrow als Pill in p90/p40,
zwei Buttons (Filled + Text) in M3-Pill-Form. Decorative
Float-Blob im p90-Ton hinter der Shape.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 8 — ThemenKarten.vue auf Surface-Container + Bild-Banner umstellen

Drei Themen-Karten in einem `bg-surf-c`-Surface-Container mit großem Border-Radius. Banner sind echte Bilder statt SVGs.

**Files:**
- Modify: `app/components/ThemenKarten.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/ThemenKarten.vue`:

```vue
<script setup lang="ts">
import { Card, CardContent } from "@/components/ui/card";

const themen = [
  {
    eyebrow: "Igel",
    titel: "Eine Ecke für den Stachelritter",
    lead: "Wo Laubhaufen liegen bleiben dürfen und Komposthaufen zur Kinderstube werden.",
    image: { src: "/images/thema-igel.jpg", alt: "Herbstlaub und Farne auf einem Waldboden" },
  },
  {
    eyebrow: "Wildbienen",
    titel: "Nisthilfen, die wirklich helfen",
    lead: "Welche Materialien Mauerbienen tatsächlich annehmen — und welche nur dekorativ sind.",
    image: { src: "/images/thema-bienen.jpg", alt: "Insektenhotel aus Bambus und Holz im Garten" },
  },
  {
    eyebrow: "Vögel",
    titel: "Ganzjährig füttern oder nicht?",
    lead: "Ein Blick auf die Forschung — und was die Amseln im April brauchen.",
    image: { src: "/images/thema-voegel.jpg", alt: "Hölzernes Vogelfutterhaus mit Sämereien an einem Ast" },
  },
];
</script>

<template>
  <section class="mx-auto max-w-6xl px-6 pb-20 md:px-8">
    <div class="rounded-[32px] bg-surf-c p-5 md:p-8">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="(thema, i) in themen"
          :key="i"
          class="group bg-p99 ring-on-surf/10 hover:ring-on-surf/25 overflow-hidden rounded-3xl p-0 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div class="aspect-[16/6] overflow-hidden">
            <img
              :src="thema.image.src"
              :alt="thema.image.alt"
              class="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <CardContent class="px-5 pb-5 pt-4">
            <p class="eyebrow mb-2">{{ thema.eyebrow }}</p>
            <h3 class="font-display text-[17px] font-semibold leading-snug text-p10"
              style="font-variation-settings: 'opsz' 24, 'wdth' 95; letter-spacing: -0.015em;">
              {{ thema.titel }}
            </h3>
            <p class="mt-2 text-[13px] leading-relaxed text-on-surf-var">
              {{ thema.lead }}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
```

- [ ] **Step 2: Verifizieren — keine alten Mini-Imports**

Run: `grep -n "IgelMini\|BieneMini\|VogelMini\|illustrations/" app/components/ThemenKarten.vue`

Erwartet: kein Treffer.

- [ ] **Step 3: Commit**

```bash
git add app/components/ThemenKarten.vue
git commit -m "$(cat <<'EOF'
feat(themen): Surface-Container mit echten Banner-Bildern

Karten sitzen in einem rounded-[32px] surf-c-Container.
Banner zeigen jetzt photorealistische Themen-Bilder
(/images/thema-{igel,bienen,voegel}.jpg) im 16:6-Format mit
object-cover. SVG-Mini-Illustrationen entfernt.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 9 — ArtenkarteCard.vue auf Bild-basierte Karte umstellen

Karten zeigen das jeweilige Bild im Inset. Tonal-Hintergrund pro `nth-child` als „Färbung" (sichtbar nur, solange das Bild lädt). Steckbrief-Layout bleibt.

**Files:**
- Modify: `app/components/ArtenkarteCard.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/ArtenkarteCard.vue`:

```vue
<script setup lang="ts">
import { Card, CardContent } from "@/components/ui/card";
import type { Art } from "#shared/types/art";

defineProps<{ art: Art }>();
</script>

<template>
  <Card
    class="group art-card bg-p99 ring-on-surf/10 hover:ring-on-surf/25 overflow-hidden rounded-3xl p-0 transition-all hover:-translate-y-0.5 hover:shadow-md"
  >
    <div class="art-img-wrap m-3 mb-0 aspect-square overflow-hidden rounded-2xl">
      <img
        :src="art.image.src"
        :alt="art.image.alt"
        class="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
    <CardContent class="px-5 pb-5 pt-4">
      <p class="eyebrow mb-1">{{ art.kategorie }}</p>
      <h3
        class="font-display text-[17px] font-semibold leading-tight text-p10"
        style="font-variation-settings: 'opsz' 24, 'wdth' 95; letter-spacing: -0.015em;"
      >
        {{ art.name }}
      </h3>
      <p class="mt-0.5 text-[12px] italic text-on-surf-var">
        {{ art.latein }}
      </p>

      <dl class="mt-4 space-y-1.5">
        <div class="flex justify-between gap-3 border-b border-dashed border-p90 pb-1.5 text-[12px]">
          <dt class="text-p60">Größe</dt>
          <dd class="text-on-surf font-medium">{{ art.groesse }}</dd>
        </div>
        <div class="flex justify-between gap-3 border-b border-dashed border-p90 pb-1.5 text-[12px]">
          <dt class="text-p60">Lebensraum</dt>
          <dd class="text-on-surf font-medium text-right">{{ art.lebensraum }}</dd>
        </div>
        <div class="flex justify-between gap-3 text-[12px]">
          <dt class="text-p60">Aktiv</dt>
          <dd class="text-on-surf font-medium">{{ art.aktiv }}</dd>
        </div>
      </dl>
    </CardContent>
  </Card>
</template>

<style scoped>
.art-card:nth-child(8n+1) .art-img-wrap { background: var(--color-s90); }
.art-card:nth-child(8n+2) .art-img-wrap { background: var(--color-t90); }
.art-card:nth-child(8n+3) .art-img-wrap { background: var(--color-p90); }
.art-card:nth-child(8n+4) .art-img-wrap { background: var(--color-surf-c); }
.art-card:nth-child(8n+5) .art-img-wrap { background: var(--color-p20); }
.art-card:nth-child(8n+6) .art-img-wrap { background: var(--color-s90); }
.art-card:nth-child(8n+7) .art-img-wrap { background: var(--color-t90); }
.art-card:nth-child(8n+8) .art-img-wrap { background: var(--color-p90); }
</style>
```

Hinweis: `:nth-child` wirkt **nur**, wenn die Karten direkte Geschwister im selben Grid-Container sind — das ist in `Artenportraits.vue` der Fall.

- [ ] **Step 2: Verifizieren — kein dynamic-component-Aufruf mehr**

Run: `grep -n "component :is\|art.illustration" app/components/ArtenkarteCard.vue`

Erwartet: kein Treffer.

- [ ] **Step 3: Commit**

```bash
git add app/components/ArtenkarteCard.vue
git commit -m "$(cat <<'EOF'
feat(art-card): Bild-Karte mit tonal-variantem Hintergrund

Bild liegt im aspect-square-Inset (m-3, rounded-2xl), object-cover.
Tonal-Hintergrund pro nth-child (s90, t90, p90, surf-c, p20)
schaut beim Bild-Loading durch. Steckbrief mit gestrichelter
Trennlinie. Keine SVG-Komponenten-Slots mehr.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 10 — Artenportraits.vue mit Bricolage-Italic-Akzent in der Sektionsüberschrift

Sektionsüberschrift wird auf Bricolage Headline umgestellt, Akzentwort in italic, Grid-Lücken erhöht.

**Files:**
- Modify: `app/components/Artenportraits.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/Artenportraits.vue`:

```vue
<script setup lang="ts">
import { arten } from "~/data/arten";
import ArtenkarteCard from "~/components/ArtenkarteCard.vue";
</script>

<template>
  <section id="lebensraeume" class="mx-auto max-w-6xl px-6 pb-24 md:px-8 pt-8 md:pt-16">
    <div class="mb-10 max-w-2xl">
      <p class="eyebrow mb-3">Artenporträts</p>
      <h2
        class="font-display text-[32px] font-semibold leading-[1.05] text-p10 md:text-[40px]"
        style="font-variation-settings: 'opsz' 60, 'wdth' 92; letter-spacing: -0.025em;"
      >
        Gäste im <em class="italic-accent">Wildgarten</em>
      </h2>
      <p class="mt-4 text-[14px] leading-relaxed text-on-surf-var md:text-[15px]">
        Acht Bewohner, die wir besonders gern beobachten — mit dem Wichtigsten
        auf einen Blick. Wer kommt vorbei, wo ist sein Platz, wann ist er aktiv.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
      <ArtenkarteCard v-for="art in arten" :key="art.slug" :art="art" />
    </div>
  </section>
</template>
```

- [ ] **Step 2: Commit**

```bash
git add app/components/Artenportraits.vue
git commit -m "$(cat <<'EOF'
feat(arten): H2 mit italic-Akzent + Bricolage Headline

Sektionsüberschrift 'Gäste im Wildgarten' setzt 'Wildgarten' in
italic-accent (Bricolage italic, wdth 110, p40). Grid-Lücken
auf 5/6 erhöht.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 11 — ZitatBlock.vue mit P20-Container und Float-Shape

Zitat sitzt in einer abgerundeten dunklen P20-Sektion mit Margin links/rechts. Über der Sektion schwebt eine kleine asymmetrische P40-Form als visueller Anker.

**Files:**
- Modify: `app/components/ZitatBlock.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/ZitatBlock.vue`:

```vue
<script setup lang="ts"></script>

<template>
  <section class="px-6 md:px-8 my-12">
    <div class="relative mx-auto max-w-5xl rounded-[36px] bg-p20 px-8 py-16 text-center md:px-10 md:py-20">
      <div
        class="absolute left-1/2 -top-8 h-16 w-16 -translate-x-1/2 bg-p40"
        style="border-radius: 50% 50% 30% 70% / 50% 50% 70% 30%;"
        aria-hidden="true"
      ></div>
      <blockquote
        class="font-display text-[26px] italic font-normal leading-[1.25] text-p95 sm:text-[30px] md:text-[36px]"
        style="letter-spacing: -0.015em;"
      >
        „Ein wilder Garten ist nicht unordentlich. Er ist voller Ordnung —
        nur nach den Regeln der Tiere."
      </blockquote>
      <cite
        class="mt-7 block text-[11px] not-italic uppercase tracking-[0.14em] text-t60"
      >
        Anonym, gesammelt am Zaun
      </cite>
    </div>
  </section>
</template>
```

- [ ] **Step 2: Commit**

```bash
git add app/components/ZitatBlock.vue
git commit -m "$(cat <<'EOF'
feat(zitat): rounded-P20-Container mit Float-Shape oben

Zitat-Sektion ist nicht mehr full-bleed, sondern eine
rounded-[36px]-Karte in p20 mit beidseitigem Padding. Darüber
schwebt eine asymmetrische p40-Form als visueller Anker. Quote
in Bricolage italic, cite in t60-Eyebrow-Stil.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 12 — TagebuchVorschau.vue mit M3-Cards, Outlined-Button und Material-Symbols-Pfeil

Tagebuch-Karten bekommen einen runden Pfeil-Button (Material Symbols `arrow_forward`), der bei Hover die Akzentfarbe annimmt. Header ist zweispaltig (Eyebrow+H2 links, Outlined-Button rechts).

**Files:**
- Modify: `app/components/TagebuchVorschau.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/TagebuchVorschau.vue`:

```vue
<script setup lang="ts">
import { Card, CardContent } from "@/components/ui/card";
import Icon from "~/components/Icon.vue";

const eintraege = [
  {
    datum: "24. April",
    titel: "Die ersten Schmetterlinge",
    teaser:
      "Heute saßen drei Tagpfauenaugen am noch knospenden Sommerflieder. Ein Versprechen.",
  },
  {
    datum: "19. April",
    titel: "Was die Amsel verraten hat",
    teaser:
      "Eine Notiz darüber, wie ein Vogel uns morgens zeigt, wo der Boden lebendig ist.",
  },
  {
    datum: "12. April",
    titel: "Mai-Aussaat: Wilde Möhre",
    teaser:
      "Standort, Aussaattiefe, Geduld — und warum sie auch im zweiten Jahr noch wartet.",
  },
];
</script>

<template>
  <section id="tagebuch" class="mx-auto max-w-6xl px-6 py-20 md:px-8">
    <div class="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="eyebrow mb-3">Tagebuch</p>
        <h2
          class="font-display text-[28px] font-semibold leading-tight text-p10 md:text-[32px]"
          style="font-variation-settings: 'opsz' 60, 'wdth' 95; letter-spacing: -0.025em;"
        >
          Notizen aus dem Garten
        </h2>
      </div>
      <a
        href="#"
        class="self-start rounded-full border border-outline px-5 py-2 text-[13px] font-medium text-p40 transition-colors hover:bg-p90"
      >
        Alle Einträge →
      </a>
    </div>

    <div class="grid gap-5 md:grid-cols-3">
      <Card
        v-for="(eintrag, i) in eintraege"
        :key="i"
        class="group bg-p99 ring-on-surf/10 hover:ring-on-surf/25 cursor-pointer rounded-3xl p-6 transition-colors hover:bg-surf-c"
      >
        <CardContent class="flex h-full flex-col p-0">
          <p class="eyebrow mb-3">{{ eintrag.datum }}</p>
          <h4
            class="font-display text-[18px] font-semibold leading-snug text-p10"
            style="font-variation-settings: 'opsz' 24, 'wdth' 95; letter-spacing: -0.015em;"
          >
            {{ eintrag.titel }}
          </h4>
          <p class="mt-3 flex-1 text-[13px] leading-relaxed text-on-surf-var">
            {{ eintrag.teaser }}
          </p>
          <div class="mt-6 flex justify-end">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-full bg-p90 text-p20 transition-all group-hover:bg-p40 group-hover:text-p95 group-hover:translate-x-0.5"
            >
              <Icon name="arrow_forward" :size="18" />
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
</template>
```

- [ ] **Step 2: Commit**

```bash
git add app/components/TagebuchVorschau.vue
git commit -m "$(cat <<'EOF'
feat(tagebuch): M3-Karten mit Outlined-Button und runder Pfeil-FAB

Sektion-Header zweispaltig: Eyebrow+H2 links, Outlined-Pill
'Alle Einträge →' rechts. Karten in p99, Hover-Tint auf surf-c.
Pfeil-Button als 36×36-Kreis in p90/p20 mit Material Symbols
'arrow_forward'; Hover wechselt zu p40/p95 + leichter
Translate-X.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 13 — SiteFooter.vue auf P10 mit oben abgerundeten Ecken

Footer wird zur dunklen, oben abgerundeten Sektion. Newsletter-Form behält die Pill-Form, jetzt mit M3-Tonal-Werten.

**Files:**
- Modify: `app/components/SiteFooter.vue`

- [ ] **Step 1: Komponente ersetzen**

Datei-Inhalt von `app/components/SiteFooter.vue`:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Icon from "~/components/Icon.vue";

const email = ref("");

function onSubmit(event: Event) {
  event.preventDefault();
  email.value = "";
}
</script>

<template>
  <footer class="mt-12 rounded-t-[36px] bg-p10 text-p95">
    <div class="mx-auto max-w-6xl px-6 py-16 md:px-8">
      <div class="grid gap-12 md:grid-cols-[1.4fr_1fr_1.6fr]">
        <div>
          <a href="#" class="flex items-center gap-2.5">
            <span
              class="relative inline-flex h-7 w-7 items-center justify-center bg-p95"
              style="border-radius: 50% 60% 50% 60% / 60% 50% 60% 50%;"
            >
              <span class="block h-2 w-2 rounded-full bg-t60" />
            </span>
            <span class="font-display text-[18px] font-semibold text-p95"
              style="font-variation-settings: 'opsz' 24, 'wdth' 95;">
              Wildgarten
            </span>
          </a>
          <p class="mt-4 max-w-[280px] text-[13px] leading-relaxed text-p80">
            Ein Magazin für Menschen, die ihren Garten mit den anderen
            Bewohnern dieser Welt teilen möchten.
          </p>
        </div>

        <nav aria-label="Footer-Navigation" class="text-[14px]">
          <p class="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-t60">Themen</p>
          <ul class="space-y-2.5">
            <li>
              <a href="#lebensraeume" class="text-p80 transition-colors hover:text-p95">Lebensräume</a>
            </li>
            <li>
              <a href="#pflanzen" class="text-p80 transition-colors hover:text-p95">Pflanzen</a>
            </li>
            <li>
              <a href="#tagebuch" class="text-p80 transition-colors hover:text-p95">Tagebuch</a>
            </li>
            <li>
              <a href="#archiv" class="text-p80 transition-colors hover:text-p95">Archiv</a>
            </li>
          </ul>
        </nav>

        <div>
          <p class="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-t60">Newsletter</p>
          <p class="text-[13px] leading-relaxed text-p80">
            Vier Mal im Jahr, eine kurze Notiz aus der Lichtung.
          </p>
          <form @submit="onSubmit" class="mt-4 flex items-center gap-2 rounded-full bg-surf p-1.5">
            <Input
              v-model="email"
              type="email"
              required
              placeholder="deine@email.de"
              aria-label="E-Mail-Adresse"
              class="h-9 rounded-full border-0 bg-transparent px-3 text-[13px] text-on-surf placeholder:text-on-surf-var shadow-none focus-visible:ring-0"
            />
            <Button
              type="submit"
              size="sm"
              class="h-9 gap-1.5 rounded-full bg-p40 px-4 text-[12px] font-medium text-p95 hover:bg-p30"
            >
              <Icon name="send" :size="16" />
              Anmelden
            </Button>
          </form>
        </div>
      </div>

      <div
        class="mt-12 flex flex-col gap-3 border-t border-p20 pt-8 text-[12px] text-p60 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© {{ new Date().getFullYear() }} Wildgarten — Magazin für naturnahes Gärtnern</p>
        <p class="text-p60/80">Mit Bedacht in Deutschland gemacht.</p>
      </div>
    </div>
  </footer>
</template>
```

- [ ] **Step 2: Commit**

```bash
git add app/components/SiteFooter.vue
git commit -m "$(cat <<'EOF'
feat(footer): bg-p10 mit oben abgerundeten Ecken + M3-Newsletter

Footer als rounded-t-[36px]-bg-p10-Container, drei Spalten
(Marke+Tagline / Themen / Newsletter). Newsletter-Pill mit
Surface-Background, Submit-Button in p40 mit Material Symbols
'send'-Icon. Logo-Mark im Pergament-Ton (p95) mit
Tertiär-Punkt.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 14 — Aufräumen: alte SVG-Illustrationen löschen, index.vue prüfen

Der gesamte `app/components/illustrations/`-Ordner wird gelöscht. Anschließend wird sichergestellt, dass nichts mehr darauf verweist.

**Files:**
- Delete: `app/components/illustrations/HeroIllustration.vue`
- Delete: `app/components/illustrations/IgelMini.vue`
- Delete: `app/components/illustrations/BieneMini.vue`
- Delete: `app/components/illustrations/VogelMini.vue`
- Delete: `app/components/illustrations/arten/Rotkehlchen.vue`
- Delete: `app/components/illustrations/arten/Igel.vue`
- Delete: `app/components/illustrations/arten/Mauerbiene.vue`
- Delete: `app/components/illustrations/arten/Tagpfauenauge.vue`
- Delete: `app/components/illustrations/arten/Zaunkoenig.vue`
- Delete: `app/components/illustrations/arten/Erdkroete.vue`
- Delete: `app/components/illustrations/arten/Hummel.vue`
- Delete: `app/components/illustrations/arten/Eichhoernchen.vue`
- Delete (Ordner): `app/components/illustrations/`
- Modify (falls Treffer): `app/pages/index.vue`

- [ ] **Step 1: Verifizieren, dass keine `.vue`-/`.ts`-Datei außerhalb von `illustrations/` noch darauf zeigt**

Run: `grep -rn "illustrations/" app shared scripts --include="*.vue" --include="*.ts" --include="*.mjs" 2>/dev/null | grep -v "^app/components/illustrations/"`

Erwartet: kein Treffer. Falls doch (z. B. ein vergessener Import in `app/pages/index.vue` oder einer Section): Treffer entfernen, bevor der Ordner gelöscht wird.

- [ ] **Step 2: Den ganzen Illustrations-Ordner löschen**

Run: `rm -rf app/components/illustrations`

- [ ] **Step 3: Prüfen, dass der Ordner wirklich weg ist**

Run: `ls app/components/illustrations 2>&1`

Erwartet: `ls: cannot access 'app/components/illustrations': No such file or directory`.

- [ ] **Step 4: `app/pages/index.vue` prüfen — alle Imports zeigen auf existierende Dateien**

Run: `grep -n "from \"~/" app/pages/index.vue`

Jeder Import muss auf eine existierende `~/components/<Komponente>.vue` zeigen. Falls noch ein Hero/Mini-Illustration-Import zu sehen ist, entfernen.

Die existierende `app/pages/index.vue` sieht inhaltlich wie folgt aus (zur Referenz; falls sie schon so steht, keine Änderung nötig):

```vue
<script setup lang="ts">
import Header from "~/components/Header.vue";
import Hero from "~/components/Hero.vue";
import ThemenKarten from "~/components/ThemenKarten.vue";
import Artenportraits from "~/components/Artenportraits.vue";
import ZitatBlock from "~/components/ZitatBlock.vue";
import TagebuchVorschau from "~/components/TagebuchVorschau.vue";
import SiteFooter from "~/components/SiteFooter.vue";

useHead({
  title: "Wildgarten — Magazin für naturnahes Gärtnern",
  meta: [
    {
      name: "description",
      content:
        "Geschichten, Anleitungen und Pflanzporträts für alle, die ihren Garten mit Wildbienen, Igeln und Vögeln teilen wollen.",
    },
  ],
});
</script>

<template>
  <div class="min-h-screen bg-surf text-on-surf">
    <Header />
    <main>
      <Hero />
      <ThemenKarten />
      <Artenportraits />
      <ZitatBlock />
      <TagebuchVorschau />
    </main>
    <SiteFooter />
  </div>
</template>
```

Falls das aktuelle `index.vue` davon abweicht (z. B. `bg-pergament text-tannendunkel` statt `bg-surf text-on-surf`), die Klassen anpassen.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "$(cat <<'EOF'
chore: alte SVG-Illustrationen entfernen + index.vue auf M3-Token

Löscht app/components/illustrations/ vollständig (12 SVGs +
arten/-Unterordner) und stellt sicher, dass der Body-Wrapper
in app/pages/index.vue die M3-Token bg-surf/text-on-surf nutzt.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 15 — Manuelle Browser-Verifikation gegen die Akzeptanzkriterien

Der User startet den Dev-Server und geht die Akzeptanzkriterien aus der Spec durch. Diese Aufgabe enthält keinen Code — sie ist die finale Abnahme.

**Files:** keine Änderungen.

- [ ] **Step 1: Dev-Server starten (durch den User)**

Der User führt im Terminal aus:

```bash
yarn dev
```

Anschließend Browser auf `http://localhost:3000`.

- [ ] **Step 2: Akzeptanzkriterien aus der Spec durchgehen**

Auf der Browser-Seite die Liste aus §9 der Spec abhaken:

- [ ] `npm run dev` läuft ohne Konsolenfehler oder TypeScript-Fehler
- [ ] Alle 12 Bilder werden auf der Seite tatsächlich angezeigt (Hero, 3 Themen-Banner, 8 Arten)
- [ ] `app/components/illustrations/` existiert nicht mehr
- [ ] `app/data/arten.ts` enthält keine Komponenten-Imports
- [ ] Tailwind-Theme nutzt M3-Tonal-Token (`bg-p40`, `text-on-surf-var`, `bg-surf-c`, …); kein `tannendunkel`/`mooshell`/`eichenrinde`/`honigholz`/`pergament` mehr
- [ ] Bricolage Grotesque und Inter Tight werden gerendert (nicht Fraunces)
- [ ] Material Symbols Outlined ist eingebunden, Tagebuch-Pfeil und Newsletter-Send-Icon sichtbar
- [ ] Hero-Shape ist sichtbar, asymmetrisch gerundet, mit Bild im Inneren und Float-Blob dahinter
- [ ] Quote-Sektion hat `bg-p20`-Hintergrund mit schwebender p40-Shape oben
- [ ] Footer hat `bg-p10` mit oben abgerundeten Ecken
- [ ] Hover-States auf Karten heben leicht hoch
- [ ] Mobile-Ansicht (<768 px): keine horizontale Scrollbar, Headline bricht sauber, Grids stapeln korrekt
- [ ] Newsletter-Form ist visuell dabei

- [ ] **Step 3: Falls etwas hakt**

Konkretes Symptom in einer Folge-Konversation melden, z. B. „Hero-Shape wirkt zu klein auf Mobile" oder „Karte 5 hat keinen Hintergrund-Tonal-Wert". Pro Symptom ein gezielter Fix-Commit. Solange keine harten Fehler auftauchen, sind wir fertig.

- [ ] **Step 4: Dev-Server stoppen**

User stoppt `yarn dev` mit `Ctrl+C` (auf Windows ggf. zusätzlich Port-PID killen, falls der Node-Prozess hängt — siehe Memory-Notiz dazu).

---

## Selbst-Review (vom Plan-Autor)

**Spec-Coverage** — jede Anforderung aus der Spec hat eine Task:

| Spec-Sektion | Inhalt                                       | Task |
| ------------ | -------------------------------------------- | ---- |
| §2           | Was bleibt / wird gelöscht                   | 14   |
| §3.1         | M3-Tonal-Palette                             | 2    |
| §3.2         | Surface-Stacking                             | 2 (Theme), 7–13 (Anwendung) |
| §3.3         | Type-Scale (Bricolage × Inter Tight)         | 2 (Fonts), 6–13 (Anwendung) |
| §3.4         | Shape-System                                 | 6 (Logo), 7 (Hero), 11 (Quote-Float), 13 (Footer-Logo) |
| §3.5         | shadcn-Mapping                               | 2 |
| §3.6         | Material Symbols + Icon-Komponente           | 5, 12, 13 |
| §4           | Layout-Struktur                              | 6–13 |
| §5           | Komponenten-Vorher/Nachher                   | 6–13 |
| §6           | Typ + Datenmodell                            | 4 |
| §7.1         | Asset-Tabelle (12 Bilder)                    | 3 |
| §7.2         | Asset-Pipeline-Skript                        | 3 |
| §8           | Motion / Hover-States                        | 7–13 (per Komponente) |
| §9           | Akzeptanzkriterien                           | 15 |

**Placeholder-Scan:** Plan ist platzhalterfrei — alle Code-Blöcke vollständig, alle Pfade konkret, alle Commit-Messages ausformuliert.

**Typ-Konsistenz:** `Art.image: { src: string; alt: string }` wird in Task 4 definiert und in Task 9 (`art.image.src`, `art.image.alt`) konsistent verwendet. `Icon`-Komponente wird in Task 5 mit Props `name`, `filled`, `size`, `weight` definiert; in Task 12 und 13 mit `name`/`size` aufgerufen — passt.

**Ambiguitäts-Check:** Tonal-Variation pro Karte ist über `:nth-child(8n+N)` festgeschrieben — keine Auslegungssache. Italic-Akzentwörter sind in Task 7 (`atmet`) und Task 10 (`Wildgarten`) konkret benannt. Pollinations-Seeds und -Prompts sind in Task 3 in einer Tabelle festgenagelt — reproduzierbar.
