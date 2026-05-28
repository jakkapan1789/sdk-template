import type { AxiosInstance } from 'axios'
import type { AuthResponse, SDKConfig } from '../types.js'
import { handleApiError } from '../http.js'

export class AuthModule {
  private accessToken: string | null = null
  private refreshToken: string | null = null

  constructor(
    private readonly http: AxiosInstance,
    private readonly config: SDKConfig,
  ) {}

  async login(): Promise<AuthResponse> {
    try {
      const response = await this.http.post<AuthResponse>('/auth/login', {
        customer: this.config.customer,
        username: this.config.username,
        password: this.config.password,
      })
      this.accessToken = response.data.data.access_token
      this.refreshToken = response.data.data.refresh_token
      return response.data
    } catch (error) {
      handleApiError(error)
    }
  }

  async refresh(): Promise<AuthResponse> {
    if (!this.refreshToken) {
      throw { code: 'NO_REFRESH_TOKEN', message: 'No refresh token available' }
    }
    try {
      const response = await this.http.post<AuthResponse>('/auth/refresh', {
        refresh_token: this.refreshToken,
      })
      this.accessToken = response.data.data.access_token
      this.refreshToken = response.data.data.refresh_token
      return response.data
    } catch (error) {
      handleApiError(error)
    }
  }

  getAccessToken(): string | null {
    return this.accessToken
  }

  isAuthenticated(): boolean {
    return this.accessToken !== null
  }
}
