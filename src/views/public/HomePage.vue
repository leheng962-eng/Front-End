<script setup>
import SiteHeader from '../../components/public/SiteHeader.vue'
import ClassBoard from '../../components/public/ClassBoard.vue'
import LoadedBar from '../../components/public/LoadedBar.vue'
import StateBlock from '../../components/common/StateBlock.vue'
import { useRequest } from '../../api/useRequest'
import { money } from '../../utils/format'
import { gym } from '../../config'

const plans = useRequest('/public/plans')
const trainers = useRequest('/public/trainers')

const services = [
  ['Gym floor', 'Squat racks, platforms, dumbbells and cardio machines, open all day.'],
  ['Group classes', 'Small coached sessions for strength, conditioning and mobility.'],
  ['Coaching', 'A trainer checks your technique and helps you plan what to do next.'],
]
</script>

<template>
  <SiteHeader />
  <main>
    <section class="relative border-b border-steel">
      <img v-if="gym.heroImage" :src="gym.heroImage" alt="" class="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div class="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div>
          <h1 class="text-6xl sm:text-7xl lg:text-8xl">Show up.<br />Load the bar.<br />Go again.</h1>
          <p class="mt-6 max-w-md text-lg text-dust">
            {{ gym.name }} is a coached strength and fitness gym. Pick a plan, book a class and keep track of your visits.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink to="/register" class="btn-primary">Join now</RouterLink>
            <RouterLink :to="{ hash: '#plans' }" class="btn-ghost">See plans and prices</RouterLink>
          </div>
        </div>
        <div id="classes"><ClassBoard /></div>
      </div>
    </section>

    <section class="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-3">
      <div v-for="[title, text] in services" :key="title" class="border-l-4 border-plate pl-5">
        <h2 class="text-3xl">{{ title }}</h2>
        <p class="mt-2 text-dust">{{ text }}</p>
      </div>
    </section>

    <section id="plans" class="border-y border-steel bg-rack">
      <div class="mx-auto max-w-6xl px-5 py-16">
        <h2 class="text-5xl">Membership plans</h2>
        <p class="mt-3 text-dust">The longer you commit, the more you load and the less each month costs.</p>
        <StateBlock class="mt-8" :loading="plans.loading.value" :error="plans.error.value" @retry="plans.load">
          <p v-if="!plans.data.value?.length" class="mt-8 text-dust">Plans are being updated. Ask us at the front desk.</p>
          <ul v-else class="mt-8 divide-y divide-steel border-y border-steel">
            <li v-for="(plan, i) in plans.data.value" :key="plan.id"
              class="grid items-center gap-4 py-6 md:grid-cols-[1.4fr_1fr_auto_auto] md:gap-8">
              <div>
                <h3 class="text-3xl">{{ plan.name }}</h3>
                <p class="mt-1 text-dust">{{ plan.description }}</p>
              </div>
              <LoadedBar :plates="i + 1" />
              <div class="md:min-w-36 md:text-right">
                <p class="font-display text-4xl font-bold">{{ money(plan.price) }}</p>
                <p class="text-sm text-dust">
                  {{ plan.durationMonths === 1 ? 'per month' : `${money(plan.price / plan.durationMonths)} a month, ${plan.durationMonths} months` }}
                </p>
              </div>
              <RouterLink to="/register" class="btn-ghost">Join {{ plan.name }}</RouterLink>
            </li>
          </ul>
        </StateBlock>
      </div>
    </section>

    <section id="trainers" class="mx-auto max-w-6xl px-5 py-16">
      <h2 class="text-5xl">Your coaches</h2>
      <StateBlock class="mt-8" :loading="trainers.loading.value" :error="trainers.error.value" @retry="trainers.load">
        <ul class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="t in trainers.data.value" :key="t.id" class="panel flex items-center gap-4 p-5">
            <img v-if="t.photoUrl" :src="t.photoUrl" :alt="t.fullName" class="size-16 rounded-full object-cover" />
            <span v-else aria-hidden="true" class="grid size-16 shrink-0 place-items-center rounded-full bg-steel font-display text-3xl font-bold text-plate">
              {{ t.fullName[0] }}
            </span>
            <div>
              <h3 class="text-2xl">{{ t.fullName }}</h3>
              <p class="text-dust">{{ t.specialty }}</p>
            </div>
          </li>
        </ul>
      </StateBlock>
    </section>
  </main>

  <footer id="visit" class="border-t border-steel bg-rack">
    <div class="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 py-12 md:flex-row">
      <div>
        <h2 class="text-4xl">Come and train</h2>
        <p class="mt-2 text-dust">{{ gym.hours }}</p>
      </div>
      <address class="space-y-1 not-italic text-dust">
        <p>{{ gym.address }}</p>
        <p>{{ gym.phone }}</p>
        <p>{{ gym.email }}</p>
      </address>
    </div>
  </footer>
</template>
