import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Progress, Modal, Input, Select, Slider, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'

const myTasks = [
  { id: 1, name: '完成产品需求文档', ddl: '2026-06-30', status: '进行中', progress: 60, priority: '高', description: '完成V1.1版本的需求分析' },
  { id: 2, name: '接口文档编写', ddl: '2026-07-02', status: '进行中', progress: 80, priority: '中', description: '编写用户模块和任务模块的API接口' },
  { id: 3, name: '代码评审', ddl: '2026-07-05', status: '待开始', progress: 0, priority: '低', description: '评审前端提交的代码' },
  { id: 4, name: '周报填写', ddl: '2026-06-28', status: '已完成', progress: 100, priority: '中', description: '填写本周工作总结' },
]

const statusColors = { '待开始': 'default', '进行中': 'processing', '已完成': 'success' }
const priorityColors = { '高': 'red', '中': 'orange', '低': 'green' }

export default function StandaloneMyPlan() {
  const [tasks, setTasks] = useState(myTasks)
  const [filterStatus, setFilterStatus] = useState('all')
  const [editModalVisible, setEditModalVisible] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [editForm, setEditForm] = useState({})

  const filteredTasks = filterStatus === 'all' ? tasks : tasks.filter(t => t.status === filterStatus)

  // 完成任务
  const handleComplete = (task) => {
    setTasks(tasks.map(t => t.id === task.id ? { ...t, status: '已完成', progress: 100 } : t))
    message.success(`「${task.name}」已完成！`)
  }

  // 编辑任务
  const handleEdit = (task) => {
    setSelectedTask(task)
    setEditForm({ ...task })
    setEditModalVisible(true)
  }

  // 删除任务
  const handleDelete = (task) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除任务「${task.name}」吗？`,
      onOk: () => {
        setTasks(tasks.filter(t => t.id !== task.id))
        message.success('任务已删除')
      }
    })
  }

  // 保存编辑
  const handleSaveEdit = () => {
    setTasks(tasks.map(t => t.id === selectedTask.id ? { ...t, ...editForm } : t))
    message.success('任务已更新')
    setEditModalVisible(false)
  }

  // 添加任务
  const handleAdd = () => {
    const newTask = {
      id: Date.now(),
      name: '新任务',
      ddl: '2026-07-15',
      status: '待开始',
      progress: 0,
      priority: '中',
      description: '新任务描述'
    }
    setTasks([...tasks, newTask])
    handleEdit(newTask)
  }

  const columns = [
    { title: '任务名称', key: 'name', render: (_, r) => <div><div style={{fontWeight:500}}>{r.name}</div><div style={{fontSize:12,color:'#888'}}>{r.description}</div></div> },
    { title: '截止日期', dataIndex: 'ddl', key: 'ddl', render: t => <span><ClockCircleOutlined style={{marginRight:4}}/>{t}</span> },
    { title: '状态', dataIndex: 'status', key: 'status', render: s => <Tag color={statusColors[s]}>{s}</Tag> },
    { title: '优先级', dataIndex: 'priority', key: 'priority', render: p => <Tag color={priorityColors[p]}>{p}</Tag> },
    { title: '进度', dataIndex: 'progress', key: 'progress', render: (p, r) => <Progress percent={p} size="small" status={r.status==='已完成'?'success':'active'} /> },
    { title: '操作', key: 'action', width: 200, render: r => (
      <Space size="small">
        {r.status !== '已完成' && (
          <Button type="link" size="small" icon={<CheckCircleOutlined />} onClick={() => handleComplete(r)}>
            完成
          </Button>
        )}
        <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(r)}>
          编辑
        </Button>
        <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(r)}>
          删除
        </Button>
      </Space>
    )}
  ]

  const summary = { total: tasks.length, completed: tasks.filter(t => t.status === '已完成').length, inProgress: tasks.filter(t => t.status === '进行中').length, pending: tasks.filter(t => t.status === '待开始').length }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: '#001529', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>智能团队协作</div>
        <div style={{ color: '#fff' }}>张三</div>
      </div>
      <h2>📋 我的工作</h2>
      <div style={{ display: 'flex', gap: 16, marginTop: 16, marginBottom: 24 }}>
        {[{label:'总任务',v:summary.total,c:'#1890ff'},{label:'已完成',v:summary.completed,c:'#52c41a'},{label:'进行中',v:summary.inProgress,c:'#faad14'},{label:'待开始',v:summary.pending,c:'#8c8c8c'}].map(x => (
          <Card key={x.label} size="small" style={{width:120}}><div style={{textAlign:'center'}}><div style={{fontSize:24,fontWeight:'bold',color:x.c}}>{x.v}</div><div style={{color:'#888',fontSize:12}}>{x.label}</div></div></Card>
        ))}
      </div>
      <Card title="任务列表" extra={<Space><Select style={{width:120}} value={filterStatus} onChange={setFilterStatus} options={[{label:'全部',value:'all'},{label:'进行中',value:'进行中'},{label:'待开始',value:'待开始'},{label:'已完成',value:'已完成'}]} /><Button type="primary" icon={<PlusOutlined/>} onClick={handleAdd}>添加任务</Button></Space>}>
        <Table columns={columns} dataSource={filteredTasks} rowKey="id" pagination={false} />
      </Card>

      {/* 编辑任务弹窗 */}
      <Modal
        title="编辑任务"
        open={editModalVisible}
        onOk={handleSaveEdit}
        onCancel={() => setEditModalVisible(false)}
        okText="保存"
        cancelText="取消"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>任务名称</div>
            <Input 
              value={editForm.name} 
              onChange={e => setEditForm({...editForm, name: e.target.value})}
              placeholder="请输入任务名称"
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>任务描述</div>
            <Input.TextArea 
              value={editForm.description} 
              onChange={e => setEditForm({...editForm, description: e.target.value})}
              placeholder="请输入任务描述"
              rows={2}
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>截止日期</div>
            <Input 
              value={editForm.ddl} 
              onChange={e => setEditForm({...editForm, ddl: e.target.value})}
              placeholder="格式：YYYY-MM-DD"
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>状态</div>
            <Select 
              style={{ width: '100%' }}
              value={editForm.status}
              onChange={v => setEditForm({...editForm, status: v})}
              options={[
                { label: '待开始', value: '待开始' },
                { label: '进行中', value: '进行中' },
                { label: '已完成', value: '已完成' },
              ]}
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>优先级</div>
            <Select 
              style={{ width: '100%' }}
              value={editForm.priority}
              onChange={v => setEditForm({...editForm, priority: v})}
              options={[
                { label: '高', value: '高' },
                { label: '中', value: '中' },
                { label: '低', value: '低' },
              ]}
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>进度：{editForm.progress || 0}%</div>
            <Slider 
              min={0} 
              max={100} 
              value={editForm.progress || 0}
              onChange={v => setEditForm({...editForm, progress: v})}
              marks={{ 0: '0%', 50: '50%', 100: '100%' }}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}