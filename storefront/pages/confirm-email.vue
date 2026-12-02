<template>
  <div class="container mx-auto px-4 py-8 min-h-[calc(100vh-60px-320px)]">
    <div class="flex justify-between items-center mb-8">
      <PageTitle title-text="Potwierdzenie rejestracji" />
      <NuxtLink to="/" class="text-blue-900 hover:text-blue-700 flex items-center cursor-pointer">
        <i class="fas fa-arrow-left mr-2"></i> Wróć na stronę główną
      </NuxtLink>
    </div>

    <div class="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
      <div class="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
        <i class="fas fa-check-circle text-4xl text-green-600"></i>
      </div>
      <h2 class="text-2xl font-light text-gray-900 mb-4">Dziękujemy za rejestrację!</h2>
      <p class="text-gray-600 mb-6">
        Dziękujemy za dołączenie do naszej platformy! Aby aktywować swoje konto, kliknij w link poniżej, który został
        wysłany na Twój adress email:
      </p>
      <p class="text-blue-900 font-medium mb-6">
        <a :href="confirmationLink" @click.prevent="confirmEmail" class="hover:underline">
          Kliknij w link, aby potwierdzić swój adress email: {{ confirmationLink }}
        </a>
      <p v-if="error" class="text-red-600">{{ error }}</p>
      </p>
      <p class="text-gray-600">
        Po potwierdzeniu zostaniesz przekierowany na stronę logowania.
      </p>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter, useRequestURL } from '#app'
import { ref, computed } from 'vue';
import { useRuntimeConfig } from '#app';
import useHeadConfirm
 from '~/composables/useHead/useHeadConfirm';
const route = useRoute();
const router = useRouter();
const requestURL = useRequestURL()

const token = ref(route.query.token);
const userEmail = ref(route.query.email);
const error = ref('');
const config = useRuntimeConfig();
useHeadConfirm();

const confirmationLink = computed(() => {
  const origin = process.server ? requestURL.origin : window.location.origin
  return `${origin}/confirm?token=${encodeURIComponent(token.value)}&email=${encodeURIComponent(userEmail.value)}`
})

// Emai confirm
const confirmEmail = async () => {
  if (!token.value || !userEmail.value) {
    error.value = 'Brak tokenu lub emaila w parametrach'
    setTimeout(() => router.push('/user/userSignIn'), 2000)
    return
  }

  try {
    const response = await fetch(
      `${config.public.apiBase}/api/auth/confirm/${encodeURIComponent(token.value)}/${encodeURIComponent(userEmail.value)}`,
      { method: 'GET' }
    )

    if (response.status === 200) {
      router.push('/user/userSignIn')
    }
  } catch (err) {
    console.error('Błąd potwierdzenia email:', err)
    error.value = err.data?.message || 'Błąd potwierdzenia email'
    setTimeout(() => router.push('/user/userSignIn'), 2000)
  }
}
</script>

<style scoped>
.rounded-button {
  border-radius: 0.375rem;
}
</style>