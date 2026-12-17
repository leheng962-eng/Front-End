// Reusable loading / error / data handling for any GET request.
import { ref, shallowRef, onMounted } from 'vue'
import { http, errorMessage } from './http'

export function useRequest(url) {
  const data = shallowRef(null)
  const error = ref('')
  const loading = ref(true)

  async function load() {
    loading.value = true
    error.value = ''
    try {
      data.value = (await http.get(url)).data
    } catch (e) {
      error.value = errorMessage(e)
    } finally {
      loading.value = false
    }
  }

  onMounted(load)
  return { data, error, loading, load }
}
