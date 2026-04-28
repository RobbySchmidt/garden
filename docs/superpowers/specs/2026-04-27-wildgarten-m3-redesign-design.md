# Wildgarten · Material You Redesign — Design Spec

**Datum:** 2026-04-27
**Topic:** Wildgarten Magazine Site, Redesign in Material Design 3 / Material You
**Status:** Entwurf zur Review

---

## 1. Ziel und Kontext

Die bestehende Wildgarten-Site (siehe Repo-Stand vom 2026-04-27) hat einen ruhigen Magazin-Look mit warmen Erdtönen, Fraunces-Headlines und 12 SVG-Illustrationen. Sie funktioniert, wirkt aber aus Sicht des Auftraggebers etwas generisch.

Das Redesign verfolgt zwei Stoßrichtungen:

1. **Material Design 3 / Material You** als ordnendes System — Tonal-Paletten, M3-Komponenten (Surface-Container, gefüllte Pill-Buttons, Filter-Chips, M3-Cards, Material Symbols), eine konsistente Shape-Sprache, M3-Typo-Skala.
2. **Mehr Eigenständigkeit** durch ein Signaturelement (organische CSS-Shape-Maske im Hero und im Logo-Mark), Bricolage-Italic-Akzentwörter in Headlines und photorealistische Bilder statt Illustrationen.

Inhalte und Sektionsstruktur bleiben grundsätzlich erhalten. Es ist weiterhin eine Single-Page-Site (`app/pages/index.vue`).

## 2. Was bleibt, was ändert sich, was wird gelöscht

### Bleibt (substantielle Änderungen erlaubt, aber Datei bleibt)
- `app/pages/index.vue` — wird angepasst, bleibt Eintragspunkt
- Section-Komponenten in `app/components/`: `Header.vue`, `Hero.vue`, `ThemenKarten.vue`, `Artenportraits.vue`, `ArtenkarteCard.vue`, `ZitatBlock.vue`, `TagebuchVorschau.vue`, `SiteFooter.vue`
- shadcn-vue Komponenten unter `app/components/ui/` (Button, Card, Input) — Quelldateien unverändert, Verwendung ggf. mit angepassten Klassen
- `app/data/arten.ts` — Datenstruktur ändert sich (siehe §6), Datei bleibt
- `shared/types/art.ts` — Typ ändert sich, Datei bleibt
- `app/composables/useFadeIn.ts` — bleibt unverändert
- `nuxt.config.ts`, `tsconfig.json`, `package.json` (außer ggf. Add-Dependencies)
- `app/assets/css/tailwind.css` — wird komplett neu geschrieben, Datei bleibt
- Alle deutschen Texte (Headline, Lead, Steckbriefe, Tagebuch-Einträge, Footer-Strings) bleiben identisch

### Wird gelöscht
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
- Der gesamte Ordner `app/components/illustrations/` ist nach dem Redesign leer und wird entfernt

