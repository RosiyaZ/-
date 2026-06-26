import { useState } from 'react'
import { Layout, Menu, Button, Space } from 'antd'
import { TableOutlined, UserOutlined, FileTextOutlined, TeamOutlined, SettingOutlined, MessageOutlined } from '@ant-design/icons'

import StandalonePlan from './pages/StandalonePlan'
import StandaloneMyPlan from './pages/StandaloneMyPlan'
import StandaloneMembers from './pages/StandaloneMembers'
import StandaloneReports from './pages/StandaloneReports'
import StandaloneSettings from './pages/StandaloneSettings'
import StandaloneMessages from './pages/StandaloneMessages'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: 'plan', icon: <TableOutlined />, label: '计划表' },
  { key: 'my-plan', icon: <UserOutlined />, label: '我的工作' },
  { key: 'reports', icon: <FileTextOutlined />, label: '我的日报' },
  { key: 'members', icon: <TeamOutlined />, label: '成员管理' },
  { key: 'messages', icon: <MessageOutlined />, label: '消息' },
  { key: 'settings', icon: <SettingOutlined />, label: '设置' },
]

const pageComponents = {
  'plan': <StandalonePlan />,
  'my-plan': <StandaloneMyPlan />,
  'members': <StandaloneMembers />,
  'reports': <StandaloneReports />,
  'messages': <StandaloneMessages />,
  'settings': <StandaloneSettings />,
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('plan')
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} theme="dark">
        <div style={{
          height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: collapsed ? 20 : 18, fontWeight: 'bold',
          background: 'rgba(255,255,255,0.1)',
        }}>
          {collapsed ? '协作' : '智能团队协作'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[currentPage]}
          items={menuItems}
          onClick={({ key }) => setCurrentPage(key)}
        />
      </Sider>
      <Layout>
        <Header style={{
          background: '#fff', padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 1px 4px rgba(0,21,41,0.08)',
        }}>
          <div style={{ fontSize: 16, fontWeight: 500 }}>欢迎回来，张三</div>
          <Space>
            <Button onClick={() => setCurrentPage('messages')}>消息</Button>
            <span>张三</span>
          </Space>
        </Header>
        <Content style={{ margin: 0, padding: 0, background: '#f0f2f5', overflow: 'auto' }}>
          {pageComponents[currentPage]}
        </Content>
      </Layout>
    </Layout>
  )
}