<template>
    <button
        class="bg-white border border-blue-900 text-blue-900 px-6 py-3 rounded-md hover:bg-blue-50 transition cursor-pointer !rounded-button whitespace-nowrap"
        >{{text}}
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