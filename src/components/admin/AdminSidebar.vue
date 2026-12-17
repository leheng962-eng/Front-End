<script setup>
import { useRouter } from 'vue-router'
import BrandMark from '../common/BrandMark.vue'
import { auth, logout } from '../../stores/auth'

defineProps({ open: Boolean })
defineEmits(['close'])

const router = useRouter()
// Items without a "to" are planned modules that are not built yet.
const items = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Members' }, { label: 'Memberships' }, { label: 'Payments' }, { label: 'Attendance' },
  { label: 'Trainers' }, { label: 'Classes' }, { label: 'Reports' }, { label: 'Settings' },
]

function signOut() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-30 bg-black/60 lg:hidden" @click="$emit('close')"></div>
  <!-- "max-lg:invisible" keeps the closed mobile drawer out of keyboard focus order. -->
  <aside :class="open ? 'translate-x-0' : '-translate-x-full max-lg:invisible'"
    class="fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-y-auto border-r border-steel bg-rack p-4 transition-all lg:translate-x-0">
    <BrandMark class="px-2 py-2" />
    <nav class="mt-6 flex-1 space-y-1" aria-label="Admin">
      <template v-for="item in items" :key="item.label">
        <RouterLink v-if="item.to" :to="item.to" class="block rounded-md bg-plate px-3 py-2 font-semibold text-floor" @click="$emit('close')">
          {{ item.label }}
        </RouterLink>
        <span v-else class="flex cursor-default justify-between px-3 py-2 text-dust" aria-disabled="true">
          {{ item.label }}<span class="text-xs">Soon</span>
        </span>
      </template>
    </nav>
    <div class="mt-4 border-t border-steel px-2 pt-4">
      <p class="truncate font-semibold">{{ auth.user?.fullName }}</p>
      <p class="truncate text-sm text-dust">{{ auth.user?.email }}</p>
      <button class="btn-ghost mt-3 w-full" @click="signOut">Log out</button>
    </div>
  </aside>
</template>
