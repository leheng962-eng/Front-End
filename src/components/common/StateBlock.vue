<!-- Shows loading, error (with retry) or the content. -->
<script setup>
defineProps({ loading: Boolean, error: String })
defineEmits(['retry'])
</script>

<template>
  <div v-if="loading" role="status" class="space-y-3 py-2">
    <span class="sr-only">Loading</span>
    <div v-for="i in 3" :key="i" class="h-12 animate-pulse rounded-md bg-steel/50"></div>
  </div>
  <div v-else-if="error" role="alert" class="panel p-6">
    <p class="text-danger">{{ error }}</p>
    <button class="btn-ghost mt-4" @click="$emit('retry')">Try again</button>
  </div>
  <slot v-else />
</template>
