<template>
    <NuxtLayout name="403">
        <!-- Main Content -->
        <main class="flex-grow flex items-center justify-center py-12 px-4">
            <template v-if="error.statusCode === 403">
                <h2 class="text-lg text-red-600">403</h2>
                <h1 class="text-2xl font-light text-red-900 mb-6 text-center">Dostęp zabroniony</h1>
            </template>
            <template v-else>
                <h1>Упс!</h1>
                <p><strong>{{ error.message }}</strong></p>
                <p>Что-то пошло не так.</p>
                <p>Извините за неудобства.</p>
            </template>
            <div class="w-full max-w-md">
                <!-- Info Box -->
                <div class="bg-white rounded-lg shadow-lg p-8">
                    <h1 class="text-2xl font-light text-red-900 mb-6 text-center">Dostęp zabroniony</h1>
                    <div>
                        <h2 class="text-lg text-red-600">403</h2>
                    </div>
                </div>
                <!-- Back to Home -->
                <div class="text-center mt-6">
                    <button data-readdy="true" class="text-sm text-gray-600 hover:text-red-900 cursor-pointer"
                        @click="handleError">
                        <i class="fas fa-arrow-left mr-1" /> Powrót do strony głównej
                    </button>
                </div>
            </div>
        </main>
    </NuxtLayout>
</template>

<script setup>
import useHead403 from '~/composables/useHead/useHead403';
const error = useError();

useHead403();

const handleError = () => {
    clearError({
        redirect: '/',
    });
};
</script>

<style lang="css" scoped></style>
