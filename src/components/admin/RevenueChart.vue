<!-- A small bar chart drawn with plain HTML, with hover/focus values and a table view. -->
<script setup>
import { computed, ref } from 'vue'
import { money, monthName } from '../../utils/format'

const props = defineProps({ rows: { type: Array, required: true } }) // [{ month, total }]
const active = ref(null)
const showTable = ref(false)

// Round the top of the axis up to a tidy number (1, 2, 2.5 or 5 times a power of ten).
const max = computed(() => {
  const highest = Math.max(1000, ...props.rows.map((r) => r.total))
  const power = 10 ** Math.floor(Math.log10(highest))
  return [1, 2, 2.5, 5, 10].map((n) => n * power).find((n) => n >= highest)
})
const ticks = computed(() => [max.value, max.value / 2, 0])
const short = (n) => new Intl.NumberFormat('en-US', { notation: 'compact' }).format(n)
</script>

<template>
  <section class="panel p-5">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h2 class="text-2xl">Revenue by month</h2>
        <p class="text-sm text-dust">Paid payments, last 6 months. This month is still running.</p>
      </div>
      <button class="shrink-0 cursor-pointer text-sm text-plate underline" @click="showTable = !showTable">
        {{ showTable ? 'Show chart' : 'Show table' }}
      </button>
    </div>

    <table v-if="showTable" class="mt-4 w-full">
      <thead><tr class="text-left text-dust"><th class="py-2 font-medium">Month</th><th class="text-right font-medium">Revenue</th></tr></thead>
      <tbody>
        <tr v-for="r in rows" :key="r.month" class="border-t border-steel">
          <td class="py-2">{{ monthName(r.month, 'long') }}</td><td class="text-right tabular-nums">{{ money(r.total) }}</td>
        </tr>
      </tbody>
    </table>

    <div v-else class="mt-8 flex gap-3">
      <div class="flex h-56 flex-col justify-between text-right text-xs text-dust tabular-nums" aria-hidden="true">
        <span v-for="t in ticks" :key="t" class="-my-2">{{ short(t) }}</span>
      </div>
      <div class="flex-1">
        <div class="relative h-56">
          <div v-for="(t, i) in ticks" :key="t" class="absolute inset-x-0 border-t border-steel" :style="{ top: `${i * 50}%` }"></div>
          <div class="relative flex h-full">
            <button v-for="r in rows" :key="r.month" type="button" class="relative flex h-full flex-1 items-end justify-center"
              :aria-label="`${monthName(r.month, 'long')}: ${money(r.total)}`"
              @mouseenter="active = r.month" @mouseleave="active = null" @focus="active = r.month" @blur="active = null">
              <span class="relative w-3/5 max-w-10 rounded-t bg-plate" :class="{ 'brightness-125': active === r.month }"
                :style="{ height: `${(r.total / max) * 100}%` }">
                <span v-if="active === r.month" class="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-chalk px-2 py-1 text-sm font-semibold text-floor">
                  {{ money(r.total) }}
                </span>
              </span>
            </button>
          </div>
        </div>
        <div class="mt-2 flex text-center text-sm text-dust">
          <span v-for="r in rows" :key="r.month" class="flex-1">{{ monthName(r.month) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