### Wird neu erstellt
- `public/images/` mit 12 JPG-Bildern (siehe §7)
- `app/components/Icon.vue` — kleiner Wrapper für Material Symbols
- `scripts/fetch-images.mjs` — Skript, das die 12 Pollinations-URLs abruft und die Bilder nach `public/images/` schreibt (damit die Site nicht von Pollinations' Verfügbarkeit zur Laufzeit abhängt)

## 3. Visuelles System

### 3.1 Tonal-Palette „Erde-Rot" (M3)

Seed: warmes Terracotta `#8B3A23`. Aus dem Seed werden die Standard-M3-Schlüssel-Paletten Primary/Secondary/Tertiary/Neutral/Neutral-Variant abgeleitet. Die Farbwerte sind unten als CSS-Variablen festgehalten — sie werden in `app/assets/css/tailwind.css` im `@theme`-Block hinterlegt und sind dadurch als Tailwind-Utilities verfügbar (`bg-p40`, `text-on-surf`, `border-outline` …).

```css
/* Primary (Tonal-Skala 12 Töne) */
--color-p10:  #2A0B00;
--color-p20:  #5A1F0E;
--color-p30:  #6E2B19;
--color-p40:  #8B3A23;   /* Seed / Primary */
--color-p50:  #A14E36;
--color-p60:  #C2674A;
--color-p70:  #DD8567;
--color-p80:  #FFB59A;
--color-p90:  #FFE3D5;
--color-p95:  #FFEDE5;
--color-p99:  #FFFBF8;

/* Secondary (Sage-Mooshell, gedämpft) */
--color-s40:  #6B7F5A;
--color-s60:  #9DB088;
--color-s90:  #E0E9CC;

/* Tertiary (Honig-Ocker) */
--color-t40:  #7A5418;
--color-t60:  #B58645;
--color-t90:  #FFEDC9;

/* Surfaces — M3 Surface-Container-Stack */
--color-surf:           #FFF8F4;  /* Surface (Default-Hintergrund) */
--color-surf-c:         #FFE8DC;  /* Surface Container */
--color-surf-c-high:    #FBDDCB;  /* Surface Container High */
--color-surf-c-highest: #F4D1BB;  /* Surface Container Highest */

/* On-/Outline */
--color-on-surf:        #2A0B00;
--color-on-surf-var:    #6E2B19;
--color-outline:        #C2674A;
```

Die shadcn-Variablen (`--background`, `--primary`, …) werden auf diese Token gemappt — siehe §3.5.

### 3.2 Surface-Stacking-Regel

- **Body-Hintergrund** = `--color-surf` (`#FFF8F4`)
- **Hervorgehobene Sektionen** (Themen-Block) = `--color-surf-c` als gerundete Container im Body
- **Karten** auf Surface-Standard = `--color-p99`, mit dezentem `box-shadow` (M3 Elevation 1)
- **Karten innerhalb eines Surface-Containers** = `--color-p99` (Kontrast bleibt erhalten)
- **Inverse Sektionen** (Quote, Footer) = `--color-p20` bzw. `--color-p10`, Text in `--color-p95`/`--color-p80`

### 3.3 Typografie

- **Display- und Headline-Familie:** [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (variabel, Achsen `opsz`, `wght`, `wdth`)
- **Body-/Label-Familie:** [Inter Tight](https://fonts.google.com/specimen/Inter+Tight)
- **Italic-Akzent in Headlines:** ein einzelnes Wort pro Headline wird in Bricolage **italic** + breiter (`wdth` 110) gesetzt und nimmt die Primary-Farbe an (`--color-p40`). Beispiel: „Ein Garten, der *atmet*, summt und lebt." Erzeugt einen ruhigen visuellen Akzent, ohne aufdringlich zu sein.

M3-Type-Scale (in Klassen-Konvention `text-{rolle}`):

| Rolle           | Font                        | Größe   | Line-h | Weight | Variation                |
| --------------- | --------------------------- | ------- | ------ | ------ | ------------------------ |
| Display Large   | Bricolage Grotesque         | 60 px   | 1.0    | 600    | `opsz` 96, `wdth` 92     |
| Display Medium  | Bricolage Grotesque         | 44 px   | 1.05   | 600    | `opsz` 60, `wdth` 92     |
| Headline Large  | Bricolage Grotesque         | 32 px   | 1.1    | 600    | `opsz` 60, `wdth` 95     |
| Headline Medium | Bricolage Grotesque         | 22 px   | 1.2    | 600    | `opsz` 32, `wdth` 95     |
| Title Large     | Bricolage Grotesque         | 17 px   | 1.2    | 600    | `opsz` 24, `wdth` 95     |
| Body Large      | Inter Tight                 | 15 px   | 1.55   | 400    | —                        |
| Body Medium     | Inter Tight                 | 14 px   | 1.55   | 400    | —                        |
| Body Small      | Inter Tight                 | 13 px   | 1.5    | 400    | —                        |
| Label Large     | Inter Tight                 | 13 px   | 1.4    | 500    | —                        |
| Label Small     | Inter Tight                 | 11 px   | 1.4    | 500    | letter-spacing 0.12em u/c |

Headlines verwenden negatives Letter-Spacing (`-0.02em` bis `-0.035em`).

### 3.4 Shape-System

- **Standard-Karten:** `border-radius: 24px`
- **Surface-Container (Sektionen):** `border-radius: 32px`
- **Buttons (Pill):** `border-radius: 999px`
- **Bild-Bereich in Karten:** `border-radius: 18px`, mit `margin: 12px 12px 0` (innen-Inset)
- **Hero-Shape (Signaturform):** asymmetrische CSS-Form, `border-radius: 38% 62% 60% 40% / 50% 40% 60% 50%` mit `aspect-ratio: 1` und sichtbarem `box-shadow`
- **Logo-Mark:** kleinere Variante derselben Signaturform, `width/height: 28px`, `border-radius: 50% 60% 50% 60% / 60% 50% 60% 50%`, mit innenliegendem Punkt in Tertiary-Farbe
- **Quote-Sektion-Akzent:** über dem Quote-Container schwebt eine kleine asymmetrische Form (`border-radius: 50% 50% 30% 70% / 50% 50% 70% 30%`, 64×64 px) als visueller Anker

### 3.5 shadcn-Mapping

Die shadcn-`:root`-Variablen mappen direkt auf die M3-Tokens:

| shadcn              | M3-Quelle                   |
| ------------------- | --------------------------- |
| `--background`      | `--color-surf`              |
| `--foreground`      | `--color-on-surf`           |
| `--card`            | `--color-p99`               |
| `--card-foreground` | `--color-on-surf`           |
| `--primary`         | `--color-p40`               |
| `--primary-foreground` | `--color-p95`            |
| `--secondary`       | `--color-s40`               |
| `--muted`           | `--color-surf-c`            |
| `--muted-foreground`| `--color-on-surf-var`       |
| `--accent`          | `--color-p40`               |
| `--border`          | `rgb(45 11 0 / 0.10)`       |
| `--ring`            | `--color-p40`               |
| `--radius`          | `0.625rem` (intern, M3-Karten überschreiben über Tailwind) |

### 3.6 Material Symbols Icons

- Eingebunden via Google Fonts: `Material Symbols Outlined` (Variable Font, Achse `FILL`, `wght`, `GRAD`, `opsz`)
- `app/components/Icon.vue` rendert ein `<span>` mit `class="material-symbols-outlined"` und nimmt eine `name`-Prop, optional `filled` und `size`
- Verwendung: Tagebuch-Pfeil (`arrow_forward`), Newsletter-Submit (`send`), evtl. Header-Icons. lucide-vue-next bleibt installiert, wird aber im neuen Design nicht aktiv genutzt

## 4. Layout-Struktur (Homepage)

Reihenfolge identisch zum aktuellen Stand, M3-Container-Logik kommt dazu:

1. **Top App Bar (Header)** — sticky, transluzent (`color-mix(in srgb, surf 85%, transparent)` + `backdrop-blur`), 64 px hoch, Logo-Mark links, Pill-Navigation rechts (aktiver Link in `bg-p40` `text-p95`)
2. **Hero** — zweispaltig (1.25fr / 1fr), links Eyebrow-Pill, H1 mit Italic-Akzentwort, Lead, zwei Buttons (Filled „Tagebuch lesen →" + Text „Über uns"); rechts die Hero-Shape mit Hero-Bild als Mask-Hintergrund. Dekorativer Float-Blob im `surf-c-high`-Ton hinten rechts oben
3. **Themen-Karten** — drei M3-Cards (Igel, Wildbienen, Vögel) in einem `surf-c`-Surface-Container mit 32 px Radius, Margin links/rechts, padding innen 32 px. Jede Karte hat oben einen Bild-Banner (90 px hoch, kein Inset, randlos), darunter Eyebrow + H3 + Lead
4. **Artenporträts** — auf Body-Surface, Sektionsüberschrift mit Italic-Akzent („Gäste im *Wildgarten*"), 4-spaltiges Grid (sm: 2, md: 3, lg: 4) mit acht ArtenkarteCards. Jede Karte: Quadrat-Bild im Inset (`m-3`, `rounded-2xl`), darunter Eyebrow + Name + lateinisch (italic) + drei Steckbriefzeilen (gestrichelte Trennlinie zwischen Zeilen)
5. **Quote** — voll-breite, abgerundete `bg-p20`-Sektion (32 px Radius, Margin 24 px), italic-Bricolage-Quote in 32 px, schwebende Shape-Form oben mittig in `bg-p40`
6. **Tagebuch** — auf Body-Surface, Sektionsüberschrift links, Outlined-Button „Alle Einträge →" rechts. 3-spaltiges Grid mit Karten (Datum-Eyebrow, H4, Teaser, runder Pfeil-Button rechts unten in `bg-p90` mit Hover → `bg-p40`)
7. **Footer** — `bg-p10`, `text-p95`. Border-Radius oben (36 px) damit der Footer wie ein in den Body „eingelassener" Container wirkt. Drei Spalten: Marke + Tagline / Themen-Liste / Newsletter (Pill-Form-Input mit Filled-Button)

Vertikaler Rhythmus: Sektionen 56–64 px Padding oben/unten; zwischen Sektionen 0 (Surface-Stacking macht die Trennung).

Mobile (<768 px): Hero stapelt (Text oben, Shape unten); Themen-Karten und Tagebuch werden 1-spaltig; Artenporträts werden 2-spaltig oder 1-spaltig; Top-Nav versteckt sich in einem Drawer-Trigger (Material Symbols `menu`-Icon, der einen einfachen Pull-Down öffnet).

## 5. Komponenten — Vorher/Nachher

### 5.1 Header.vue

- **Vorher:** schlichter Sticky-Header mit Logo-Kreis (`bg-tannendunkel`) und drei Text-Links rechts.
- **Nachher:** Sticky Top App Bar; Logo-Mark = Signatur-Shape (statt Kreis), Wortmarke in Bricolage; Nav-Links als M3-Pills (aktiv = `bg-p40` `text-p95`, inaktiv = `text-on-surf-var` mit `hover:bg-p90`); kein expliziter Border-Bottom mehr, Trennung über `backdrop-blur` und subtilem Schatten.

### 5.2 Hero.vue

- **Vorher:** zweispaltig, große Fraunces-H1 mit `<br>`-Umbrüchen, HeroIllustration-SVG rechts.
- **Nachher:** zweispaltig identisch, H1 jetzt in Bricolage Display Large mit einem italic Akzentwort („*atmet*"); Eyebrow als Pill (`bg-p90` `text-p40`); zwei Buttons (Filled + Text) in M3-Pill-Form; Hero-Shape rechts ist eine reine CSS-Form mit asymmetrischem `border-radius`, das Hero-Bild (`public/images/hero-meadow.jpg`) sitzt darin als `<img>` mit `object-fit: cover` und derselben Border-Radius. Dekorativer Float-Blob hinten rechts (absolute, `bg-p90`).

### 5.3 ThemenKarten.vue

- **Vorher:** dreispaltiges Grid, jede Karte mit SVG-Mini-Illustration als Banner.
- **Nachher:** dreispaltiges Grid in einem `bg-surf-c`-Container mit `rounded-[32px]`. Karten in `bg-p99` mit `rounded-3xl` (24 px), Bild-Banner oben (`h-24` ≈ 96 px, randlos, `object-cover`), darunter Padding mit Eyebrow + H3 (Title Large) + Lead (Body Small).

### 5.4 Artenportraits.vue

- **Vorher:** Eyebrow + H2 in Fraunces, danach 4-spaltiges Grid mit ArtenkarteCard.
- **Nachher:** Eyebrow + H2 (Headline Large „Gäste im *Wildgarten*", Italic-Akzent auf „Wildgarten"). Grid identisch, Lücken auf 18 px erhöht.

### 5.5 ArtenkarteCard.vue

- **Vorher:** Quadrat mit `<component :is="art.illustration" />`, darunter Steckbrief.
- **Nachher:** Karte in `bg-p99`, `rounded-3xl`. Bild im Inset (`m-3`, `aspect-square`, `rounded-2xl`, `object-cover`), Hintergrund-Tonal-Variation pro Karte über `nth-child` mit acht Tönen (`bg-s90`, `bg-t90`, `bg-p90`, `bg-surf-c`, `bg-p20` mit `text-t90`, …) — der Tonal-Hintergrund schaut nur durch, wenn das Bild noch lädt. Darunter: Eyebrow (Kategorie), Title Large (Name), italic Body Small (latein), 3-zeilige Steckbrief-`<dl>` mit gestrichelter Trennlinie zwischen Zeilen, dt in `text-p60`, dd in `text-on-surf` font-medium.

### 5.6 ZitatBlock.vue

- **Vorher:** voll-breite `bg-tannendunkel`-Sektion, Fraunces-Quote zentriert.
- **Nachher:** Sektion in `mx-6` mit `bg-p20` und `rounded-[36px]`, padding `py-16 px-10`. Über der Sektion schwebt eine kleine `bg-p40`-Shape (64×64 px, asymmetrisch). Quote in Bricolage italic 32 px, zentriert; cite darunter als Eyebrow in `text-t60`.

### 5.7 TagebuchVorschau.vue

- **Vorher:** drei Karten in 3-spaltigem Grid, Pfeil-Symbol als Text-„→".
- **Nachher:** Sektion-Header zweispaltig (links Eyebrow + H2, rechts „Alle Einträge →" als Outlined-Button in M3-Pill-Form). Karten in `bg-p99`, beim Hover → `bg-surf-c`. Pfeil unten rechts in jeder Karte = runder Button (36×36 px) mit `bg-p90` und Material-Symbols-Icon `arrow_forward` in `text-p20`; Hover → `bg-p40` `text-p95` plus `translate-x-0.5`.

### 5.8 SiteFooter.vue

- **Vorher:** voll-breite `bg-tannendunkel`-Sektion, drei Spalten.
- **Nachher:** `bg-p10` mit `rounded-t-[36px]`. Layout drei-spaltig (1.4 / 1 / 1.6), Newsletter-Input als Pill-Container mit `bg-surf` und Filled-Submit-Button in `bg-p40`.

### 5.9 Icon.vue (neu)

```vue
<script setup lang="ts">
defineProps<{ name: string; filled?: boolean; size?: number }>();
</script>

<template>
  <span
    class="material-symbols-outlined"
    :style="{
      fontSize: (size ?? 20) + 'px',
      fontVariationSettings: filled ? '\"FILL\" 1' : '\"FILL\" 0',
    }"
    aria-hidden="true"
  >{{ name }}</span>
</template>
```

## 6. Daten- und Typänderungen

### 6.1 `shared/types/art.ts`

```ts
export type ArtKategorie = "Vogel" | "Säugetier" | "Wildbiene" | "Schmetterling" | "Amphibie";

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

Das Feld `illustration: Component` entfällt vollständig. Stattdessen `image: { src, alt }`.

### 6.2 `app/data/arten.ts`

Keine Komponenten-Imports mehr. Jede Art bekommt ein `image`-Objekt mit `/images/<slug>.jpg`-Pfad und sinnvollem deutschen Alt-Text:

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
  /* ... weitere 7 Arten ... */
];
```

## 7. Bilder — Pollinations-Prompts und Asset-Pipeline

Alle 12 Bilder werden über [pollinations.ai](https://image.pollinations.ai) mit dem `flux`-Modell generiert. Reproduzierbarkeit über fixe `seed`-Werte. Bilder werden einmalig heruntergeladen und unter `public/images/` ins Repo gelegt — die Site referenziert sie als statische Assets, keine Live-API-Calls zur Laufzeit.

### 7.1 Asset-Tabelle

| Slug              | Datei                          | Format    | Maße        | Seed | Prompt (Englisch) |
| ----------------- | ------------------------------ | --------- | ----------- | ---- | ----------------- |
| hero-meadow       | `public/images/hero-meadow.jpg`| JPG, ~80 KB | 1024×1024 | 42   | wildflower meadow at golden hour, soft natural light, red poppies and wild herbs, hedgerow in soft blurred background, photorealistic, editorial magazine photography, shallow depth of field, warm muted earth tones |
| thema-igel        | `public/images/thema-igel.jpg` | JPG, ~60 KB | 1280×360  | 510  | close-up of fallen oak leaves and ferns on a forest floor in autumn, golden hour, photorealistic, no animal visible, warm muted earth tones, shallow depth of field |
| thema-bienen      | `public/images/thema-bienen.jpg`| JPG, ~60 KB | 1280×360 | 511  | a wild bee insect hotel made of bamboo and drilled wood blocks among flowering herbs, soft natural light, photorealistic, editorial garden photography, warm muted tones |
| thema-voegel      | `public/images/thema-voegel.jpg`| JPG, ~60 KB | 1280×360 | 512  | a wooden bird feeder with seeds hanging from a branch in a hedgerow, soft natural light, photorealistic, editorial garden photography, warm muted earth tones |
| rotkehlchen       | `public/images/rotkehlchen.jpg`| JPG, ~60 KB | 900×900  | 23   | european robin Erithacus rubecula perched on moss-covered branch, soft natural morning light, very shallow depth of field, photorealistic, nature photography, warm muted palette, detailed feathers |
| igel              | `public/images/igel.jpg`       | JPG, ~85 KB | 900×900  | 87   | european hedgehog Erinaceus europaeus walking through autumn leaves and ferns, golden hour light, close-up, photorealistic, warm earth tones, soft natural light, shallow depth of field |
| mauerbiene        | `public/images/mauerbiene.jpg` | JPG, ~60 KB | 900×900  | 145  | gehörnte Mauerbiene Osmia cornuta on a flowering apple twig, photorealistic macro, soft natural light, shallow depth of field, warm muted earth tones, detailed wings and fur |
| tagpfauenauge     | `public/images/tagpfauenauge.jpg`| JPG, ~60 KB | 900×900 | 178  | european peacock butterfly Aglais io with wings open on a wild meadow flower, photorealistic close-up, soft natural light, shallow depth of field, warm muted palette |
| zaunkoenig        | `public/images/zaunkoenig.jpg` | JPG, ~60 KB | 900×900  | 222  | european wren Troglodytes troglodytes with raised tail on a small twig in dense undergrowth, soft morning light, very shallow depth of field, photorealistic, nature photography, warm muted palette |
| erdkroete         | `public/images/erdkroete.jpg`  | JPG, ~60 KB | 900×900  | 287  | european common toad Bufo bufo on damp earth among wet leaves, golden eyes, soft overcast light, photorealistic close-up, very shallow depth of field, naturalistic earth tones |
| hummel            | `public/images/hummel.jpg`     | JPG, ~60 KB | 900×900  | 119  | red-tailed bumblebee on a red poppy flower, extreme macro photography, pollen visible on fur, soft warm natural light, very shallow depth of field, photorealistic, editorial |
| eichhoernchen     | `public/images/eichhoernchen.jpg`| JPG, ~60 KB | 900×900| 333  | red squirrel Sciurus vulgaris sitting on a moss-covered tree branch holding a nut, soft natural light, very shallow depth of field, photorealistic, nature photography, warm muted earth tones |

### 7.2 Asset-Pipeline-Skript

`scripts/fetch-images.mjs` ist ein Node-Skript, das:

1. eine Liste von 12 Einträgen `{ slug, prompt, seed, width, height }` enthält
2. für jeden Eintrag die Pollinations-URL baut: `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${w}&height=${h}&model=flux&seed=${seed}&nologo=true`
3. die URL mit `fetch` abruft, das Resultat in `public/images/${slug}.jpg` schreibt
4. Fehler tolerant verhält (single retry, dann skip mit Log)

Aufruf: `node scripts/fetch-images.mjs`. Im Repo wird ein `npm run fetch-images`-Script in `package.json` ergänzt. Das Skript ist idempotent — überspringt vorhandene Dateien (Default), kann mit `--force` erzwungen werden.

`public/images/` wird per `.gitignore` **nicht** ignoriert. Die fertigen Bilder kommen committed, damit die Site sofort funktioniert und nicht von Pollinations' Verfügbarkeit abhängt. Wer Prompts oder Seeds ändert, ruft `npm run fetch-images -- --force` und committet erneut.

## 8. Animation und Motion

- Karten-Hover: `transition: transform 200ms, box-shadow 200ms; hover: translate-y-[-3px] + Schatten leicht stärker`
- Pill-Button-Hover: `transition: background 150ms; hover: bg-p30` (für Filled), `hover: bg-p90` (für Text-Variant)
- Pfeil-Buttons in Tagebuch: `transition: 200ms; hover: bg-p40 text-p95 + translate-x-[2px]`
- Sektion-Fade-In (bestehender `useFadeIn`-Composable): bleibt aktiv mit `300ms` und `8 px` Offset
- Keine zusätzlichen, M3-spezifischen Motion-Patterns (z. B. Shape-Morphing, Container-Transform) — die wären in einer SPA-Navigation interessant, aber wir bleiben Single-Page

## 9. Akzeptanzkriterien

- [ ] `npm run dev` läuft ohne Konsolenfehler oder TypeScript-Fehler
- [ ] Alle 12 Bilder liegen unter `public/images/` und werden auf der Seite tatsächlich angezeigt
- [ ] `app/components/illustrations/` existiert nicht mehr (gelöscht, inklusive der 12 SVG-Dateien)
- [ ] `app/data/arten.ts` enthält keine `import`-Statements für SVG-Komponenten mehr
- [ ] Tailwind-Theme nutzt M3-Tonal-Token (`bg-p40`, `text-on-surf-var`, `bg-surf-c`, …); keine Erwähnung von `tannendunkel`/`mooshell`/`eichenrinde`/`honigholz`/`pergament` mehr im Code
- [ ] Bricolage Grotesque und Inter Tight sind via Google Fonts eingebunden und werden gerendert (nicht Fraunces)
- [ ] Material Symbols Outlined ist eingebunden, die `Icon`-Komponente rendert mindestens einen Icon-Aufruf (z. B. den Tagebuch-Pfeil)
- [ ] Hero-Shape ist sichtbar, asymmetrisch gerundet, mit Bild im Inneren und Float-Blob dahinter
- [ ] Quote-Sektion hat `bg-p20`-Hintergrund mit schwebender Shape-Form oben
- [ ] Footer hat `bg-p10` mit oben abgerundeten Ecken
- [ ] Hover-States auf Karten heben leicht hoch
- [ ] Mobile (<768 px): keine horizontale Scroll-Bar, Headline bricht sauber, Grids stapeln korrekt
- [ ] Newsletter-Form ist visuell dabei (kein Endpoint-Anschluss erwartet)

## 10. Out of Scope

- Echtes Newsletter-Backend (Form bleibt Front-End-Stub)
- Multi-Page-Navigation (Tagebuch-Detail, Arten-Detail) — bleibt Single-Page
- Dark Mode (M3 unterstützt das, ist aber nicht Teil dieses Redesigns)
- SEO-/Performance-Optimierung über das aktuelle Niveau hinaus (kein Image-Format-Tuning, keine srcset)
- i18n (Texte bleiben deutsch)
- Tests (es gibt im Projekt aktuell keine Test-Infrastruktur — wird nicht in dieser Spec aufgebaut)
