export interface SDKConfig {
  customer: string
  username: string
  password: string
  baseURL?: string
  timeout?: number
}

export interface AuthData {
  customer_id: string
  access_token: string
  token_type: string
  refresh_token: string
  expires_in: string
}

export type AuthResponse = ApiResponse<AuthData>

export interface ApiResponse<T = unknown> {
  status: boolean
  message: string
  data: T
}

export interface QueryPayload<P = Record<string, unknown>> {
  product: string
  operation_no: string
  parameters: P
}

export interface SDKError {
  code: string
  message: string
  status?: number
}
