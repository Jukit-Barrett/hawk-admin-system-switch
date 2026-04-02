import Cookies from 'js-cookie'
import { useUserStoreHook } from '@/store/user'

export interface DataInfo<T> {
  accessToken: string
  expires: T
  refreshToken: string
  avatar?: string
  username?: string
  nickname?: string
  roles?: Array<string>
  permissions?: Array<string>
}

export const userKey = 'user-info'
export const TokenKey = 'authorized-token'
export const multipleTabsKey = 'multiple-tabs'

export function storageLocal() {
  return {
    getItem: <T>(key: string): T | null => {
      const val = localStorage.getItem(key)
      if (!val) return null
      try {
        return JSON.parse(val) as T
      } catch (e) {
        return null
      }
    },
    setItem: (key: string, value: any) => {
      localStorage.setItem(key, JSON.stringify(value))
    },
    removeItem: (key: string) => {
      localStorage.removeItem(key)
    }
  }
}

export function getToken(): DataInfo<number> | null {
  const cookieToken = Cookies.get(TokenKey)
  return cookieToken ? JSON.parse(cookieToken) : storageLocal().getItem(userKey)
}

export function setToken(data: DataInfo<Date | number>) {
  let expires = 0
  const { accessToken, refreshToken } = data
  const { isRemembered, loginDay } = useUserStoreHook()
  
  expires = new Date(data.expires).getTime()
  const cookieString = JSON.stringify({ accessToken, expires, refreshToken })

  expires > 0
    ? Cookies.set(TokenKey, cookieString, {
        expires: (expires - Date.now()) / 86400000
      })
    : Cookies.set(TokenKey, cookieString)

  Cookies.set(
    multipleTabsKey,
    'true',
    isRemembered
      ? { expires: loginDay }
      : {}
  )

  function setUserKey({ avatar, username, nickname, roles, permissions }: any) {
    useUserStoreHook().SET_AVATAR(avatar)
    useUserStoreHook().SET_USERNAME(username)
    useUserStoreHook().SET_NICKNAME(nickname)
    useUserStoreHook().SET_ROLES(roles)
    useUserStoreHook().SET_PERMS(permissions)
    storageLocal().setItem(userKey, {
      refreshToken,
      expires,
      avatar,
      username,
      nickname,
      roles,
      permissions
    })
  }

  if (data.username && data.roles) {
    const { username, roles } = data
    setUserKey({
      avatar: data?.avatar ?? '',
      username,
      nickname: data?.nickname ?? '',
      roles,
      permissions: data?.permissions ?? []
    })
  } else {
    const localData = storageLocal().getItem<DataInfo<number>>(userKey)
    setUserKey({
      avatar: localData?.avatar ?? '',
      username: localData?.username ?? '',
      nickname: localData?.nickname ?? '',
      roles: localData?.roles ?? [],
      permissions: localData?.permissions ?? []
    })
  }
}

export function removeToken() {
  Cookies.remove(TokenKey)
  Cookies.remove(multipleTabsKey)
  storageLocal().removeItem(userKey)
}

export const formatToken = (token: string): string => {
  return 'Bearer ' + token
}

export const hasPerms = (value: string | Array<string>): boolean => {
  if (!value) return false
  const allPerms = '*:*:*'
  const { permissions } = useUserStoreHook()
  if (!permissions) return false
  if (permissions.length === 1 && permissions[0] === allPerms) return true
  
  if (typeof value === 'string') {
    return permissions.includes(value)
  }
  
  return value.every(v => permissions.includes(v))
}
