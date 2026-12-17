<script setup>
import AuthForm from '../../components/common/AuthForm.vue'

const fields = [
  { name: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autocomplete: 'current-password' },
]
</script>

<template>
  <AuthForm title="Log in" endpoint="/auth/login" :fields="fields" submit-label="Log in">
    New here? <RouterLink to="/register" class="text-plate underline">Create an account</RouterLink>
  </AuthForm>
</template>
