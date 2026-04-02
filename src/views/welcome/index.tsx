import React from 'react'
import { Card, Typography } from 'antd'

const { Title, Paragraph, Text } = Typography

export default function Welcome() {
  return (
    <Card className="w-full min-h-full shadow-sm">
      <Typography>
        <Title level={2}>欢迎使用 Hawk Admin Thin React</Title>
        <Paragraph>
          这是一个基于 <strong>React 18 + Ant Design 5 + Vite + Zustand + TailwindCSS</strong> 的中后台前端解决方案。
        </Paragraph>
        <Paragraph>
          项目从 Vue 版平滑迁移而来，保留了原有的业务逻辑，如：
          <ul>
            <li><Text strong>Zustand</Text> 替代 Pinia</li>
            <li><Text strong>React Router</Text> 替代 Vue Router</li>
            <li><Text strong>Ant Design</Text> 替代 Element Plus</li>
            <li><Text strong>无感刷新 Token</Text> 网络层改造</li>
          </ul>
        </Paragraph>
      </Typography>
    </Card>
  )
}
