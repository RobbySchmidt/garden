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
  <section class="mx-auto max-w-7xl px-6 pb-20 md:px-8">
    <h2 class="sr-only">Themen</h2>
    <div class="rounded-4xl bg-surf-c p-5 md:p-8">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="(thema, i) in themen"
          :key="i"
          class="group bg-p99 ring-on-surf/10 hover:ring-on-surf/25 overflow-hidden rounded-3xl p-0 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div class="aspect-3/2 overflow-hidden">
            <img
              :src="thema.image.src"
              :alt="thema.image.alt"
              class="h-full w-full object-fit"
              loading="lazy"
            />
          </div>
          <CardContent class="px-6 pb-7 pt-6">
            <p class="eyebrow mb-3">{{ thema.eyebrow }}</p>
            <h3 class="font-display text-[19px] font-semibold leading-snug text-p10"
              style="font-variation-settings: 'opsz' 32, 'wdth' 95; letter-spacing: -0.015em;">
              {{ thema.titel }}
            </h3>
            <p class="mt-3 text-[13.5px] leading-relaxed text-on-surf-var">
              {{ thema.lead }}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
