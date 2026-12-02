<template>
    <!-- ProductsContainer -->
    <section class="py-12 bg-gray-50">
        <div class="container mx-auto px-4">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-3xl font-light text-blue-900">{{kategoryName}}</h2>
                <!-- <button
                    class="text-blue-900 hover:text-blue-700 font-medium cursor-pointer !rounded-button whitespace-nowrap">
                    Wyświetl wszystko <i class="fas fa-arrow-right ml-2"/>
                </button> -->
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(product, index) in products" :key="index">
                    <ProductCard :key="index" :product="product"/>
                </div>
            </div>
        </div>
    </section>
</template>

<script lang="js" setup>
defineProps({
    products: {
        type: Array,
        default: []
    },
    kategoryName: {
        type: String,
        default: ''
    }
});
</script>

<style scoped></style>