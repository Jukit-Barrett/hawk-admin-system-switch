import React, { useState } from 'react'
import { Card, Form, Input, Button, Checkbox, message, Spin } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { getLogin } from '@/api/user'
import { setToken } from '@/utils/auth'
import { useUserStoreHook } from '@/store/user'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onFinish = async (values: any) => {
    try {
      setLoading(true)
      const res = await getLogin({
        username: values.username,
        password: values.password
      })
      if (res.success) {
        message.success('登录成功')
        setToken(res.data)
        navigate('/')
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-100">
      <Card className="w-96 shadow-xl rounded-xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Hawk Thin React</h2>
          <p className="text-gray-500 text-sm mt-2">欢迎回来</p>
        </div>
        <Form
          name="normal_login"
          className="login-form"
          initialValues={{ remember: true, username: 'admin', password: '123' }}
          onFinish={onFinish}
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名!' }]}
          >
            <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Username" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码!' }]}
          >
            <Input
              prefix={<LockOutlined className="site-form-item-icon" />}
              type="password"
              placeholder="Password"
            />
          </Form.Item>
          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住密码</Checkbox>
            </Form.Item>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full" loading={loading}>
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}
