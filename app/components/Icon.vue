<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    name: string;
    filled?: boolean;
    size?: number;
    weight?: 300 | 400 | 500 | 600 | 700;
  }>(),
  {
    filled: false,
    size: 20,
    weight: 400,
  }
);
</script>

<template>
  <span
    class="material-symbols-outlined"
    :style="{
      fontSize: props.size + 'px',
      fontVariationSettings: `'FILL' ${props.filled ? 1 : 0}, 'wght' ${props.weight}, 'opsz' ${props.size}`,
    }"
    aria-hidden="true"
  >{{ name }}</span>
</template>
