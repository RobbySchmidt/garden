import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['shadcn-nuxt'],
  shadcn: {
    prefix: '',
    componentDir: '@/components/ui',
  },
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      script: [
        {
          // Setzt data-season auf <html> SYNCHRON vor dem ersten Paint,
          // damit die Tonal-Palette ohne Flash-Of-Wrong-Color cascaden kann.
          innerHTML:
            "(function(){try{var s=localStorage.getItem('wildgarten-season');if(s!=='spring'&&s!=='summer'&&s!=='autumn'&&s!=='winter')s='autumn';document.documentElement.setAttribute('data-season',s);}catch(e){document.documentElement.setAttribute('data-season','autumn');}})();",
          tagPosition: 'head',
        },
      ],
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})
