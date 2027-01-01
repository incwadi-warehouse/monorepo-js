import { ref } from 'vue'
import { useRequest } from '@baldeweg/ui'
import Cookies from 'js-cookie'

export function useUpdate() {
  const { config, setAuthHeader, request } = useRequest()

  config.value.baseURL = import.meta.env.VUE_APP_API
  setAuthHeader(Cookies.get('token'))

  const news = ref([])

  const fetchNews = () => {
    return request('get', '/api/update/news')
      .then((res) => {
        news.value = res.data
      })
      .catch(() => {
        news.value = []
      })
  }

  return {
    news,
    fetchNews,
  }
}
