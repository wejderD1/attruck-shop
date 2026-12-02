<template>
    <section class="py-12 bg-gray-50">
        <div class="container mx-auto px-4">
            <div class="flex flex-col md:flex-row md:justify-between items-center mb-8">
                <h2 class="text-2xl font-light text-blue-900">{{ sliderTitle }}</h2>
                <div class="hidden md:flex space-x-2 relative">
                    <button @click="prevSlide"
                        class="bg-white text-blue-900 h-10 w-10 rounded-full flex items-center justify-center shadow hover:shadow-md cursor-pointer !rounded-button whitespace-nowrap">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button @click="nextSlide"
                        class="bg-white text-blue-900 h-10 w-10 rounded-full flex items-center justify-center shadow hover:shadow-md cursor-pointer !rounded-button whitespace-nowrap">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>
            <swiper ref="swiperRef" :modules="swiperModules" :slides-per-view="1" :space-between="20"
                :pagination="{ clickable: true }" :breakpoints="{
                    '640': {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    '1024': {
                        slidesPerView: 4,
                        spaceBetween: 30,
                    },
                }" @swiper="onSwiperInit" class="popular-products-swiper">
                <swiper-slide v-for="(product, index) in products" :key="index">
                    <ProductCard :product="product" :key="index" />
                </swiper-slide>
            </swiper>
        </div>
    </section>
</template>

<script lang="js" setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';

const swiperModules = [Pagination, Autoplay, Navigation];

defineProps({
    products: {
        type: Array,
        default: []
    },
    sliderTitle: {
        type: String,
        default: ""
    }
})

// Swiper navigation methods
const swiperRef = ref()
const swiperInstance = ref(null)

const onSwiperInit = (swiper) => {
    swiperInstance.value = swiper
}

const nextSlide = () => {
    if (swiperInstance.value && typeof swiperInstance.value.slideNext === 'function') {
        swiperInstance.value.slideNext()
    } else {
        console.warn('Swiper not ready or slideNext not available')
    }
}

const prevSlide = () => {
    if (swiperInstance.value && typeof swiperInstance.value.slidePrev === 'function') {
        swiperInstance.value.slidePrev()
    } else {
        console.warn('Swiper not ready or slidePrev not available')
    }
}
</script>

<style scoped></style>