<template>
    <h1 class="text-3xl font-light text-blue-900">{{ titleText }}</h1>
</template>

<script lang="js" setup>
defineProps({
    titleText: {
        type: String,
        default: ''
    }
});
</script>

<style scoped></style>