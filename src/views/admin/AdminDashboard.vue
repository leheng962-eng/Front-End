<script setup>
import { ref } from 'vue'
import AdminSidebar from '../../components/admin/AdminSidebar.vue'
import StatCard from '../../components/admin/StatCard.vue'
import RevenueChart from '../../components/admin/RevenueChart.vue'
import StateBlock from '../../components/common/StateBlock.vue'
import { useRequest } from '../../api/useRequest'
import { money, number, shortDate, timeAgo } from '../../utils/format'

const menuOpen = ref(false)
const { data, error, loading, load } = useRequest('/admin/dashboard')
const endsIn = (days) => (days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`)
</script>

<template>
  <AdminSidebar :open="menuOpen" @close="menuOpen = false" />
  <div class="lg:pl-64">
    <main class="mx-auto max-w-6xl p-5 lg:p-8">
      <div class="mb-6 flex flex-wrap items-center gap-3">
        <button class="btn-ghost !px-3 !py-1.5 lg:hidden" @click="menuOpen = true">Menu</button>
        <h1 class="mr-auto text-4xl">Dashboard</h1>
        <span v-if="data" class="text-dust">{{ shortDate(data.today) }}</span>
        <button class="btn-ghost !py-1.5" :disabled="loading" @click="load">Refresh</button>
      </div>

      <StateBlock :loading="loading" :error="error" @retry="load">
        <template v-if="data">
          <div class="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
            <StatCard label="Total members" :value="number(data.stats.totalMembers)" />
            <StatCard label="Active members" :value="number(data.stats.activeMembers)" note="Membership covers today" />
            <StatCard label="Expired memberships" :value="number(data.stats.expiredMembers)" note="Members who have not renewed" />
            <StatCard label="Total revenue" :value="money(data.stats.totalRevenue)" note="All paid payments" />
            <StatCard label="Today's attendance" :value="number(data.stats.todaysAttendance)" note="Check-ins today" />
            <StatCard label="In the gym now" :value="number(data.stats.inGymNow)" note="Checked in, not yet out" />
          </div>

          <div class="mt-4 grid items-start gap-4 xl:grid-cols-[1.5fr_1fr]">
            <div class="space-y-4">
              <RevenueChart :rows="data.revenueByMonth" />
              <section class="panel p-5">
                <h2 class="text-2xl">Expiring in the next 14 days</h2>
                <p v-if="!data.expiringSoon.length" class="mt-3 text-dust">No memberships are about to expire.</p>
                <div v-else class="mt-3 overflow-x-auto">
                  <table class="w-full text-left">
                    <thead class="text-dust"><tr><th class="py-2 font-medium">Member</th><th class="font-medium">Plan</th><th class="font-medium">Ends</th><th class="text-right font-medium">When</th></tr></thead>
                    <tbody>
                      <tr v-for="m in data.expiringSoon" :key="m.id" class="border-t border-steel">
                        <td class="py-2.5 pr-3">{{ m.name }}</td><td class="pr-3">{{ m.plan }}</td>
                        <td class="whitespace-nowrap pr-3">{{ shortDate(m.endDate) }}</td>
                        <td class="whitespace-nowrap text-right" :class="{ 'text-plate': m.daysLeft <= 3 }">{{ endsIn(m.daysLeft) }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            <section class="panel p-5">
              <h2 class="text-2xl">Recent activity</h2>
              <p v-if="!data.activities.length" class="mt-3 text-dust">Nothing has happened yet.</p>
              <ul v-else class="mt-2 divide-y divide-steel">
                <li v-for="(a, i) in data.activities" :key="i" class="py-3">
                  <p><span class="font-semibold">{{ a.name }}</span> {{ a.text }}<span v-if="a.amount"> of {{ money(a.amount) }}</span></p>
                  <p class="text-sm text-dust">{{ timeAgo(a.at) }}</p>
                </li>
              </ul>
            </section>
          </div>
        </template>
      </StateBlock>
    </main>
  </div>
</template>
