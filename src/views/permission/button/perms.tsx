import React from 'react'
import { Card, Alert, Button, Space } from 'antd'
import { useUserStoreHook } from '@/store/user'
import { hasPerms } from '@/utils/auth'

export default function PermissionButtonLogin() {
  const { username, roles, permissions } = useUserStoreHook()

  return (
    <Card title="登录接口返回按钮权限">
      <Space direction="vertical" className="w-full mb-4">
        <Alert 
          message={`当前用户：${username} | 角色：${roles.join(',')} | 权限：${permissions.join(',')}`} 
          type="info" 
        />
        <Space>
          {hasPerms('permission:btn:add') && (
            <Button type="primary">新增按钮 (权限: permission:btn:add)</Button>
          )}
          {hasPerms('permission:btn:edit') && (
            <Button type="default">编辑按钮 (权限: permission:btn:edit)</Button>
          )}
          {hasPerms('permission:btn:delete') && (
            <Button danger>删除按钮 (权限: permission:btn:delete)</Button>
          )}
        </Space>
      </Space>
    </Card>
  )
}
