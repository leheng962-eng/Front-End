<!-- A barbell that carries more plates the longer the plan is. -->
<script setup>
defineProps({ plates: { type: Number, required: true } })
const heights = [64, 56, 46, 36]
</script>

<template>
  <svg viewBox="0 0 260 72" class="h-16 w-full max-w-65" aria-hidden="true">
    <rect x="0" y="33" width="260" height="6" rx="3" class="fill-steel" />
    <rect x="76" y="31" width="4" height="10" class="fill-dust" /><rect x="180" y="31" width="4" height="10" class="fill-dust" />
    <g v-for="i in Math.min(plates, 4)" :key="i" class="fill-plate">
      <rect :x="76 - i * 15" :y="36 - heights[i - 1] / 2" width="12" :height="heights[i - 1]" rx="3" />
      <rect :x="172 + i * 15" :y="36 - heights[i - 1] / 2" width="12" :height="heights[i - 1]" rx="3" />
    </g>
  </svg>
</template>
