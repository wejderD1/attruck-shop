<template>
  <ProductList :group-name="groupName" />
</template>

<script setup>
import { useRoute } from "vue-router";
import { ref } from "vue";

const route = useRoute();
const groupName = ref(decodeURIComponent(route.params.groupName));

</script>
