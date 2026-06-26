import { useState } from 'react'
import { Table, Button, Space, Modal, Input, Select, message, Tag, Card, Progress } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

// 模拟任务数据
const mockTasks = [
  { id: 1, name: '完成产品需求文档', owner: '张三', ddl: '2026-06-30', status: '进行中', progress: 60 },
  { id: 2, name: '设计UI界面', owner: '李四', ddl: '2026-07-05', status: '待开始', progress: 0 },
  { id: 3, name: '开发用户登录模块', owner: '王五', ddl: '2026-07-01', status: '已完成', progress: 100 },
  { id: 4, name: '数据库设计', owner: '赵六', ddl: '2026-07-03', status: '进行中', progress: 40 },
  { id: 5, name: '接口文档编写', owner: '张三', ddl: '2026-07-02', status: '进行中', progress: 80 },
]

const statusColors = { '待开始': 'default', '进行中': 'processing', '已完成': 'success' }

export default function TestPlan() {
  const [tasks] = useState(mockTasks)

  const columns = [
    { title: '任务名称', dataIndex: 'name', key: 'name', render: (t) => <b>{t}</b> },
    { title: '负责人', dataIndex: 'owner', key: 'owner', render: (o) => <Tag color="blue">{o}</Tag> },
    { title: '截止日期', dataIndex: 'ddl', key: 'ddl' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s) => <Tag color={statusColors[s]}>{s}</Tag> },
    { title: '进度', dataIndex: 'progress', key: 'progress', render: (p) => <Progress percent={p} size="small" /> },
  ]

  return (
    <div style={{ padding: 20 }}>
      <h1>📊 团队协作计划表</h1>
      <p>当前用户：张三（自动登录）</p>
      <Card>
        <Table columns={columns} dataSource={tasks} rowKey="id" pagination={false} />
      </Card>
    </div>
  )
}