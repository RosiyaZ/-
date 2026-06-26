import { useState } from 'react'
import { Card, Table, Tag, Button, Space, Modal, Input, message, Tabs, Timeline } from 'antd'
import { PlusOutlined, EditOutlined, EyeOutlined, FileTextOutlined } from '@ant-design/icons'

const mockReports = [
  { key: '1', date: '2026-06-26', summary: '完成计划表页面的基础框架搭建，集成Luckysheet组件', tomorrow: '继续完善任务管理功能', blockers: '无', status: '已提交' },
  { key: '2', date: '2026-06-25', summary: '完成成员管理页面的UI设计和基本交互', tomorrow: '完成计划表页面', blockers: '需要后端API支持', status: '已提交' },
  { key: '3', date: '2026-06-24', summary: '完成系统登录页面设计，与后端对接完成', tomorrow: '开始开发成员管理模块', blockers: '无', status: '已通过' },
  { key: '4', date: '2026-06-23', summary: '完成数据库设计初稿，评审会议', tomorrow: '完成登录页面设计', blockers: '等待设计稿', status: '已通过' },
]

export default function StandaloneReports() {
  const [reports] = useState(mockReports)
  const [activeTab, setActiveTab] = useState('list')

  const columns = [
    { title: '日期', dataIndex: 'date', key: 'date', width: 120 },
    { title: '工作总结', dataIndex: 'summary', key: 'summary' },
    { title: '明日计划', dataIndex: 'tomorrow', key: 'tomorrow' },
    { title: '阻碍', dataIndex: 'blockers', key: 'blockers', render: t => t==='无' ? <span style={{color:'#52c41a'}}>{t}</span> : <span style={{color:'#ff4d4f'}}>{t}</span> },
    { title: '状态', dataIndex: 'status', key: 'status', render: s => <Tag color={s==='已通过'?'success':s==='已提交'?'processing':'error'}>{s}</Tag> },
    { title: '操作', key: 'action', render: () => <Space><Button type="link" size="small" icon={<EyeOutlined/>}>查看</Button><Button type="link" size="small" icon={<EditOutlined/>}>编辑</Button></Space> }
  ]

  const stats = { total: mockReports.length, thisWeek: 3 }

  const items = [
    { key: 'list', label: '日报列表', children: <Card title={<Space><FileTextOutlined/><span>日报记录</span><Tag>{stats.total}份</Tag></Space>} extra={<Button type="primary" icon={<PlusOutlined/>}>写日报</Button>}><Table columns={columns} dataSource={reports} rowKey="key" pagination={{pageSize:5}} /></Card> },
    { key: 'timeline', label: '时间线', children: <Card title="工作记录时间线"><Timeline items={reports.map(r => ({ color: r.status==='已通过'?'green':'blue', children: <div><div style={{fontWeight:500}}>{r.date}</div><div style={{color:'#666'}}>{r.summary}</div></div> }))} /></Card> },
    { key: 'stats', label: '统计', children: <Card title="工作统计"><div style={{display:'flex',gap:24}}><Card size="small" style={{width:200}}><div style={{textAlign:'center'}}><div style={{fontSize:36,fontWeight:'bold',color:'#1890ff'}}>{stats.total}</div><div style={{color:'#888'}}>总日报数</div></div></Card><Card size="small" style={{width:200}}><div style={{textAlign:'center'}}><div style={{fontSize:36,fontWeight:'bold',color:'#52c41a'}}>{stats.thisWeek}</div><div style={{color:'#888'}}>本周日报</div></div></Card></div></Card> }
  ]

  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: '#001529', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>智能团队协作</div>
        <div style={{ color: '#fff' }}>张三</div>
      </div>
      <h2>📝 我的日报</h2>
      <Tabs activeKey={activeTab} onChange={setActiveTab} items={items} />
    </div>
  )
}