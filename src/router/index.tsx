import React, { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom'
import { AuthRoute } from './AuthRoute'
import { Spin } from 'antd'

const Layout = lazy(() => import('@/layouts/index'))
const Login = lazy(() => import('@/views/login/index'))
const Welcome = lazy(() => import('@/views/welcome/index'))
const PermissionPage = lazy(() => import('@/views/permission/page/index'))
const PermissionButtonRouter = lazy(() => import('@/views/permission/button/index'))
const PermissionButtonLogin = lazy(() => import('@/views/permission/button/perms'))

const Error403 = lazy(() => import('@/views/error/403'))
const Error404 = lazy(() => import('@/views/error/404'))
const Error500 = lazy(() => import('@/views/error/500'))

const withSuspense = (Component: React.LazyExoticComponent<any>) => (
  <Suspense fallback={<div className="flex h-full w-full items-center justify-center"><Spin size="large" /></div>}>
    <Component />
  </Suspense>
)

export const constantRoutes: RouteObject[] = [
  {
    path: '/login',
    element: withSuspense(Login)
  },
  {
    path: '/',
    element: <AuthRoute>{withSuspense(Layout)}</AuthRoute>,
    children: [
      {
        path: '/',
        element: <Navigate to="/welcome" replace />
      },
      {
        path: '/welcome',
        element: withSuspense(Welcome)
      },
      {
        path: '/permission/page/index',
        element: withSuspense(PermissionPage)
      },
      {
        path: '/permission/button/router',
        element: withSuspense(PermissionButtonRouter)
      },
      {
        path: '/permission/button/login',
        element: withSuspense(PermissionButtonLogin)
      },
      {
        path: '/error/403',
        element: withSuspense(Error403)
      },
      {
        path: '/error/404',
        element: withSuspense(Error404)
      },
      {
        path: '/error/500',
        element: withSuspense(Error500)
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/error/404" replace />
  }
]

export const router = createBrowserRouter(constantRoutes)
