import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Modal, Input, DatePicker, Select, message, Tabs, Timeline } from 'antd'
import { PlusOutlined, EditOutlined, EyeOutlined, FileTextOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'
import moment from 'moment'

// 模拟日报数据
const mockReports = [
  { 
    key: '1', 
    date: '2026-06-26', 
    summary: '完成计划表页面的基础框架搭建，集成Luckysheet组件',
    tomorrow: '继续完善任务管理功能',
    blockers: '无',
    status: '已提交'
  },
  { 
    key: '2', 
    date: '2026-06-25', 
    summary: '完成成员管理页面的UI设计和基本交互',
    tomorrow: '完成计划表页面',
    blockers: '需要后端API支持',
    status: '已提交'
  },
  { 
    key: '3', 
    date: '2026-06-24', 
    summary: '完成系统登录页面设计，与后端对接完成',
    tomorrow: '开始开发成员管理模块',
    blockers: '无',
    status: '已通过'
  },
  { 
    key: '4', 
    date: '2026-06-23', 
    summary: '完成数据库设计初稿，评审会议',
    tomorrow: '完成登录页面设计',
    blockers: '等待设计稿',
    status: '已通过'
  },
]

export default function Reports() {
  const [reports] = useState(mockReports)
  const [activeTab, setActiveTab] = useState('list')
  const [writeModalVisible, setWriteModalVisible] = useState(false)
  const [newReport, setNewReport] = useState({ summary: '', tomorrow: '', blockers: '' })

  // 提交日报
  const handleSubmit = () => {
    if (!newReport.summary) {
      message.warning('请填写今日工作总结')
      return
    }
    message.success('日报提交成功！')
    setWriteModalVisible(false)
    setNewReport({ summary: '', tomorrow: '', blockers: '' })
  }

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      sorter: (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    },
    {
      title: '工作总结',
      dataIndex: 'summary',
      key: 'summary',
    },
    {
      title: '明日计划',
      dataIndex: 'tomorrow',
      key: 'tomorrow',
    },
    {
      title: '阻碍',
      dataIndex: 'blockers',
      key: 'blockers',
      render: (text) => text === '无' ? <span style={{ color: '#52c41a' }}>{text}</span> : <span style={{ color: '#ff4d4f' }}>{text}</span>
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const colors = { '已提交': 'processing', '已通过': 'success', '已驳回': 'error' }
        return <Tag color={colors[status]}>{status}</Tag>
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: () => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
        </Space>
      )
    }
  ]

  // 统计数据
  const stats = {
    total: mockReports.length,
    thisWeek: mockReports.filter(r => {
      const reportDate = new Date(r.date)
      const now = new Date()
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      return reportDate >= weekAgo
    }).length,
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>📝 我的日报</h2>

      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: 'list',
            label: '日报列表',
            children: (
              <Card
                title={
                  <Space>
                    <FileTextOutlined />
                    <span>日报记录</span>
                    <Tag>{stats.total} 份</Tag>
                  </Space>
                }
                extra={
                  <Button type="primary" icon={<PlusOutlined />} onClick={() => setWriteModalVisible(true)}>
                    写日报
                  </Button>
                }
              >
                <Table 
                  columns={columns} 
                  dataSource={reports} 
                  rowKey="key"
                  pagination={{ pageSize: 5 }}
                />
              </Card>
            )
          },
          {
            key: 'timeline',
            label: '时间线',
            children: (
              <Card title="工作记录时间线">
                <Timeline
                  items={reports.map(r => ({
                    color: r.status === '已通过' ? 'green' : 'blue',
                    children: (
                      <div>
                        <div style={{ fontWeight: 500 }}>{r.date}</div>
                        <div style={{ color: '#666' }}>{r.summary}</div>
                        <div style={{ fontSize: 12, color: '#888' }}>
                          明日计划：{r.tomorrow}
                        </div>
                      </div>
                    )
                  }))}
                />
              </Card>
            )
          },
          {
            key: 'stats',
            label: '统计',
            children: (
              <Card title="工作统计">
                <div style={{ display: 'flex', gap: 24 }}>
                  <Card size="small" style={{ width: 200 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 36, fontWeight: 'bold', color: '#1890ff' }}>{stats.total}</div>
                      <div style={{ color: '#888' }}>总日报数</div>
                    </div>
                  </Card>
                  <Card size="small" style={{ width: 200 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 36, fontWeight: 'bold', color: '#52c41a' }}>{stats.thisWeek}</div>
                      <div style={{ color: '#888' }}>本周日报</div>
                    </div>
                  </Card>
                </div>
              </Card>
            )
          }
        ]}
      />

      {/* 写日报弹窗 */}
      <Modal
        title="填写日报"
        open={writeModalVisible}
        onOk={handleSubmit}
        onCancel={() => setWriteModalVisible(false)}
        width={600}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>📅 日期</div>
            <DatePicker style={{ width: '100%' }} defaultValue={moment()} />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>📋 今日工作总结 *</div>
            <Input.TextArea 
              rows={4}
              placeholder="今天完成了什么工作？"
              value={newReport.summary}
              onChange={e => setNewReport({...newReport, summary: e.target.value})}
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>🎯 明日计划</div>
            <Input.TextArea 
              rows={3}
              placeholder="明天计划做什么？"
              value={newReport.tomorrow}
              onChange={e => setNewReport({...newReport, tomorrow: e.target.value})}
            />
          </div>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 8 }}>🚧 遇到的问题</div>
            <Input.TextArea 
              rows={2}
              placeholder="有什么阻碍？没有则填无"
              value={newReport.blockers}
              onChange={e => setNewReport({...newReport, blockers: e.target.value})}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}