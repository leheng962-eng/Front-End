<!-- Shared by Login and Register: submits to the API and shows any errors. -->
<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { http, errorMessage } from '../../api/http'
import { setSession } from '../../stores/auth'
import BrandMark from './BrandMark.vue'
import FormField from './FormField.vue'

const props = defineProps({ title: String, endpoint: String, fields: Array, submitLabel: String })

const router = useRouter()
const route = useRoute()
const form = reactive(Object.fromEntries(props.fields.map((f) => [f.name, ''])))
const fieldErrors = ref({})
const message = ref('')
const busy = ref(false)

async function submit() {
  busy.value = true
  message.value = ''
  fieldErrors.value = {}
  try {
    const { data } = await http.post(props.endpoint, form)
    setSession(data)
    // Only follow "next" for admin pages, never to another website.
    const next = String(route.query.next || '')
    router.push(data.user.role === 'ADMIN' ? (next.startsWith('/admin') ? next : '/admin') : '/')
  } catch (e) {
    message.value = errorMessage(e)
    fieldErrors.value = e.response?.data?.fields || {}
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <main class="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-10">
    <BrandMark class="mb-8" />
    <form class="panel space-y-5 p-6" novalidate @submit.prevent="submit">
      <h1 class="text-4xl">{{ title }}</h1>
      <p v-if="message" role="alert" class="rounded-md border border-danger/50 p-3 text-danger">{{ message }}</p>
      <FormField v-for="f in fields" :key="f.name" v-bind="f" v-model="form[f.name]" :error="fieldErrors[f.name]" />
      <button type="submit" class="btn-primary w-full" :disabled="busy">{{ busy ? 'Please wait' : submitLabel }}</button>
      <p class="text-center text-dust"><slot /></p>
    </form>
  </main>
</template>
