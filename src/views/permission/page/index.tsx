import React from 'react'
import { Card, Alert } from 'antd'
import { useUserStoreHook } from '@/store/user'

export default function PermissionPage() {
  const { username, roles } = useUserStoreHook()
  
  return (
    <Card title="页面级权限测试">
      <Alert 
        message="页面权限校验"
        description={
          <div>
            <p>当前登录用户：<span className="font-bold text-blue-500">{username}</span></p>
            <p>拥有角色：<span className="font-bold text-green-500">{roles.join(', ')}</span></p>
            <p className="mt-2 text-gray-500">你可以尝试退出系统，使用另一个账号 (common) 登录，查看左侧菜单的变化（需结合动态路由）。</p>
          </div>
        }
        type="info"
        showIcon
      />
    </Card>
  )
}
