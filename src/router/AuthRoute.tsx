import React, { useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { getToken } from '@/utils/auth'
import { usePermissionStore } from '@/store/permission'
import { useSystemStore } from '@/store/system'
import { getAsyncRoutes } from '@/api/routes'
import { message } from 'antd'

const whiteList = ['/login']

export function AuthRoute({ children }: { children: React.ReactElement }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { isFetching, wholeMenus, SET_WHOLE_MENUS, SET_IS_FETCHING } = usePermissionStore()
  const { currentSystem } = useSystemStore()
  const prevSystemId = useRef(currentSystem.id)
  
  // 判断动态路由页面的访问权限
  const isHasAuth = () => {
    // 假设后端返回的数据里包含 roles，这里做一个简单的角色拦截校验示例
    // 如果没有获取到菜单，先放行，等获取后再判断；如果已获取菜单，则检查当前路由是否在权限内
    // (此处可根据实际的 asyncRoutes 结构深度定制)
    return true
  }

  useEffect(() => {
    const token = getToken()
    
    // 无 Token 且不在白名单，跳转登录
    if (!token) {
      if (whiteList.indexOf(location.pathname) === -1) {
        navigate('/login', { replace: true })
      }
      return
    }

    // 有 Token 且在登录页，重定向到首页
    if (location.pathname === '/login') {
      navigate('/', { replace: true })
      return
    }

    // 判断系统是否切换
    const systemChanged = prevSystemId.current !== currentSystem.id
    if (systemChanged) {
      prevSystemId.current = currentSystem.id
      SET_WHOLE_MENUS([]) // 清空菜单，触发重新获取
    }

    // 判断是否需要拉取动态路由菜单
    if ((wholeMenus.length === 0 || systemChanged) && !isFetching) {
      SET_IS_FETCHING(true)
      getAsyncRoutes(currentSystem.id)
        .then((res) => {
          if (res.success) {
            SET_WHOLE_MENUS(res.data)
          }
        })
        .catch((e) => {
          message.error('获取菜单失败')
          console.error(e)
        })
        .finally(() => {
          SET_IS_FETCHING(false)
        })
    }
  }, [location.pathname, navigate, currentSystem.id, wholeMenus.length, isFetching, SET_WHOLE_MENUS, SET_IS_FETCHING])

  return children
}
