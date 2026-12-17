<script setup>
import { ref } from 'vue'
import BrandMark from '../common/BrandMark.vue'
import { auth, logout } from '../../stores/auth'

const open = ref(false)
const links = [['Classes', '#classes'], ['Plans', '#plans'], ['Trainers', '#trainers'], ['Visit us', '#visit']]
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-steel bg-floor/95 backdrop-blur">
    <div class="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
      <BrandMark />
      <button class="btn-ghost !px-3 !py-1.5 md:hidden" :aria-expanded="open" aria-controls="site-nav" @click="open = !open">
        {{ open ? 'Close' : 'Menu' }}
      </button>
      <nav id="site-nav" :class="open ? 'flex' : 'hidden'"
        class="absolute inset-x-0 top-18 flex-col gap-4 border-b border-steel bg-floor p-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0">
        <RouterLink v-for="[label, hash] in links" :key="hash" :to="{ path: '/', hash }" class="text-dust hover:text-chalk" @click="open = false">
          {{ label }}
        </RouterLink>
        <template v-if="auth.user">
          <RouterLink v-if="auth.user.role === 'ADMIN'" to="/admin" class="btn-primary">Admin dashboard</RouterLink>
          <span v-else class="text-chalk">Hi, {{ auth.user.fullName.split(' ')[0] }}</span>
          <button class="btn-ghost" @click="logout">Log out</button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="font-semibold hover:text-plate">Log in</RouterLink>
          <RouterLink to="/register" class="btn-primary">Join now</RouterLink>
        </template>
      </nav>
    </div>
  </header>
</template>
