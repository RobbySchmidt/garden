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
  <section id="tagebuch" class="mx-auto max-w-7xl px-6 py-20 md:px-8">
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
          <h3
            class="font-display text-[18px] font-semibold leading-snug text-p10"
            style="font-variation-settings: 'opsz' 24, 'wdth' 95; letter-spacing: -0.015em;"
          >
            {{ eintrag.titel }}
          </h3>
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
