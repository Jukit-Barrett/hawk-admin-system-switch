import React from 'react'
import { Card, Space, Button, Alert } from 'antd'
import { useUserStoreHook } from '@/store/user'
import { hasPerms } from '@/utils/auth'

export default function PermissionButtonRouter() {
  const { username, roles, permissions } = useUserStoreHook()

  // 模拟 Vue 指令 v-auth 的 React 高阶组件
  const Auth = ({ value, children }: { value: string | string[], children: React.ReactNode }) => {
    return hasPerms(value) ? <>{children}</> : null
  }

  return (
    <Card title="路由级按钮权限">
      <Space direction="vertical" className="w-full mb-4">
        <Alert 
          message={`当前用户：${username} | 角色：${roles.join(',')} | 权限：${permissions.join(',')}`} 
          type="success" 
        />
        <Space>
          <Auth value="permission:btn:add">
            <Button type="primary">新增按钮 (auth: permission:btn:add)</Button>
          </Auth>
          
          <Auth value="permission:btn:edit">
            <Button type="default">编辑按钮 (auth: permission:btn:edit)</Button>
          </Auth>
          
          <Auth value="permission:btn:delete">
            <Button danger>删除按钮 (auth: permission:btn:delete)</Button>
          </Auth>
        </Space>
      </Space>
    </Card>
  )
}
