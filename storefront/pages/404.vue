<template>
    <NuxtLayout name="404">
        <!-- Main Content -->
        <main class="flex-grow flex items-center justify-center py-12 px-4">
            <template v-if="error.statusCode === 404">
                <h2 class="text-lg text-blue-600">404</h2>
                <h1 class="text-2xl font-light text-blue-900 mb-6 text-center">Strony nie istnieje</h1>
            </template>
            <template v-else>
                <h1>Упс!</h1>
                <p><strong>{{ error.message }}</strong></p>
                <p>Что-то пошло не так.</p>
                <p>Извините за неудобства.</p>
            </template>
            <div class="w-full max-w-md">
                <!-- Sign In Form -->
                <div class="bg-white rounded-lg shadow-lg p-8">
                    <h1 class="text-2xl font-light text-blue-900 mb-6 text-center">Strony nie istnieje</h1>
                    <div>
                        <h2 class="text-lg text-blue-600">404</h2>
                    </div>
                </div>
                <!-- Back to Home -->
                <div class="text-center mt-6">
                    <button data-readdy="true" class="text-sm text-gray-600 hover:text-blue-900 cursor-pointer"
                        @click="handleError">
                        <i class="fas fa-arrow-left mr-1" /> Powrót do strony głównej
                    </button>
                </div>
            </div>
        </main>
    </NuxtLayout>
</template>

<script setup>
import useHead404 from '~/composables/useHead/useHead404';
const error = useError();

useHead404();

const handleError = () => {
    clearError({
        redirect: '/',
    });
};
</script>

<style lang="css" scoped></style>