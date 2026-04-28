<script setup lang="ts">
import { onMounted } from "vue";
import {
  useSeason,
  seasonLabel,
  seasonSwatch,
  seasonsOrdered,
  type Season,
} from "~/composables/useSeason";

const season = useSeason();

function setSeason(s: Season) {
  season.value = s;
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-season", s);
  }
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem("wildgarten-season", s);
    } catch {
      /* ignore */
    }
  }
}

onMounted(() => {
  let stored: Season | null = null;
  try {
    const raw = localStorage.getItem("wildgarten-season");
    if (raw && (seasonsOrdered as string[]).includes(raw)) {
      stored = raw as Season;
    }
  } catch {
    /* ignore */
  }
  const s = stored ?? "autumn";
  season.value = s;
  document.documentElement.setAttribute("data-season", s);
});
</script>

<template>
  <div role="group" aria-label="Jahreszeit wählen" class="flex items-center gap-1.5">
    <button
      v-for="s in seasonsOrdered"
      :key="s"
      type="button"
      @click="setSeason(s)"
      :aria-label="seasonLabel[s]"
      :title="seasonLabel[s]"
      :aria-pressed="season === s"
      :class="[
        'size-5 rounded-full transition-all',
        season === s
          ? 'ring-2 ring-on-surf ring-offset-2 ring-offset-surf scale-110'
          : 'hover:scale-110 opacity-80 hover:opacity-100',
      ]"
      :style="{ backgroundColor: seasonSwatch[s] }"
    />
  </div>
</template>
