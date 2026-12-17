<script setup>
import { gym } from '../../config'
</script>

<template>
  <RouterLink to="/" class="flex items-center gap-2.5 font-display text-2xl font-bold">
    <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true" class="fill-plate">
      <rect x="0" y="7" width="4" height="10" rx="1" /><rect x="5" y="2" width="6" height="20" rx="2" />
      <rect x="11" y="10.5" width="12" height="3" /><rect x="23" y="2" width="6" height="20" rx="2" />
      <rect x="30" y="7" width="4" height="10" rx="1" />
    </svg>
    {{ gym.name }}
  </RouterLink>
</template>
