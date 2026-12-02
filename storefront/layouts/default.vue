<template>
  <div>
    <CookieConsent />
    <div v-if="pending || userStore?.loading" class="flex items-center justify-center h-screen">
      <span class="text-xl font-medium animate-pulse">Ładowanie danych...</span>
    </div>
    <div v-else>
      <Header />
      <NuxtPage />
      <Footer />
    </div>
  </div>
</template>

<script setup>
import { useHead } from '#imports';
import { useAuth } from "~/composables/useAuth";

const { refreshAccessToken } = useAuth();

const userStore = useUserStore();
const productStore = useProductStore();
// const cookiesAccepted = ref(false);


useHead({
  meta: [
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Attruck.eu" },
      { name: "copyright", content: "Attruck.eu" },
      { name: "language", content: "pl" },
      { name: "revisit-after", content: "7 days" },
      { name: "rating", content: "general" },
      { name: "distribution", content: "global" },
      { name: "google-site-verification", content: "wQ-0UkqnUmfXUAD9DHhMN6HDemmf3GQAsOoD34vDwqw"},
      {
        property: "og:image",
        content: "/images/Attruck-logo.png",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Attruck.eu" },
      { property: "og:locale", content: "pl_PL" },
    ],

    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Attruck.eu",
          url: "https://attruck.eu",
          logo: "/images/Attruck-logo.png",
          sameAs: ["https://www.facebook.com/Attruck"],
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "sklep@attruck.eu",
            telephone: "+48 123 456 789",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
              ],
              opens: "07:00",
              closes: "18:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Saturday"],
              opens: "07:00",
              closes: "13:00",
            },
          ],
        }),
      },
    ],
});

// fetch groups без проверки токена, используем cookies
const { pending, refresh } = useLazyAsyncData(
  'groups', // ключ
  async () => {
    if (productStore.groups.length === 0) {
      try {
        await productStore.fetchGroups({
          // credentials: "include" уже внутри fetchGroups
        });
      } catch (error) {
        console.error('Error fetching groups:', error);
      }
    }
    return productStore.groups;
  },
  { server: false }
);

/* когда токен появился или пропал – перезапускаем */
watch(
  () => userStore.user,
  () => refresh(),          // Nuxt снова выполнит асинх-функцию
  { immediate: true }       // сработает при первом рендере и при изменениях
)

onMounted(async () => {
  if (userStore.user) {
    await refreshAccessToken();
  }

  await productStore.fetchNewProducts();

  if (!productStore.groupsLoaded) {
    await productStore.fetchGroups();
  }
})
</script>
