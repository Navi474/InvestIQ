import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  withCredentials: true,
})

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`
  } else {
    delete api.defaults.headers.common.Authorization
  }
}

let refreshPromise = null

export function setupAuthInterceptor(onRefresh, onFail) {
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config
      const status = error.response?.status
      const url = originalRequest?.url || ''
      const isAuthRoute = url.includes('/auth/')

      if (status !== 401 || !originalRequest || originalRequest._retry || isAuthRoute) {
        return Promise.reject(error)
      }

      originalRequest._retry = true

      try {
        if (!refreshPromise) {
          refreshPromise = api.post('/auth/refresh').finally(() => {
            refreshPromise = null
          })
        }
        const res = await refreshPromise
        const newToken = res.data.accessToken
        setAuthToken(newToken)
        onRefresh(res.data)
        originalRequest.headers = originalRequest.headers || {}
        originalRequest.headers.Authorization = `Bearer ${newToken}`
        return api(originalRequest)
      } catch (refreshError) {
        setAuthToken(null)
        onFail()
        return Promise.reject(refreshError)
      }
    }
  )
}
