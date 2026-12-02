<template>
  <div v-if="showConsent" class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 z-50">
    <div class="container mx-auto">
      <div class="flex flex-col items-center justify-between gap-5">
        <div>
          <p class="text-gray-700 text-sm">
            Lubisz dobre ciastka? My też! Niektóre pliki cookies są wymagane do prawidłowego działania strony. Zaakceptuj także dodatkowe pliki cookies, związane z wydajnością usług, serwisami społecznościowymi i marketingiem. Pliki cookie służą także do personalizacji reklam. Dzięki nim otrzymasz najlepsze doświadczenie naszej strony internetowej, którą stale doskonalimy. Udzielona dobrowolnie zgoda w każdej chwili może być wycofana lub zmodyfikowana. Więcej informacji o wykorzystywanych plikach cookies znajdziesz w naszej <a href="/polityka-prywatnosci" class="text-blue-900 underline">Polityce prywatności</a>. Jeśli wolisz określić swoje preferencje precyzyjnie – zapoznaj się z rodzajami plików cookies poniżej.
          </p>
        </div>
        <div class="flex space-x-4">
          <button
            class="bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
            @click="acceptCookies"
          >
            ОК
          </button>
          <button
            class="text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition cursor-pointer border border-gray-600 px-4 py-2 rounded-md w-40"
            @click="declineCookies"
          >
            Nie zezwalaj
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useCookie } from '#imports';

const showConsent = ref(false);
const cookie = useCookie('cookieConsent', { maxAge: 31536000 }); // 1 год

// Проверяем куку на клиенте
onMounted(() => {
  if (!cookie.value) {
    showConsent.value = true; // показываем баннер только если нет согласия/отказа
  }
});

const acceptCookies = () => {
  cookie.value = 'accepted';
  showConsent.value = false;
};

const declineCookies = () => {
  cookie.value = 'declined';
  showConsent.value = false;
};
</script>


<style lang="scss" scoped></style>