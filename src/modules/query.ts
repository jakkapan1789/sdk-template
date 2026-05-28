import type { AxiosInstance } from 'axios'
import type { ApiResponse, QueryPayload } from '../types.js'
import { handleApiError } from '../http.js'

export class QueryModule {
  constructor(private readonly http: AxiosInstance) {}

  async findQuery<TData = unknown, TParams = Record<string, unknown>>(
    payload: QueryPayload<TParams>,
  ): Promise<ApiResponse<TData>> {
    try {
      const response = await this.http.post<ApiResponse<TData>>('/query', payload)
      return response.data
    } catch (error) {
      handleApiError(error)
    }
  }

  async findQueryList<TData = unknown, TParams = Record<string, unknown>>(
    payload: QueryPayload<TParams>,
  ): Promise<ApiResponse<TData[]>> {
    try {
      const response = await this.http.post<ApiResponse<TData[]>>('/query', payload)
      return response.data
    } catch (error) {
      handleApiError(error)
    }
  }
}
