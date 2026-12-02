import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: true },
  future: {
    compatibilityVersion: 4
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/', // базовый путь
    head: {
      htmlAttrs: {
        lang: "pl",
      },
      title: "Attruck.eu – Części TIR i akcesoria",
    },
  },
  components: true,
  css: [
    "~/assets/css/main.css",
    "@fortawesome/fontawesome-free/css/all.css",
    "swiper/css",
    "swiper/css/pagination",
    "swiper/css/navigation",
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  plugins: ["~/plugins/inpost.client.ts"],
  modules: [
    "@nuxt/content",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/ui",
    "@nuxt/test-utils",
    "@nuxtjs/google-fonts",
    "@pinia/nuxt",
    "@nuxtjs/sitemap",
  ],
  googleFonts: {
    families: {
      "Nunito+Sans": true,
      Roboto: [400, 700],
    },
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "http://localhost:5000",
      inpostApiToken: process.env.INPOST_API_TOKEN || "",
      mainEmail: process.env.NUXT_PUBLIC_MAIN_EMAIL || process.env.MAIN_EMAIL || "sklep@attruck.eu",
    },
  },
  nitro: {
    prerender: {
      routes: [
        "/",
        "/regulamin",
        "/polityka-prywatnosci",
        "/about",
        "/kontakt",
        "/sitemap.xml",
      ],
    },
    routeRules: {
      "/icons/**": { proxy: false },
    },
  },
  generate: {
    fallback: true, // создаст 404.html
  },
  content: {
    markdown: {
      anchorLinks: false,
    },
  },
  icon: {
    mode: "css",
    cssLayer: "base",
    collections: ["lucide"],
    localApiEndpoint: "/icons",
  },
  pinia: {
    autoImports: ["defineStore", ["defineStore", "definePiniaStore"]],
  },
  dev: {
    hotMiddleware: false,
    debug: true,
  },
  site: {
    url: "https://attruck.eu",
  },
  sitemap: {
    hostname: "https://attruck.eu",
    routes: ["/", "/regulamin", "/polityka-prywatnosci", "/about", "/kontakt"],
    exclude: ["/order/**", "/user/**", "/confirm-email", "/404", "/403", "/products/search", "/products/product",],
    changefreq: "weekly", // как часто страницы обновляются
    priority: 0.8, // приоритет для поисковых систем
    gzip: true, // сжимать файл для экономии трафика
    xsl: "/style.xsl",
  },
});
