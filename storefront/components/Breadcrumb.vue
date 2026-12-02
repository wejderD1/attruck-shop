<template>
    <!-- Breadcrumb Navigation -->
    <div class="bg-white">
        <div class="container mx-auto px-4 py-8">
            <div class="flex justify-between items-center">
                <nav class="flex" aria-label="Breadcrumb">
                    <ol class="inline-flex items-center space-x-1 md:space-x-3">
                        <li class="inline-flex items-center">
                            <NuxtLink to="/">
                                <span class="text-sm text-gray-600">Strona główna</span>
                            </NuxtLink>
                            <i class="fas fa-chevron-right text-gray-400 mx-2 text-xs" />
                        </li>
                        <li v-if="back">
                            <a href="#" @click="goBack">
                                <span class="text-sm text-gray-600">Wyszukaj</span>
                            </a>
                            <i class="fas fa-chevron-right text-gray-400 mx-2 text-xs" />
                        </li>
                        <li>
                            <span class="text-sm text-gray-600 uppercase">{{ linkData }}</span>
                        </li>

                    </ol>
                </nav>
            </div>
        </div>
    </div>
</template>

<script lang="js" setup>

import { useRouter } from "vue-router";
const router = useRouter();


const props = defineProps({
    linkData: {
        type: String,
        default: ''
    },
    back: String
})

const goBack = () => {
    router.back();
};


</script>
