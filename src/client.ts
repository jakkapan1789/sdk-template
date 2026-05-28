import type { AxiosInstance } from 'axios'
import type { SDKConfig, AuthResponse, ApiResponse, QueryPayload } from './types.js'
import { createHttpClient, setAuthToken } from './http.js'
import { AuthModule } from './modules/auth.js'
import { QueryModule } from './modules/query.js'

export class FitsService {
  private readonly http: AxiosInstance
  private readonly authModule: AuthModule
  private readonly queryModule: QueryModule

  constructor(config: SDKConfig) {
    this.http = createHttpClient(config)
    this.authModule = new AuthModule(this.http, config)
    this.queryModule = new QueryModule(this.http)
  }

  async Auth(): Promise<AuthResponse> {
    const result = await this.authModule.login()
    setAuthToken(this.http, result.data.access_token)
    return result
  }

  async refreshAuth(): Promise<AuthResponse> {
    const result = await this.authModule.refresh()
    setAuthToken(this.http, result.data.access_token)
    return result
  }

  async findQuery<TData = unknown, TParams = Record<string, unknown>>(
    payload: QueryPayload<TParams>,
  ): Promise<ApiResponse<TData>> {
    return this.queryModule.findQuery<TData, TParams>(payload)
  }

  async findQueryList<TData = unknown, TParams = Record<string, unknown>>(
    payload: QueryPayload<TParams>,
  ): Promise<ApiResponse<TData[]>> {
    return this.queryModule.findQueryList<TData, TParams>(payload)
  }

  isAuthenticated(): boolean {
    return this.authModule.isAuthenticated()
  }
}
