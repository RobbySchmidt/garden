<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    size?: number;
    variant?: "default" | "inverse";
    href?: string;
  }>(),
  {
    size: 24,
    variant: "default",
    href: "#",
  }
);
</script>

<template>
  <a
    :href="href"
    aria-label="Wildgarten — zur Startseite"
    class="inline-flex items-baseline gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-p40 focus-visible:ring-offset-2 focus-visible:ring-offset-surf rounded-md"
  >
    <span
      class="font-display font-semibold tracking-tight"
      :class="variant === 'inverse' ? 'text-p95' : 'text-p10'"
      :style="{
        fontSize: props.size + 'px',
        fontVariationSettings: `'opsz' 96, 'wdth' 95`,
        letterSpacing: '-0.028em',
      }"
    >Wild</span><em
      class="font-display font-medium not-italic"
      :class="variant === 'inverse' ? 'text-t60' : 'text-p40'"
      :style="{
        fontSize: props.size + 'px',
        fontStyle: 'italic',
        fontVariationSettings: `'opsz' 96, 'wdth' 108`,
        letterSpacing: '-0.012em',
      }"
    >garten</em><svg
      :width="Math.round(size * 1.05)"
      :height="Math.round(size * 0.7)"
      viewBox="0 0 32 22"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      :class="variant === 'inverse' ? 'text-t60' : 'text-t60'"
      :style="{
        marginLeft: Math.round(size * 0.06) + 'px',
        transform: `translateY(${Math.round(size * 0.05)}px)`,
      }"
    >
      <g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4">
        <!-- Hauptstamm — geschwungener Bogen nach oben rechts -->
        <path d="M 2 17 C 7 14 13 13 18 11 C 22 10 24 7 27 4" />
      </g>
      <g fill="currentColor">
        <!-- Blatt links unten -->
        <path d="M 7 16 C 3.5 16 2 19 5.5 19.4 C 8.5 19.7 9.6 17.4 7 16 Z" />
        <!-- Blatt mitte rechts -->
        <path d="M 17 11.6 C 20 10.8 22 12.6 19.2 14.4 C 16.4 15.6 15.2 13 17 11.6 Z" />
        <!-- Knospe oben rechts (kleines Oval als zarte Blütenspitze) -->
        <ellipse cx="27.4" cy="3.6" rx="2.2" ry="1.6" transform="rotate(-32 27.4 3.6)" />
        <!-- Punkt-Akzent (Stempel) auf der Knospe -->
        <circle cx="27.6" cy="3.6" r="0.7" :fill="variant === 'inverse' ? '#2A0B00' : '#5A1F0E'" />
      </g>
    </svg>
  </a>
</template>
