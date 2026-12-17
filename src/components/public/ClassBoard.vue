<!-- Today's timetable, styled like the whiteboard by the gym door. Live from the database. -->
<script setup>
import { useRequest } from '../../api/useRequest'
import { shortDate } from '../../utils/format'
import StateBlock from '../common/StateBlock.vue'

const { data, error, loading, load } = useRequest('/public/classes/today')
</script>

<template>
  <div class="panel border-t-4 border-t-plate p-5 sm:p-6">
    <div class="mb-3 flex items-baseline justify-between gap-4">
      <h2 class="text-3xl">On the floor today</h2>
      <span v-if="data" class="text-dust">{{ shortDate(data.date) }}</span>
    </div>
    <StateBlock :loading="loading" :error="error" @retry="load">
      <p v-if="!data?.classes.length" class="py-6 text-dust">No classes today. The gym floor is open as usual.</p>
      <ul v-else class="divide-y divide-steel">
        <li v-for="c in data.classes" :key="c.id" class="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 py-3.5">
          <span class="font-display text-2xl font-bold tabular-nums">{{ c.startTime }}</span>
          <span>
            <span class="block font-semibold">{{ c.name }}</span>
            <span class="block text-sm text-dust">{{ c.trainer || 'Coach to be confirmed' }}, {{ c.durationMinutes }} min</span>
          </span>
          <span class="text-right text-sm" :class="c.spotsLeft ? 'text-dust' : 'text-danger'">
            {{ c.spotsLeft ? `${c.spotsLeft} spots left` : 'Full' }}
          </span>
        </li>
      </ul>
    </StateBlock>
  </div>
</template>
