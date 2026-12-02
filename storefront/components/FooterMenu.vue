<template>
  <div>
    <h3 class="text-xl font-light mb-4">{{ menuTitle }}</h3>
    <ul class="space-y-2">
      <li v-for="(item, index) of menuItems" :key="index">
        <a 
          :href="item.link" 
          :target="menuTitle === 'Partnery' ? '_blank' : null"
          class="text-gray-400 hover:text-white cursor-pointer">{{item.label}}</a>
      </li>
    </ul>
  </div>
</template>

<script lang="js" setup>
defineProps({
  menuItems: {
    type: Array,
    default: []
  },
  menuTitle: {
    type: String,
    default: ""
  }
});

</script>

<style scoped></style>
