import { onMounted, onBeforeUnmount, ref, type Ref } from "vue";

export function useFadeIn<T extends HTMLElement = HTMLElement>(): {
  el: Ref<T | null>;
  visible: Ref<boolean>;
} {
  const el = ref<T | null>(null);
  const visible = ref(false);
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!el.value || typeof window === "undefined") return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.value = true;
            observer?.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el.value);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
  });

  return { el, visible };
}
