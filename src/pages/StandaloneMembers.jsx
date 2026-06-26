import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Avatar, Modal, Input, Select, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined, SearchOutlined } from '@ant-design/icons'

const mockMembers = [
  { key: '1', name: '张三', account: 'zhangsan', dept: '产品部', position: '产品经理', status: 'active', email: 'zhangsan@company.com', phone: '13800138000' },
  { key: '2', name: '李四', account: 'lisi', dept: '设计部', position: 'UI设计师', status: 'active', email: 'lisi@company.com', phone: '13800138001' },
  { key: '3', name: '王五', account: 'wangwu', dept: '研发部', position: '前端开发', status: 'active', email: 'wangwu@company.com', phone: '13800138002' },
  { key: '4', name: '赵六', account: 'zhaoliu', dept: '研发部', position: '后端开发', status: 'active', email: 'zhaoliu@company.com', phone: '13800138003' },
  { key: '5', name: '钱七', account: 'qianqi', dept: '测试部', position: '测试工程师', status: 'active', email: 'qianqi@company.com', phone: '13800138004' },
  { key: '6', name: '孙八', account: 'sunba', dept: '运维部', position: '运维工程师', status: 'inactive', email: 'sunba@company.com', phone: '13800138005' },
]

const deptColors = { '产品部': 'blue', '设计部': 'purple', '研发部': 'green', '测试部': 'orange', '运维部': 'red' }

export default function StandaloneMembers() {
  const [members, setMembers] = useState(mockMembers)
  const [searchText, setSearchText] = useState('')
  const [editModalVisible, setEditModalVisible] = useState(false)
  const [addModalVisible, setAddModalVisible] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [addForm, setAddForm] = useState({ name: '', account: '', dept: '', position: '', email: '', phone: '' })

  const filteredMembers = members.filter(m => !searchText || m.name.includes(searchText) || m.account.includes(searchText) || m.dept.includes(searchText))

  // 编辑成员
  const handleEdit = (member) => {
    setSelectedMember(member)
    setEditForm({ ...member })
    setEditModalVisible(true)
  }

  // 保存编辑
  const handleSaveEdit = () => {
    setMembers(members.map(m => m.key === selectedMember.key ? { ...m, ...editForm } : m))
    message.success('成员信息已更新')
    setEditModalVisible(false)
  }

  // 删除成员
  const handleDelete = (member) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除成员「${member.name}」吗？`,
      onOk: () => {
        setMembers(members.filter(m => m.key !== member.key))
        message.success('成员已删除')
      }
    })
  }

  // 添加成员
  const handleAdd = () => {
    if (!addForm.name || !addForm.account) {
      message.warning('请填写姓名和账号')
      return
    }
    const newMember = {
      ...addForm,
      key: String(Date.now()),
      status: 'active'
    }
    setMembers([...members, newMember])
    message.success(`成员 ${addForm.name} 添加成功！`)
    setAddModalVisible(false)
    setAddForm({ name: '', account: '', dept: '', position: '', email: '', phone: '' })
  }

  const deptStats = {}
  members.forEach(m => { deptStats[m.dept] = (deptStats[m.dept] || 0) + 1 })

  const columns = [
    { title: '成员', key: 'member', render: (_, r) => <Space><Avatar style={{backgroundColor:deptColors[r.dept]}}>{r.name[0]}</Avatar><div><div style={{fontWeight:500}}>{r.name}</div><div style={{fontSize:12,color:'#888'}}>@{r.account}</div></div></Space> },
    { title: '部门', dataIndex: 'dept', key: 'dept', render: d => <Tag color={deptColors[d]}>{d}</Tag> },
    { title: '职位', dataIndex: 'position', key: 'position' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    { title: '电话', dataIndex: 'phone', key: 'phone' },
    { title: '状态', dataIndex: 'status', key: 'status', render: s => <Tag color={s==='active'?'green':'default'}>{s==='active'?'在职':'离职'}</Tag> },
    { title: '操作', key: 'action', width: 150, render: r => (
      <Space size="small">
        <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(r)}>
          编辑
        </Button>
        <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(r)}>
          删除
        </Button>
      </Space>
    )}
  ]

  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: '#001529', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>智能团队协作</div>
        <div style={{ color: '#fff' }}>张三</div>
      </div>
      <h2>👥 成员管理</h2>
      <div style={{ display: 'flex', gap: 12, marginTop: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        {Object.entries(deptStats).map(([dept, count]) => <Card key={dept} size="small" style={{minWidth:120}}><div style={{textAlign:'center'}}><Tag color={deptColors[dept]} style={{marginBottom:4}}>{dept}</Tag><div style={{fontSize:20,fontWeight:'bold'}}>{count}</div><div style={{fontSize:12,color:'#888'}}>人</div></div></Card>)}
      </div>
      <Card title="成员列表" extra={<Space><Input placeholder="搜索..." prefix={<SearchOutlined/>} style={{width:200}} value={searchText} onChange={e=>setSearchText(e.target.value)} /><Button type="primary" icon={<PlusOutlined/>} onClick={() => setAddModalVisible(true)}>添加成员</Button></Space>}>
        <Table columns={columns} dataSource={filteredMembers} rowKey="key" pagination={{pageSize:10}} />
      </Card>

      {/* 编辑成员弹窗 */}
      <Modal
        title="编辑成员"
        open={editModalVisible}
        onOk={handleSaveEdit}
        onCancel={() => setEditModalVisible(false)}
        okText="保存"
        cancelText="取消"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>姓名</div>
            <Input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>部门</div>
            <Select style={{ width: '100%' }} value={editForm.dept} onChange={v => setEditForm({...editForm, dept: v})} options={Object.keys(deptColors).map(d => ({ label: d, value: d }))} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>职位</div>
            <Input value={editForm.position} onChange={e => setEditForm({...editForm, position: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>邮箱</div>
            <Input value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>电话</div>
            <Input value={editForm.phone} onChange={e => setEditForm({...editForm, phone: e.target.value})} />
          </div>
        </div>
      </Modal>

      {/* 添加成员弹窗 */}
      <Modal
        title="添加成员"
        open={addModalVisible}
        onOk={handleAdd}
        onCancel={() => setAddModalVisible(false)}
        okText="添加"
        cancelText="取消"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>姓名 *</div>
            <Input placeholder="请输入姓名" value={addForm.name} onChange={e => setAddForm({...addForm, name: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>账号 *</div>
            <Input placeholder="请输入账号" value={addForm.account} onChange={e => setAddForm({...addForm, account: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>部门</div>
            <Select style={{ width: '100%' }} placeholder="选择部门" value={addForm.dept || undefined} onChange={v => setAddForm({...addForm, dept: v})} options={Object.keys(deptColors).map(d => ({ label: d, value: d }))} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>职位</div>
            <Input placeholder="请输入职位" value={addForm.position} onChange={e => setAddForm({...addForm, position: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>邮箱</div>
            <Input placeholder="请输入邮箱" value={addForm.email} onChange={e => setAddForm({...addForm, email: e.target.value})} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>电话</div>
            <Input placeholder="请输入电话" value={addForm.phone} onChange={e => setAddForm({...addForm, phone: e.target.value})} />
          </div>
        </div>
      </Modal>
    </div>
  )
}