<template>
    <button
        class="bg-blue-900 text-white px-6 py-3 rounded-md hover:bg-blue-800 transition cursor-pointer !rounded-button whitespace-nowrap">{{ text }}
    </button>
</template>

<script lang="js" setup>
defineProps({
    text: {
        type: String,
        default: "click me"
    }
})
</script>

<style scoped></style>