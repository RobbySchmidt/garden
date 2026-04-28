<script setup lang="ts">
import Header from "~/components/Header.vue";
import Hero from "~/components/Hero.vue";
import ThemenKarten from "~/components/ThemenKarten.vue";
import Artenportraits from "~/components/Artenportraits.vue";
import ZitatBlock from "~/components/ZitatBlock.vue";
import TagebuchVorschau from "~/components/TagebuchVorschau.vue";
import SiteFooter from "~/components/SiteFooter.vue";

useHead({
  title: "Wildgarten — Magazin für naturnahes Gärtnern",
  meta: [
    {
      name: "description",
      content:
        "Geschichten, Anleitungen und Pflanzporträts für alle, die ihren Garten mit Wildbienen, Igeln und Vögeln teilen wollen.",
    },
  ],
});
</script>

<template>
  <div class="min-h-screen bg-surf text-on-surf">
    <Header />
    <main>
      <Hero />
      <ThemenKarten />
      <Artenportraits />
      <ZitatBlock />
      <TagebuchVorschau />
    </main>
    <SiteFooter />
  </div>
</template>
