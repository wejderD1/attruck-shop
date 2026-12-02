<template>
  <main class="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
    <!-- 404 Code -->
    <h1 class="text-8xl font-bold text-blue-900 mb-4">404</h1>

    <!-- Message -->
    <p class="text-xl text-blue-700 mb-8 text-center">
      Coś poszło nie tak! <br /> Strony nie istnieje
    </p>

    <!-- Back to Home Button -->
    <NuxtLink
      to="/"
      class="px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition text-sm font-medium"
    >
      Powrót do strony głównej
    </NuxtLink>
  </main>
</template>

<script setup>
// Пока никакой логики не требуется — кнопка просто редиректит на главную
</script>

<style scoped>
/* Дополнительно можно добавить анимацию появления */
main {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
