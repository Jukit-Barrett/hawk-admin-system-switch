import Axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type CustomParamsSerializer
} from 'axios'
import type {
  HawkHttpError,
  RequestMethods,
  HawkHttpResponse,
  HawkHttpRequestConfig
} from './types'
import { stringify } from 'qs'
import { getToken, formatToken } from '@/utils/auth'
import { useUserStoreHook } from '@/store/user'
import { message } from 'antd'

const defaultConfig: AxiosRequestConfig = {
  timeout: 10000,
  headers: {
    Accept: 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  },
  paramsSerializer: {
    serialize: (params) => stringify(params, { arrayFormat: 'brackets' })
  }
}

class HawkHttp {
  constructor() {
    this.httpInterceptorsRequest()
    this.httpInterceptorsResponse()
  }

  private static requests: ((token: string) => void)[] = []
  private static isRefreshing = false
  private static initConfig: HawkHttpRequestConfig = {}
  private static axiosInstance: AxiosInstance = Axios.create(defaultConfig)

  private static retryOriginalRequest(config: HawkHttpRequestConfig) {
    return new Promise((resolve) => {
      HawkHttp.requests.push((token: string) => {
        config.headers = config.headers || {}
        config.headers['Authorization'] = formatToken(token)
        resolve(config)
      })
    })
  }

  private httpInterceptorsRequest(): void {
    HawkHttp.axiosInstance.interceptors.request.use(
      async (config: HawkHttpRequestConfig): Promise<any> => {
        if (typeof config.beforeRequestCallback === 'function') {
          config.beforeRequestCallback(config)
          return config
        }
        if (HawkHttp.initConfig.beforeRequestCallback) {
          HawkHttp.initConfig.beforeRequestCallback(config)
          return config
        }

        const whiteList = ['/refresh-token', '/login']
        return whiteList.some((url) => config.url?.endsWith(url))
          ? config
          : new Promise((resolve) => {
              const data = getToken()
              if (data) {
                const now = new Date().getTime()
                const expired = parseInt(String(data.expires)) - now <= 0
                if (expired) {
                  if (!HawkHttp.isRefreshing) {
                    HawkHttp.isRefreshing = true
                    useUserStoreHook()
                      .handRefreshToken({ refreshToken: data.refreshToken })
                      .then((res) => {
                        const token = res.data.accessToken
                        config.headers = config.headers || {}
                        config.headers['Authorization'] = formatToken(token)
                        HawkHttp.requests.forEach((cb) => cb(token))
                        HawkHttp.requests = []
                      })
                      .catch(() => {
                        message.error('登录过期，请重新登录')
                        // TODO: 处理强制退出逻辑
                      })
                      .finally(() => {
                        HawkHttp.isRefreshing = false
                      })
                  }
                  resolve(HawkHttp.retryOriginalRequest(config))
                } else {
                  config.headers = config.headers || {}
                  config.headers['Authorization'] = formatToken(data.accessToken)
                  resolve(config)
                }
              } else {
                resolve(config)
              }
            })
      },
      (error) => {
        return Promise.reject(error)
      }
    )
  }

  private httpInterceptorsResponse(): void {
    const instance = HawkHttp.axiosInstance
    instance.interceptors.response.use(
      (response: HawkHttpResponse) => {
        const $config = response.config
        if (typeof $config.beforeResponseCallback === 'function') {
          $config.beforeResponseCallback(response)
          return response.data
        }
        if (HawkHttp.initConfig.beforeResponseCallback) {
          HawkHttp.initConfig.beforeResponseCallback(response)
          return response.data
        }
        return response.data
      },
      (error: HawkHttpError) => {
        const $error = error
        $error.isCancelRequest = Axios.isCancel($error)
        message.error($error.message || '请求失败')
        return Promise.reject($error)
      }
    )
  }

  public request<T>(
    method: RequestMethods,
    url: string,
    param?: AxiosRequestConfig,
    axiosConfig?: HawkHttpRequestConfig
  ): Promise<T> {
    const config = {
      method,
      url,
      ...param,
      ...axiosConfig
    } as HawkHttpRequestConfig

    return new Promise((resolve, reject) => {
      HawkHttp.axiosInstance
        .request(config)
        .then((response: any) => {
          resolve(response)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  public post<T, P = any>(
    url: string,
    params?: AxiosRequestConfig<P>,
    config?: HawkHttpRequestConfig
  ): Promise<T> {
    return this.request<T>('post', url, params, config)
  }

  public get<T, P = any>(
    url: string,
    params?: AxiosRequestConfig<P>,
    config?: HawkHttpRequestConfig
  ): Promise<T> {
    return this.request<T>('get', url, params, config)
  }
}

export const http = new HawkHttp()
