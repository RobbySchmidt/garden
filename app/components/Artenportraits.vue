<script setup lang="ts">
import { arten } from "~/data/arten";
import ArtenkarteCard from "~/components/ArtenkarteCard.vue";
</script>

<template>
  <section id="lebensraeume" class="mx-auto max-w-7xl px-6 pb-24 md:px-8 pt-8 md:pt-16">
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

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
      <ArtenkarteCard v-for="art in arten" :key="art.slug" :art="art" />
    </div>
  </section>
</template>
