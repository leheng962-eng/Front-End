// Who is logged in. Saved in localStorage so a page refresh keeps the session.
import { reactive } from 'vue'

const saved = JSON.parse(localStorage.getItem('auth') || 'null')

export const auth = reactive({ token: saved?.token ?? '', user: saved?.user ?? null })

export function setSession({ token, user }) {
  Object.assign(auth, { token, user })
  localStorage.setItem('auth', JSON.stringify({ token, user }))
}

export function logout() {
  Object.assign(auth, { token: '', user: null })
  localStorage.removeItem('auth')
}
