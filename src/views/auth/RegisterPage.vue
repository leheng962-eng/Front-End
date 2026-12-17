<script setup>
import AuthForm from '../../components/common/AuthForm.vue'

const fields = [
  { name: 'fullName', label: 'Full name', autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel' },
  { name: 'password', label: 'Password (8+ characters, with a number)', type: 'password', autocomplete: 'new-password' },
]
</script>

<template>
  <AuthForm title="Join the gym" endpoint="/auth/register" :fields="fields" submit-label="Create account">
    Already a member? <RouterLink to="/login" class="text-plate underline">Log in</RouterLink>
  </AuthForm>
</template>
