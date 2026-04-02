import { create } from 'zustand'
import { refreshTokenApi } from '@/api/user'

export interface UserState {
  isRemembered: boolean
  loginDay: number
  avatar: string
  username: string
  nickname: string
  roles: string[]
  permissions: string[]
  SET_AVATAR: (avatar: string) => void
  SET_USERNAME: (username: string) => void
  SET_NICKNAME: (nickname: string) => void
  SET_ROLES: (roles: string[]) => void
  SET_PERMS: (permissions: string[]) => void
  handRefreshToken: (data: { refreshToken: string }) => Promise<any>
}

export const useUserStore = create<UserState>((set) => ({
  isRemembered: false,
  loginDay: 7,
  avatar: '',
  username: '',
  nickname: '',
  roles: [],
  permissions: [],
  SET_AVATAR: (avatar) => set({ avatar }),
  SET_USERNAME: (username) => set({ username }),
  SET_NICKNAME: (nickname) => set({ nickname }),
  SET_ROLES: (roles) => set({ roles }),
  SET_PERMS: (permissions) => set({ permissions }),
  handRefreshToken: async (data) => {
    return new Promise<any>((resolve, reject) => {
      refreshTokenApi(data)
        .then((res) => {
          if (res?.data) {
            resolve(res)
          } else {
            reject(res)
          }
        })
        .catch((error) => {
          reject(error)
        })
    })
  }
}))

export const useUserStoreHook = () => useUserStore.getState()
