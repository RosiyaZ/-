import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Progress, Modal, Input, DatePicker, Select, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'

// 模拟当前用户的任务
const myTasks = [
  { id: 1, name: '完成产品需求文档', ddl: '2026-06-30', status: '进行中', progress: 60, priority: '高', description: '完成V1.1版本的需求分析' },
  { id: 2, name: '接口文档编写', ddl: '2026-07-02', status: '进行中', progress: 80, priority: '中', description: '编写用户模块和任务模块的API接口' },
  { id: 3, name: '代码评审', ddl: '2026-07-05', status: '待开始', progress: 0, priority: '低', description: '评审前端提交的代码' },
  { id: 4, name: '周报填写', ddl: '2026-06-28', status: '已完成', progress: 100, priority: '中', description: '填写本周工作总结' },
]

const statusColors = {
  '待开始': 'default',
  '进行中': 'processing',
  '已完成': 'success',
}

const priorityColors = {
  '高': 'red',
  '中': 'orange',
  '低': 'green',
}

export default function MyPlan() {
  const [tasks] = useState(myTasks)
  const [editModalVisible, setEditModalVisible] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  // 过滤任务
  const filteredTasks = filterStatus === 'all' 
    ? tasks 
    : tasks.filter(t => t.status === filterStatus)

  // 完成任务
  const handleComplete = (task) => {
    message.success(`任务「${task.name}」已完成！`)
  }

  // 编辑任务
  const handleEdit = (task) => {
    setSelectedTask(task)
    setEditModalVisible(true)
  }

  // 删除任务
  const handleDelete = (task) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除任务「${task.name}」吗？`,
      onOk: () => {
        message.success('任务已删除')
      }
    })
  }

  const columns = [
    {
      title: '任务名称',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{text}</div>
          <div style={{ fontSize: 12, color: '#888' }}>{record.description}</div>
        </div>
      )
    },
    {
      title: '截止日期',
      dataIndex: 'ddl',
      key: 'ddl',
      width: 120,
      render: (text) => (
        <span>
          <ClockCircleOutlined style={{ marginRight: 4 }} />
          {text}
        </span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={statusColors[status]}>{status}</Tag>
      )
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority) => (
        <Tag color={priorityColors[priority]}>{priority}</Tag>
      )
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
      width: 180,
      render: (_, record) => (
        <Space>
          {record.status !== '已完成' && (
            <Button 
              type="link" 
              size="small" 
              icon={<CheckCircleOutlined />}
              onClick={() => handleComplete(record)}
            >
              完成
            </Button>
          )}
          <Button 
            type="link" 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button 
            type="link" 
            size="small" 
            danger 
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ]

  const summary = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === '已完成').length,
    inProgress: tasks.filter(t => t.status === '进行中').length,
    pending: tasks.filter(t => t.status === '待开始').length,
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h2>📋 我的工作计划</h2>
        <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
          <Card size="small" style={{ width: 150 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: '#1890ff' }}>{summary.total}</div>
              <div style={{ color: '#888' }}>总任务</div>
            </div>
          </Card>
          <Card size="small" style={{ width: 150 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: '#52c41a' }}>{summary.completed}</div>
              <div style={{ color: '#888' }}>已完成</div>
            </div>
          </Card>
          <Card size="small" style={{ width: 150 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: '#faad14' }}>{summary.inProgress}</div>
              <div style={{ color: '#888' }}>进行中</div>
            </div>
          </Card>
          <Card size="small" style={{ width: 150 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 'bold', color: '#8c8c8c' }}>{summary.pending}</div>
              <div style={{ color: '#888' }}>待开始</div>
            </div>
          </Card>
        </div>
      </div>

      <Card 
        title="任务列表"
        extra={
          <Space>
            <Select
              style={{ width: 120 }}
              value={filterStatus}
              onChange={setFilterStatus}
              options={[
                { label: '全部', value: 'all' },
                { label: '进行中', value: '进行中' },
                { label: '待开始', value: '待开始' },
                { label: '已完成', value: '已完成' },
              ]}
            />
            <Button type="primary" icon={<PlusOutlined />}>
              添加任务
            </Button>
          </Space>
        }
      >
        <Table 
          columns={columns} 
          dataSource={filteredTasks} 
          rowKey="id"
          pagination={false}
        />
      </Card>

      {/* 编辑任务弹窗 */}
      <Modal
        title="编辑任务"
        open={editModalVisible}
        onOk={() => {
          message.success('任务已更新')
          setEditModalVisible(false)
        }}
        onCancel={() => setEditModalVisible(false)}
      >
        {selectedTask && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label>任务名称：</label>
              <Input defaultValue={selectedTask.name} />
            </div>
            <div>
              <label>截止日期：</label>
              <DatePicker style={{ width: '100%' }} defaultValue={selectedTask.ddl} />
            </div>
            <div>
              <label>状态：</label>
              <Select 
                style={{ width: '100%' }} 
                defaultValue={selectedTask.status}
                options={[
                  { label: '待开始', value: '待开始' },
                  { label: '进行中', value: '进行中' },
                  { label: '已完成', value: '已完成' },
                ]}
              />
            </div>
            <div>
              <label>优先级：</label>
              <Select 
                style={{ width: '100%' }} 
                defaultValue={selectedTask.priority}
                options={[
                  { label: '高', value: '高' },
                  { label: '中', value: '中' },
                  { label: '低', value: '低' },
                ]}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}