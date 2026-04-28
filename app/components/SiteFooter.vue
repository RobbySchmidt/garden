<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Icon from "~/components/Icon.vue";
import Logo from "~/components/Logo.vue";

const email = ref("");

function onSubmit(event: Event) {
  event.preventDefault();
  email.value = "";
}
</script>

<template>
  <footer class="mt-12 rounded-t-[36px] bg-p10 text-p95">
    <div class="mx-auto max-w-7xl px-6 py-16 md:px-8">
      <div class="grid gap-12 md:grid-cols-[1.4fr_1fr_1.6fr]">
        <div>
          <Logo :size="36" variant="inverse" />
          <p class="mt-4 max-w-70 text-[13px] leading-relaxed text-p80">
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
