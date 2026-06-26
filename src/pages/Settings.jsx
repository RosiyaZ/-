import { useState } from 'react'
import { Card, Form, Input, Button, Switch, Select, Tabs, Avatar, Upload, message, Divider } from 'antd'
import { UserOutlined, UploadOutlined, SaveOutlined, BellOutlined, LockOutlined, GlobalOutlined } from '@ant-design/icons'

export default function Settings() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  // 保存个人信息
  const handleSaveProfile = async () => {
    setLoading(true)
    setTimeout(() => {
      message.success('个人信息保存成功！')
      setLoading(false)
    }, 500)
  }

  // 保存系统设置
  const handleSaveSystem = () => {
    message.success('系统设置保存成功！')
  }

  const items = [
    {
      key: 'profile',
      label: (
        <span>
          <UserOutlined />
          个人资料
        </span>
      ),
      children: (
        <Card title="基本信息">
          <div style={{ display: 'flex', gap: 40, marginBottom: 24 }}>
            <div>
              <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
              <div style={{ marginTop: 12, textAlign: 'center' }}>
                <Upload showUploadList={false}>
                  <Button icon={<UploadOutlined />}>更换头像</Button>
                </Upload>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Form form={form} layout="vertical">
                <Form.Item label="姓名" name="name" initialValue="张三">
                  <Input placeholder="请输入姓名" />
                </Form.Item>
                <Form.Item label="邮箱" name="email" initialValue="zhangsan@company.com">
                  <Input placeholder="请输入邮箱" />
                </Form.Item>
                <Form.Item label="电话" name="phone" initialValue="13800138000">
                  <Input placeholder="请输入电话" />
                </Form.Item>
                <Form.Item label="部门" name="dept" initialValue="产品部">
                  <Input disabled />
                </Form.Item>
                <Form.Item label="职位" name="position" initialValue="产品经理">
                  <Input disabled />
                </Form.Item>
              </Form>
            </div>
          </div>
          <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={handleSaveProfile}>
            保存修改
          </Button>
        </Card>
      )
    },
    {
      key: 'notification',
      label: (
        <span>
          <BellOutlined />
          通知设置
        </span>
      ),
      children: (
        <Card title="通知偏好">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontWeight: 500 }}>邮件通知</div>
                <div style={{ fontSize: 12, color: '#888' }}>通过邮件接收任务提醒和系统通知</div>
              </div>
              <Switch defaultChecked />
            </div>
            <Divider style={{ margin: '8px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontWeight: 500 }}>消息推送</div>
                <div style={{ fontSize: 12, color: '#888' }}>接收浏览器推送的新消息通知</div>
              </div>
              <Switch defaultChecked />
            </div>
            <Divider style={{ margin: '8px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontWeight: 500 }}>任务截止提醒</div>
                <div style={{ fontSize: 12, color: '#888' }}>任务截止前1天和当天的提醒通知</div>
              </div>
              <Switch defaultChecked />
            </div>
            <Divider style={{ margin: '8px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontWeight: 500 }}>日报提交提醒</div>
                <div style={{ fontSize: 12, color: '#888' }}>每日下班前的日报提交提醒</div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
          <Button type="primary" style={{ marginTop: 24 }} onClick={handleSaveSystem}>
            保存设置
          </Button>
        </Card>
      )
    },
    {
      key: 'security',
      label: (
        <span>
          <LockOutlined />
          安全设置
        </span>
      ),
      children: (
        <Card title="账号安全">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>登录密码</div>
              <div style={{ color: '#888', marginBottom: 12 }}>定期更换密码可以提高账号安全性</div>
              <Button>修改密码</Button>
            </div>
            <Divider />
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>两步验证</div>
              <div style={{ color: '#888', marginBottom: 12 }}>为账号添加额外的安全保护</div>
              <Switch /> <span style={{ marginLeft: 8, color: '#888' }}>未开启</span>
            </div>
            <Divider />
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>登录设备</div>
              <div style={{ color: '#888', marginBottom: 12 }}>管理当前登录的设备</div>
              <div style={{ padding: 12, background: '#f5f5f5', borderRadius: 8 }}>
                <div style={{ fontWeight: 500 }}>当前设备</div>
                <div style={{ fontSize: 12, color: '#888' }}>Chrome on macOS • IP: 192.168.1.100 • 首次登录</div>
              </div>
            </div>
          </div>
        </Card>
      )
    },
    {
      key: 'preference',
      label: (
        <span>
          <GlobalOutlined />
          偏好设置
        </span>
      ),
      children: (
        <Card title="显示偏好">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>语言</div>
              <Select
                style={{ width: 200 }}
                defaultValue="zh-CN"
                options={[
                  { label: '简体中文', value: 'zh-CN' },
                  { label: 'English', value: 'en-US' },
                ]}
              />
            </div>
            <Divider />
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>时区</div>
              <Select
                style={{ width: 200 }}
                defaultValue="Asia/Shanghai"
                options={[
                  { label: '中国标准时间 (UTC+8)', value: 'Asia/Shanghai' },
                  { label: '美国太平洋时间 (UTC-8)', value: 'America/Los_Angeles' },
                ]}
              />
            </div>
            <Divider />
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>日期格式</div>
              <Select
                style={{ width: 200 }}
                defaultValue="YYYY-MM-DD"
                options={[
                  { label: '2026-06-26', value: 'YYYY-MM-DD' },
                  { label: '26/06/2026', value: 'DD/MM/YYYY' },
                  { label: '06/26/2026', value: 'MM/DD/YYYY' },
                ]}
              />
            </div>
            <Divider />
            <div>
              <div style={{ fontWeight: 500, marginBottom: 8 }}>每页显示条数</div>
              <Select
                style={{ width: 200 }}
                defaultValue="10"
                options={[
                  { label: '10 条', value: '10' },
                  { label: '20 条', value: '20' },
                  { label: '50 条', value: '50' },
                ]}
              />
            </div>
          </div>
          <Button type="primary" style={{ marginTop: 24 }} onClick={handleSaveSystem}>
            保存设置
          </Button>
        </Card>
      )
    }
  ]

  return (
    <div style={{ padding: 24 }}>
      <h2>⚙️ 系统设置</h2>
      <Tabs items={items} />
    </div>
  )
}