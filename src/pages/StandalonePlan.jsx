import { useState } from 'react'
import { Table, Button, Space, Modal, Input, Select, message, Tag, Card, Progress, Slider } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SaveOutlined, UserOutlined } from '@ant-design/icons'

// 模拟任务数据
const mockTasks = [
  { id: 1, name: '完成产品需求文档', owner: '张三', ddl: '2026-06-30', status: '进行中', progress: 60 },
  { id: 2, name: '设计UI界面', owner: '李四', ddl: '2026-07-05', status: '待开始', progress: 0 },
  { id: 3, name: '开发用户登录模块', owner: '王五', ddl: '2026-07-01', status: '已完成', progress: 100 },
  { id: 4, name: '数据库设计', owner: '赵六', ddl: '2026-07-03', status: '进行中', progress: 40 },
  { id: 5, name: '接口文档编写', owner: '张三', ddl: '2026-07-02', status: '进行中', progress: 80 },
  { id: 6, name: '前端框架搭建', owner: '王五', ddl: '2026-07-04', status: '待开始', progress: 10 },
  { id: 7, name: '后端API开发', owner: '赵六', ddl: '2026-07-06', status: '进行中', progress: 55 },
  { id: 8, name: '集成测试', owner: '钱七', ddl: '2026-07-08', status: '待开始', progress: 0 },
]

const mockMembers = ['张三', '李四', '王五', '赵六', '钱七']
const statusColors = { '待开始': 'default', '进行中': 'processing', '已完成': 'success' }

export default function StandalonePlan() {
  const [tasks, setTasks] = useState(mockTasks)
  const [taskModalVisible, setTaskModalVisible] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [newTask, setNewTask] = useState({ name: '', owner: '', ddl: '', status: '待开始', progress: 0 })

  const columns = [
    { title: '任务名称', dataIndex: 'name', key: 'name', render: (t) => <span style={{fontWeight:500}}>{t}</span> },
    { title: '负责人', dataIndex: 'owner', key: 'owner', render: (o) => <Tag color="blue">{o}</Tag> },
    { title: '截止日期', dataIndex: 'ddl', key: 'ddl' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={statusColors[s]}>{s}</Tag> },
    { title: '进度', dataIndex: 'progress', key: 'progress', width: 150, render: (p, r) => <Progress percent={p} size="small" status={r.status==='已完成'?'success':'active'} /> },
    { title: '操作', key: 'action', width: 150, render: (_, r) => (
      <Space>
        <Button type="link" size="small" icon={<EditOutlined />} onClick={() => { setEditTask(r); setNewTask(r); setTaskModalVisible(true) }}>编辑</Button>
        <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(r)}>删除</Button>
      </Space>
    )}
  ]

  const handleDelete = (task) => {
    Modal.confirm({ title: '确认删除', content: `确定删除「${task.name}」？`, onOk: () => { setTasks(tasks.filter(t => t.id !== task.id)); message.success('已删除') }})
  }

  const handleAdd = () => {
    if (!newTask.name) { message.warning('请输入任务名称'); return }
    setTasks([...tasks, { ...newTask, id: Date.now() }])
    message.success('添加成功')
    setTaskModalVisible(false)
    setNewTask({ name: '', owner: '', ddl: '', status: '待开始', progress: 0 })
  }

  const handleUpdate = () => {
    setTasks(tasks.map(t => t.id === editTask.id ? { ...t, ...newTask } : t))
    message.success('更新成功')
    setTaskModalVisible(false)
    setEditTask(null)
  }

  const stats = { total: tasks.length, completed: tasks.filter(t => t.status === '已完成').length, inProgress: tasks.filter(t => t.status === '进行中').length, pending: tasks.filter(t => t.status === '待开始').length }

  return (
    <div style={{ padding: 20 }}>
      {/* 顶部导航 */}
      <div style={{ background: '#001529', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>智能团队协作</div>
        <div style={{ color: '#fff' }}><UserOutlined /> 张三</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div><h1 style={{ margin: 0 }}>📊 计划表</h1></div>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditTask(null); setNewTask({name:'',owner:'',ddl:'',status:'待开始',progress:0}); setTaskModalVisible(true) }}>添加任务</Button>
          <Button icon={<SaveOutlined />} onClick={() => message.success('保存成功')}>保存</Button>
        </Space>
      </div>

      {/* 统计卡片 */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        {[
          { label: '总任务', value: stats.total, color: '#1890ff' },
          { label: '已完成', value: stats.completed, color: '#52c41a' },
          { label: '进行中', value: stats.inProgress, color: '#faad14' },
          { label: '待开始', value: stats.pending, color: '#8c8c8c' }
        ].map(s => (
          <Card key={s.label} size="small" style={{ width: 120 }}>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: 24, fontWeight: 'bold', color: s.color }}>{s.value}</div><div style={{ color: '#888', fontSize: 12 }}>{s.label}</div></div>
          </Card>
        ))}
      </div>

      {/* 表格 */}
      <Card bodyStyle={{ padding: 0 }}>
        <Table columns={columns} dataSource={tasks} rowKey="id" pagination={{ pageSize: 10 }} />
      </Card>

      {/* 弹窗 */}
      <Modal title={editTask ? '编辑任务' : '添加任务'} open={taskModalVisible} onOk={editTask ? handleUpdate : handleAdd} onCancel={() => setTaskModalVisible(false)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div><label>任务名称：</label><Input placeholder="请输入" value={newTask.name} onChange={e => setNewTask({...newTask, name: e.target.value})} /></div>
          <div><label>负责人：</label><Select style={{width:'100%'}} placeholder="选择" value={newTask.owner || undefined} onChange={v => setNewTask({...newTask, owner: v})} options={mockMembers.map(m => ({label:m, value:m}))} /></div>
          <div><label>截止日期：</label><Input placeholder="格式：YYYY-MM-DD" value={newTask.ddl} onChange={e => setNewTask({...newTask, ddl: e.target.value})} /></div>
          <div><label>状态：</label><Select style={{width:'100%'}} value={newTask.status} onChange={v => setNewTask({...newTask, status: v})} options={[{label:'待开始',value:'待开始'},{label:'进行中',value:'进行中'},{label:'已完成',value:'已完成'}]} /></div>
          <div><label>进度：</label><Slider min={0} max={100} value={newTask.progress} onChange={v => setNewTask({...newTask, progress: v})} marks={{0:'0%',50:'50%',100:'100%'}} /></div>
        </div>
      </Modal>
    </div>
  )
}