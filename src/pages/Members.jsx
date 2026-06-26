import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Avatar, Modal, Input, Select, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined, SearchOutlined } from '@ant-design/icons'

// 模拟成员数据
const mockMembers = [
  { key: '1', name: '张三', account: 'zhangsan', dept: '产品部', position: '产品经理', status: 'active', email: 'zhangsan@company.com', phone: '13800138000' },
  { key: '2', name: '李四', account: 'lisi', dept: '设计部', position: 'UI设计师', status: 'active', email: 'lisi@company.com', phone: '13800138001' },
  { key: '3', name: '王五', account: 'wangwu', dept: '研发部', position: '前端开发', status: 'active', email: 'wangwu@company.com', phone: '13800138002' },
  { key: '4', name: '赵六', account: 'zhaoliu', dept: '研发部', position: '后端开发', status: 'active', email: 'zhaoliu@company.com', phone: '13800138003' },
  { key: '5', name: '钱七', account: 'qianqi', dept: '测试部', position: '测试工程师', status: 'active', email: 'qianqi@company.com', phone: '13800138004' },
  { key: '6', name: '孙八', account: 'sunba', dept: '运维部', position: '运维工程师', status: 'inactive', email: 'sunba@company.com', phone: '13800138005' },
]

const deptColors = {
  '产品部': 'blue',
  '设计部': 'purple',
  '研发部': 'green',
  '测试部': 'orange',
  '运维部': 'red',
}

const statusLabels = {
  'active': '在职',
  'inactive': '离职',
}

export default function Members() {
  const [members] = useState(mockMembers)
  const [searchText, setSearchText] = useState('')
  const [deptFilter, setDeptFilter] = useState('all')
  const [addModalVisible, setAddModalVisible] = useState(false)
  const [editMember, setEditMember] = useState(null)
  const [newMember, setNewMember] = useState({ name: '', account: '', dept: '', position: '', email: '', phone: '' })

  // 过滤成员
  const filteredMembers = members.filter(m => {
    const matchSearch = !searchText || 
      m.name.includes(searchText) || 
      m.account.includes(searchText) ||
      m.dept.includes(searchText)
    const matchDept = deptFilter === 'all' || m.dept === deptFilter
    return matchSearch && matchDept
  })

  // 部门统计
  const deptStats = {}
  members.forEach(m => {
    deptStats[m.dept] = (deptStats[m.dept] || 0) + 1
  })

  // 添加成员
  const handleAdd = () => {
    if (!newMember.name || !newMember.account) {
      message.warning('请填写姓名和账号')
      return
    }
    message.success(`成员 ${newMember.name} 添加成功！`)
    setAddModalVisible(false)
    setNewMember({ name: '', account: '', dept: '', position: '', email: '', phone: '' })
  }

  // 编辑成员
  const handleEdit = (member) => {
    setEditMember(member)
  }

  // 删除成员
  const handleDelete = (member) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除成员 ${member.name} 吗？`,
      onOk: () => {
        message.success('成员已删除')
      }
    })
  }

  const columns = [
    {
      title: '成员',
      key: 'member',
      render: (_, record) => (
        <Space>
          <Avatar icon={<UserOutlined />} style={{ backgroundColor: deptColors[record.dept] }} />
          <div>
            <div style={{ fontWeight: 500 }}>{record.name}</div>
            <div style={{ fontSize: 12, color: '#888' }}>@{record.account}</div>
          </div>
        </Space>
      )
    },
    {
      title: '部门',
      dataIndex: 'dept',
      key: 'dept',
      width: 100,
      render: (dept) => <Tag color={deptColors[dept]}>{dept}</Tag>
    },
    {
      title: '职位',
      dataIndex: 'position',
      key: 'position',
      width: 120,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 180,
    },
    {
      title: '电话',
      dataIndex: 'phone',
      key: 'phone',
      width: 120,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {statusLabels[status]}
        </Tag>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record)}>
            删除
          </Button>
        </Space>
      )
    }
  ]

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h2>👥 成员管理</h2>
        
        {/* 部门统计卡片 */}
        <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
          {Object.entries(deptStats).map(([dept, count]) => (
            <Card size="small" key={dept} style={{ minWidth: 120 }}>
              <div style={{ textAlign: 'center' }}>
                <Tag color={deptColors[dept]} style={{ marginBottom: 4 }}>{dept}</Tag>
                <div style={{ fontSize: 20, fontWeight: 'bold' }}>{count}</div>
                <div style={{ fontSize: 12, color: '#888' }}>人</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Card
        title="成员列表"
        extra={
          <Space>
            <Input
              placeholder="搜索成员..."
              prefix={<SearchOutlined />}
              style={{ width: 200 }}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
            <Select
              style={{ width: 120 }}
              value={deptFilter}
              onChange={setDeptFilter}
              options={[
                { label: '全部部门', value: 'all' },
                ...Object.keys(deptColors).map(d => ({ label: d, value: d }))
              ]}
            />
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setAddModalVisible(true)}>
              添加成员
            </Button>
          </Space>
        }
      >
        <Table 
          columns={columns} 
          dataSource={filteredMembers} 
          rowKey="key"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* 添加成员弹窗 */}
      <Modal
        title="添加成员"
        open={addModalVisible}
        onOk={handleAdd}
        onCancel={() => setAddModalVisible(false)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label>姓名：</label>
            <Input 
              placeholder="请输入姓名"
              value={newMember.name}
              onChange={e => setNewMember({...newMember, name: e.target.value})}
            />
          </div>
          <div>
            <label>账号：</label>
            <Input 
              placeholder="请输入账号"
              value={newMember.account}
              onChange={e => setNewMember({...newMember, account: e.target.value})}
            />
          </div>
          <div>
            <label>部门：</label>
            <Select 
              style={{ width: '100%' }}
              placeholder="选择部门"
              value={newMember.dept || undefined}
              onChange={val => setNewMember({...newMember, dept: val})}
              options={Object.keys(deptColors).map(d => ({ label: d, value: d }))}
            />
          </div>
          <div>
            <label>职位：</label>
            <Input 
              placeholder="请输入职位"
              value={newMember.position}
              onChange={e => setNewMember({...newMember, position: e.target.value})}
            />
          </div>
          <div>
            <label>邮箱：</label>
            <Input 
              placeholder="请输入邮箱"
              value={newMember.email}
              onChange={e => setNewMember({...newMember, email: e.target.value})}
            />
          </div>
          <div>
            <label>电话：</label>
            <Input 
              placeholder="请输入电话"
              value={newMember.phone}
              onChange={e => setNewMember({...newMember, phone: e.target.value})}
            />
          </div>
        </div>
      </Modal>

      {/* 编辑成员弹窗 */}
      <Modal
        title="编辑成员"
        open={!!editMember}
        onOk={() => {
          message.success('成员信息已更新')
          setEditMember(null)
        }}
        onCancel={() => setEditMember(null)}
      >
        {editMember && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label>姓名：</label>
              <Input defaultValue={editMember.name} />
            </div>
            <div>
              <label>部门：</label>
              <Select 
                style={{ width: '100%' }} 
                defaultValue={editMember.dept}
                options={Object.keys(deptColors).map(d => ({ label: d, value: d }))}
              />
            </div>
            <div>
              <label>职位：</label>
              <Input defaultValue={editMember.position} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}