export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.provide(Symbol('nuxt-ui.locale-context'), {
    locale: 'pl', // Язык по умолчанию
    t: (key) => key, // Функция-заглушка для переводов
  });
});