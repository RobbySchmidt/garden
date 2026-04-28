<script setup lang="ts">
import { Card, CardContent } from "@/components/ui/card";
import type { Art } from "#shared/types/art";

defineProps<{ art: Art }>();
</script>

<template>
  <Card
    class="group art-card bg-p99 ring-on-surf/10 hover:ring-on-surf/25 overflow-hidden rounded-3xl p-0 transition-all hover:-translate-y-0.5 hover:shadow-md"
  >
    <div class="art-img-wrap m-3 mb-0 aspect-4/3 overflow-hidden rounded-2xl">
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
