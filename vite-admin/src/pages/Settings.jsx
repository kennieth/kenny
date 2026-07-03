import { Card, Form, Input, Switch, Button, message, Divider } from 'antd'
import { useRequest } from 'ahooks'

const Settings = () => {
  const [form] = Form.useForm()

  // 模拟加载设置数据
  const { loading } = useRequest(
    () =>
      new Promise((resolve) => {
        setTimeout(
          () =>
            resolve({
              siteName: '后台管理系统',
              siteDescription: '基于 Vite + React + Ant Design 的后台框架',
              enableNotification: true,
              enableDarkMode: false,
              language: 'zh-CN',
            }),
          500
        )
      }),
    {
      onSuccess: (data) => {
        form.setFieldsValue(data)
      },
      manual: true,
      runDeps: [],
    }
  )

  // 模拟保存设置
  const saveRequest = useRequest(
    (values) =>
      new Promise((resolve) => {
        setTimeout(() => {
          console.log('保存的设置:', values)
          resolve({ success: true })
        }, 1000)
      }),
    {
      manual: true,
      onSuccess: () => {
        message.success('设置保存成功')
      },
      onError: () => {
        message.error('设置保存失败')
      },
    }
  )

  const onFinish = (values) => {
    saveRequest.run(values)
  }

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>系统设置</h2>

      <Card loading={loading} style={{ maxWidth: 800 }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            siteName: '后台管理系统',
            siteDescription: '',
            enableNotification: true,
            enableDarkMode: false,
            language: 'zh-CN',
          }}
        >
          <Divider orientation="left">基本设置</Divider>

          <Form.Item
            label="系统名称"
            name="siteName"
            rules={[{ required: true, message: '请输入系统名称' }]}
          >
            <Input placeholder="请输入系统名称" />
          </Form.Item>

          <Form.Item label="系统描述" name="siteDescription">
            <Input.TextArea
              rows={3}
              placeholder="请输入系统描述"
              showCount
              maxLength={100}
            />
          </Form.Item>

          <Form.Item label="语言" name="language">
            <Input placeholder="zh-CN" disabled />
          </Form.Item>

          <Divider orientation="left">功能设置</Divider>

          <Form.Item
            label="启用通知"
            name="enableNotification"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item
            label="深色模式"
            name="enableDarkMode"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item style={{ marginTop: 24 }}>
            <Button type="primary" htmlType="submit" loading={saveRequest.loading}>
              保存设置
            </Button>
            <Button
              style={{ marginLeft: 8 }}
              onClick={() => form.resetFields()}
            >
              重置
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Settings
