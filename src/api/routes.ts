import { http } from '@/utils/http'

export type AsyncRouteResult = {
  success: boolean
  data: Array<any>
}

export const getAsyncRoutes = (systemId?: string) => {
  return http.request<AsyncRouteResult>('get', '/get-async-routes', { params: { systemId } })
}
