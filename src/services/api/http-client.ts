import axios from 'axios'
import { env } from '@config/env'
import { auth } from '@services/firebase'

/**
 * Optional HTTP client for a custom backend that might sit alongside
 * Firebase (e.g. payment webhooks, admin scripts, third-party
 * integrations). Not required for core app functionality — Firestore
 * is the primary data layer. Every request is automatically
 * authenticated with the current Firebase ID token when available.
 */
export const httpClient = axios.create({
  baseURL: env.apiBaseUrl ?? '',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

httpClient.interceptors.request.use(async (config) => {
  const currentUser = auth?.currentUser
  if (currentUser) {
    const token = await currentUser.getIdToken()
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (env.isDev) {
      // eslint-disable-next-line no-console
      console.error('[HTTP]', error?.response?.status, error?.response?.data ?? error.message)
    }
    return Promise.reject(error)
  }
)
