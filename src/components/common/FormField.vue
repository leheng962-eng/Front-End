<script setup>
const model = defineModel({ type: String })
defineProps({ label: String, name: String, type: { type: String, default: 'text' }, error: String, autocomplete: String })
</script>

<template>
  <div>
    <label :for="name" class="mb-1.5 block font-medium">{{ label }}</label>
    <input :id="name" v-model="model" :name="name" :type="type" :autocomplete="autocomplete" required class="input"
      :aria-invalid="!!error" :aria-describedby="error ? `${name}-error` : undefined" />
    <p v-if="error" :id="`${name}-error`" class="mt-1 text-sm text-danger">{{ error }}</p>
  </div>
</template>
