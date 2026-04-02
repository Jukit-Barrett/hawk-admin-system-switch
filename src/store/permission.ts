import { create } from 'zustand'

export interface PermissionState {
  constantMenus: any[]
  wholeMenus: any[]
  buttonAuth: string[]
  isFetching: boolean
  SET_WHOLE_MENUS: (menus: any[]) => void
  SET_BUTTON_AUTH: (auths: string[]) => void
  SET_IS_FETCHING: (isFetching: boolean) => void
}

export const usePermissionStore = create<PermissionState>((set) => ({
  constantMenus: [],
  wholeMenus: [],
  buttonAuth: [],
  isFetching: false,
  SET_WHOLE_MENUS: (wholeMenus) => set({ wholeMenus }),
  SET_BUTTON_AUTH: (buttonAuth) => set({ buttonAuth }),
  SET_IS_FETCHING: (isFetching) => set({ isFetching })
}))

export const usePermissionStoreHook = () => usePermissionStore.getState()
