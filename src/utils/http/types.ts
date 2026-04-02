import type {
  Method,
  AxiosError,
  AxiosResponse,
  AxiosRequestConfig
} from 'axios'

export type RequestMethods = Extract<
  Method,
  'get' | 'post' | 'put' | 'delete' | 'patch' | 'option' | 'head'
>

export interface HawkHttpError extends AxiosError {
  isCancelRequest?: boolean
}

export interface HawkHttpResponse<T = any> extends Omit<AxiosResponse<T>, 'config'> {
  config: AxiosRequestConfig & {
    beforeRequestCallback?: (request: HawkHttpRequestConfig) => void
    beforeResponseCallback?: (response: HawkHttpResponse) => void
  }
}

export interface HawkHttpRequestConfig extends AxiosRequestConfig {
  beforeRequestCallback?: (request: HawkHttpRequestConfig) => void
  beforeResponseCallback?: (response: HawkHttpResponse) => void
}
