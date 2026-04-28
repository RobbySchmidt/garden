<script setup lang="ts">
import Logo from "~/components/Logo.vue";
import SeasonSwitcher from "~/components/SeasonSwitcher.vue";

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
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 md:px-8">
      <Logo :size="34" />
      <div class="flex items-center gap-5">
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
        <SeasonSwitcher />
      </div>
    </div>
  </header>
</template>
