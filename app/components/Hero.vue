<script setup lang="ts">
import { computed } from "vue";
import { Button } from "@/components/ui/button";
import { useSeason, seasonLabel, seasonIssue } from "~/composables/useSeason";

const season = useSeason();
const eyebrow = computed(
  () => `Ausgabe Nº ${seasonIssue[season.value]} — ${seasonLabel[season.value]}`
);
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Float-Blob hinter dem Hero -->
    <div
      class="absolute -top-12 -right-24 z-0 hidden h-60 w-60 md:block"
      style="background: var(--color-p90); border-radius: 50% 60% 50% 60% / 60% 50% 60% 50%;"
      aria-hidden="true"
    />
    <div class="relative z-10 mx-auto max-w-7xl px-6 pt-12 pb-20 md:px-8 md:pt-16 md:pb-28">
      <div class="grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-16">
        <div>
          <span
            class="inline-block rounded-full bg-p90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-p40"
          >
            {{ eyebrow }}
          </span>
          <h1
            class="font-display text-[44px] leading-none font-semibold tracking-tight text-p10 sm:text-[56px] md:text-[64px] lg:text-[72px]"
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
