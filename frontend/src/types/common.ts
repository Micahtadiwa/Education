/** Standard API envelope returned by the NestJS backend. */
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface Paginated<T> {
  items: T[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface PaginationParams {
  page?: number
  pageSize?: number
  search?: string
  sort?: string
}

export interface ApiError {
  statusCode: number
  message: string
  errors?: Record<string, string[]>
}

export type Nullable<T> = T | null

/** Any lazily-loaded route module. */
export type LazyModule = () => Promise<{ default: React.ComponentType }>
