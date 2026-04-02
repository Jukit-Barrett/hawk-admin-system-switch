import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SubSystem {
  id: string
  name: string
  logo: string
}

export const subSystems: SubSystem[] = [
  {
    id: 'admin',
    name: '中台管理系统',
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
  },
  {
    id: 'mall',
    name: '电商子系统',
    logo: 'https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg'
  },
  // {
  //   id: 'crm',
  //   name: '客户关系系统客户关系系统客户关系系统',
  //   logo: 'https://gw.alipayobjects.com/zos/antfincdn/FLrTNDvlCR/antx.svg'
  // }
]

export interface SystemState {
  currentSystem: SubSystem
  SET_CURRENT_SYSTEM: (sys: SubSystem) => void
}

export const useSystemStore = create<SystemState>()(
  persist(
    (set) => ({
      currentSystem: subSystems[0],
      SET_CURRENT_SYSTEM: (currentSystem) => set({ currentSystem })
    }),
    {
      name: 'hawk-system-store'
    }
  )
)

export const useSystemStoreHook = () => useSystemStore.getState()
