<script setup>
defineProps({ label: String, value: [String, Number], note: String })
</script>

<template>
  <div class="panel p-4 sm:p-5">
    <p class="text-dust">{{ label }}</p>
    <p class="mt-2 font-display text-3xl font-bold sm:text-4xl">{{ value }}</p>
    <p v-if="note" class="mt-1 text-sm text-dust">{{ note }}</p>
  </div>
</template>
