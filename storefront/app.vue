<template>
  <UApp>
    <div>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </div>
  </UApp>
</template>

<script setup>
import { provide } from "vue";

// Предоставляем пустой контекст локализации
provide(Symbol("nuxt-ui.locale-context"), {});
</script>
