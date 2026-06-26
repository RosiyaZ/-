import { useState, useEffect } from 'react'
import { Layout, Menu, Badge, Dropdown, Avatar, Button, Space, Modal } from 'antd'
import {
  TableOutlined,
  UserOutlined,
  FileTextOutlined,
  TeamOutlined,
  SettingOutlined,
  BellOutlined,
  LogoutOutlined,
  SmileOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useUserStore } from '../utils/userStore'
import { getUnreadCount } from '../api/message'
import { connectSocket, disconnectSocket } from '../utils/socket'

const { Header, Sider, Content } = Layout

export default function MainLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useUserStore()
  const [unread, setUnread] = useState(0)
  const [collapsed, setCollapsed] = useState(false)

  // 监听用户变化
  useEffect(() => {
    const currentUser = useUserStore.getState().user
    if (!currentUser || !currentUser.userId) return
    loadUnreadCount()
    connectSocket()
    const onMsg = () => loadUnreadCount()
    window.addEventListener('new-message', onMsg)
    return () => {
      window.removeEventListener('new-message', onMsg)
      disconnectSocket()
    }
  }, [user])

  const loadUnreadCount = async () => {
    try {
      const res = await getUnreadCount()
      setUnread(res.count || 0)
    } catch (e) {}
  }

  const menuItems = [
    { key: '/',          icon: <TableOutlined />,    label: '计划表' },
    { key: '/my-plan',   icon: <UserOutlined />,     label: '我的工作' },
    { key: '/reports',   icon: <FileTextOutlined />, label: '我的日报' },
    { key: '/members',   icon: <TeamOutlined />,     label: '成员管理' },
    { key: '/settings',  icon: <SettingOutlined />,  label: '设置' },
  ]

  const userMenu = {
    items: [
      { key: 'profile', icon: <SmileOutlined />, label: user?.name || '未登录' },
      { type: 'divider' },
      { key: 'logout',  icon: <LogoutOutlined />, label: '退出登录', danger: true },
    ],
    onClick: ({ key }) => {
      if (key === 'logout') {
        Modal.confirm({
          title: '确认退出',
          content: '确定要退出登录吗?',
          onOk: () => { logout(); navigate('/login') },
        })
      }
    },
  }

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
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>

      <Layout>
        <Header style={{
          background: '#fff', padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 1px 4px rgba(0,21,41,0.08)',
        }}>
          <div style={{ fontSize: 16, fontWeight: 500 }}>
            欢迎回来,{user?.name || '同事'}
          </div>
          <Space size="large">
            <Badge count={unread} offset={[-5, 5]}>
              <Button
                type="text"
                icon={<BellOutlined style={{ fontSize: 20 }} />}
                onClick={() => navigate('/messages')}
              />
            </Badge>
            <Dropdown menu={userMenu}>
              <Space style={{ cursor: 'pointer' }}>
                <Avatar src={user?.avatar} icon={<UserOutlined />} />
                <span>{user?.name}</span>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content style={{ margin: 0, padding: 0, background: '#f0f2f5', overflow: 'auto' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
