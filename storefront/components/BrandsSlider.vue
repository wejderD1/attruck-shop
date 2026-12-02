<template>
  <section class="py-12 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center mb-8">
        <h2 class="text-3xl font-light text-blue-900">Nasi dostawcy</h2>
        <div class="flex space-x-2 relative">
          <button @click="prevSlide"
            class="bg-white text-blue-900 h-10 w-10 rounded-full flex items-center justify-center shadow hover:shadow-md cursor-pointer !rounded-button whitespace-nowrap">
            <i class="fas fa-chevron-left" />
          </button>
          <button @click="nextSlide"
            class="bg-white text-blue-900 h-10 w-10 rounded-full flex items-center justify-center shadow hover:shadow-md cursor-pointer !rounded-button whitespace-nowrap">
            <i class="fas fa-chevron-right" />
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
        }" @swiper="onSwiperInit">
        <swiper-slide v-for="(slideImages, index) in slides" :key="index">
          <div class="grid grid-cols-5 gap-4 my-8">
            <img v-for="(img, i) in slideImages" :key="i" :src="img" class="w-full h-auto object-contain" />
          </div>
        </swiper-slide>
      </swiper>
    </div>
  </section>
</template>

<script lang="js" setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
const swiperModules = [Pagination, Autoplay, Navigation];

// Динамически импортируем все изображения из assets/img/brands
const images = import.meta.glob('@/assets/img/delivers/*.{jpg,jpeg,png,webp,svg}', { eager: true })
const brandImages = Object.values(images).map((m) => m.default || m)
// Функция для разбиения массива на группы по N элементов
function chunkArray(arr, size) {
  const chunks = []
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size))
  }
  return chunks
}

// Разбиваем на батчи по 10 изображений
const slides = chunkArray(brandImages, 10)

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