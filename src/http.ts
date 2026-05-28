import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import type { SDKConfig, SDKError } from './types.js'

const DEFAULT_BASE_URL = 'https://api.example.com'
const DEFAULT_TIMEOUT = 30_000

export function createHttpClient(config: SDKConfig): AxiosInstance {
  const client = axios.create({
    baseURL: config.baseURL ?? DEFAULT_BASE_URL,
    timeout: config.timeout ?? DEFAULT_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  return client
}

export function setAuthToken(client: AxiosInstance, accessToken: string): void {
  client.interceptors.request.use((reqConfig: InternalAxiosRequestConfig) => {
    reqConfig.headers.Authorization = `Bearer ${accessToken}`
    return reqConfig
  })
}

export function handleApiError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; code?: string }>
    const sdkError: SDKError = {
      code: axiosError.response?.data?.code ?? 'UNKNOWN_ERROR',
      message: axiosError.response?.data?.message ?? axiosError.message,
      status: axiosError.response?.status,
    }
    throw sdkError
  }
  throw error
}
