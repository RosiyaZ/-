import { useState } from 'react'
import { Table, Button, Space, Modal, Input, Select, DatePicker, message, Tag, Card, Progress, Slider } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SaveOutlined, DownloadOutlined } from '@ant-design/icons'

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

// 模拟成员数据
const mockMembers = ['张三', '李四', '王五', '赵六', '钱七']

const statusColors = {
  '待开始': 'default',
  '进行中': 'processing',
  '已完成': 'success',
}

export default function Plan() {
  const [tasks, setTasks] = useState(mockTasks)
  const [taskModalVisible, setTaskModalVisible] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [newTask, setNewTask] = useState({ name: '', owner: '', ddl: '', status: '待开始', progress: 0 })

  // 表格列配置
  const columns = [
    {
      title: '任务名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
    },
    {
      title: '负责人',
      dataIndex: 'owner',
      key: 'owner',
      render: (owner) => <Tag color="blue">{owner}</Tag>
    },
    {
      title: '截止日期',
      dataIndex: 'ddl',
      key: 'ddl',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={statusColors[status]}>{status}</Tag>
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 150,
      render: (progress, record) => (
        <Progress 
          percent={progress} 
          size="small"
          status={record.status === '已完成' ? 'success' : 'active'}
        />
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => {
            setEditTask(record)
            setNewTask(record)
            setTaskModalVisible(true)
          }}>
            编辑
          </Button>
          <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record)}>
            删除
          </Button>
        </Space>
      )
    }
  ]

  // 添加新任务
  const handleAdd = () => {
    if (!newTask.name) {
      message.warning('请输入任务名称')
      return
    }
    const task = {
      ...newTask,
      id: Date.now(),
    }
    setTasks([...tasks, task])
    message.success('任务添加成功！')
    setTaskModalVisible(false)
    setNewTask({ name: '', owner: '', ddl: '', status: '待开始', progress: 0 })
  }

  // 更新任务
  const handleUpdate = () => {
    setTasks(tasks.map(t => t.id === editTask.id ? { ...t, ...newTask } : t))
    message.success('任务更新成功！')
    setTaskModalVisible(false)
    setEditTask(null)
    setNewTask({ name: '', owner: '', ddl: '', status: '待开始', progress: 0 })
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

  // 保存表格（模拟）
  const handleSave = () => {
    console.log('保存数据:', tasks)
    message.success('保存成功！')
  }

  // 导出Excel（模拟）
  const handleExport = () => {
    message.info('导出功能开发中...')
  }

  // 统计
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === '已完成').length,
    inProgress: tasks.filter(t => t.status === '进行中').length,
    pending: tasks.filter(t => t.status === '待开始').length,
  }

  return (
    <div style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* 工具栏 */}
      <div style={{ 
        marginBottom: 16,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h2 style={{ margin: 0 }}>📊 团队协作计划表</h2>
          <span style={{ color: '#888', fontSize: 12 }}>点击单元格可以编辑</span>
        </div>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => {
            setEditTask(null)
            setNewTask({ name: '', owner: '', ddl: '', status: '待开始', progress: 0 })
            setTaskModalVisible(true)
          }}>
            添加任务
          </Button>
          <Button icon={<SaveOutlined />} onClick={handleSave}>
            保存
          </Button>
          <Button icon={<DownloadOutlined />} onClick={handleExport}>
            导出Excel
          </Button>
        </Space>
      </div>

      {/* 统计卡片 */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <Card size="small" style={{ width: 120 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#1890ff' }}>{stats.total}</div>
            <div style={{ color: '#888', fontSize: 12 }}>总任务</div>
          </div>
        </Card>
        <Card size="small" style={{ width: 120 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#52c41a' }}>{stats.completed}</div>
            <div style={{ color: '#888', fontSize: 12 }}>已完成</div>
          </div>
        </Card>
        <Card size="small" style={{ width: 120 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#faad14' }}>{stats.inProgress}</div>
            <div style={{ color: '#888', fontSize: 12 }}>进行中</div>
          </div>
        </Card>
        <Card size="small" style={{ width: 120 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#8c8c8c' }}>{stats.pending}</div>
            <div style={{ color: '#888', fontSize: 12 }}>待开始</div>
          </div>
        </Card>
      </div>

      {/* 任务表格 */}
      <Card bodyStyle={{ padding: 0 }}>
        <Table 
          columns={columns} 
          dataSource={tasks} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* 添加/编辑任务弹窗 */}
      <Modal
        title={editTask ? '编辑任务' : '添加新任务'}
        open={taskModalVisible}
        onOk={editTask ? handleUpdate : handleAdd}
        onCancel={() => {
          setTaskModalVisible(false)
          setEditTask(null)
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label>任务名称：</label>
            <Input 
              placeholder="请输入任务名称" 
              value={newTask.name}
              onChange={e => setNewTask({...newTask, name: e.target.value})}
            />
          </div>
          <div>
            <label>负责人：</label>
            <Select 
              style={{ width: '100%' }}
              placeholder="选择负责人"
              value={newTask.owner || undefined}
              onChange={val => setNewTask({...newTask, owner: val})}
              options={mockMembers.map(m => ({ label: m, value: m }))}
            />
          </div>
          <div>
            <label>截止日期：</label>
            <Input 
              placeholder="格式：YYYY-MM-DD"
              value={newTask.ddl}
              onChange={e => setNewTask({...newTask, ddl: e.target.value})}
            />
          </div>
          <div>
            <label>状态：</label>
            <Select 
              style={{ width: '100%' }}
              value={newTask.status}
              onChange={val => setNewTask({...newTask, status: val})}
              options={[
                { label: '待开始', value: '待开始' },
                { label: '进行中', value: '进行中' },
                { label: '已完成', value: '已完成' },
              ]}
            />
          </div>
          <div>
            <label>进度：</label>
            <Slider 
              min={0} 
              max={100} 
              value={newTask.progress}
              onChange={val => setNewTask({...newTask, progress: val})}
              marks={{ 0: '0%', 50: '50%', 100: '100%' }}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}