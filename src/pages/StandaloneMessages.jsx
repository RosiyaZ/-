import { useState } from 'react'
import { Card, List, Avatar, Button, Input, Space, Tag, Empty, message, Badge } from 'antd'
import { SearchOutlined, CheckOutlined, DeleteOutlined } from '@ant-design/icons'

const mockMessages = [
  { id: '1', from: { name: '李四', dept: '设计部' }, content: 'UI设计稿已经完成了，你们可以开始开发了～', time: '2026-06-26 10:30', isRead: false, type: 'mention' },
  { id: '2', from: { name: '王五', dept: '研发部' }, content: '登录接口已经对接好了，你们测试一下', time: '2026-06-26 09:15', isRead: false, type: 'system' },
  { id: '3', from: { name: '赵六', dept: '研发部' }, content: '数据库表结构已经建好了，文档在wiki上', time: '2026-06-25 18:20', isRead: true, type: 'task' },
  { id: '4', from: { name: '钱七', dept: '测试部' }, content: '测试用例已经编写完成，大家看看有没有遗漏', time: '2026-06-25 15:45', isRead: true, type: 'system' },
  { id: '5', from: { name: '系统通知', dept: '系统' }, content: '本周五下午3点进行产品评审会议，请相关人员准时参加', time: '2026-06-25 10:00', isRead: true, type: 'notice' },
]

const typeColors = { 'mention': 'blue', 'system': 'green', 'task': 'orange', 'notice': 'red' }
const typeLabels = { 'mention': '@提及', 'system': '系统消息', 'task': '任务提醒', 'notice': '通知' }

export default function StandaloneMessages() {
  const [messages, setMessages] = useState(mockMessages)
  const [searchText, setSearchText] = useState('')
  const [selectedMessage, setSelectedMessage] = useState(null)

  const filteredMessages = messages.filter(m => !searchText || m.content.includes(searchText) || m.from.name.includes(searchText))
  const unreadCount = messages.filter(m => !m.isRead).length

  const handleRead = (msg) => {
    setMessages(messages.map(m => m.id === msg.id ? { ...m, isRead: true } : m))
    setSelectedMessage(msg)
  }

  const handleReadAll = () => { setMessages(messages.map(m => ({ ...m, isRead: true }))); message.success('全部已读') }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: '#001529', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>智能团队协作</div>
        <div style={{ color: '#fff' }}>张三</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>📬 消息中心</h2>
        <Badge count={unreadCount}><Button size="small" onClick={handleReadAll}>全部已读</Button></Badge>
      </div>
      <Input placeholder="搜索消息..." prefix={<SearchOutlined />} style={{ marginBottom: 16 }} value={searchText} onChange={e => setSearchText(e.target.value)} />
      <div style={{ display: 'flex', gap: 16 }}>
        <Card style={{ width: 350, height: 500, overflow: 'hidden' }}>
          <div style={{ height: 460, overflow: 'auto' }}>
            {filteredMessages.length === 0 ? <Empty description="暂无消息" /> : <List itemLayout="horizontal" dataSource={filteredMessages} renderItem={msg => <List.Item style={{ cursor: 'pointer', background: selectedMessage?.id === msg.id ? '#e6f7ff' : 'transparent', padding: '8px 12px' }} onClick={() => handleRead(msg)}><List.Item.Meta avatar={<Badge dot={!msg.isRead} offset={[5,5]}><Avatar style={{backgroundColor: msg.from.dept==='系统'?'#ff4d4f':'#1890ff'}}>{msg.from.name[0]}</Avatar></Badge>} title={<Space><span style={{fontWeight:500}}>{msg.from.name}</span><Tag color={typeColors[msg.type]} style={{fontSize:10}}>{typeLabels[msg.type]}</Tag></Space>} description={<div><div style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',maxWidth:200,color:'#666'}}>{msg.content}</div><div style={{fontSize:12,color:'#999'}}>{msg.time}</div></div>} /></List.Item>} />}
          </div>
        </Card>
        <Card style={{ flex: 1 }} title={selectedMessage ? <Space><Avatar style={{backgroundColor:'#1890ff'}}>{selectedMessage.from.name[0]}</Avatar><div><div style={{fontWeight:500}}>{selectedMessage.from.name}</div><div style={{fontSize:12,color:'#888'}}>{selectedMessage.from.dept}</div></div><Tag color={typeColors[selectedMessage.type]}>{typeLabels[selectedMessage.type]}</Tag></Space> : '消息详情'} extra={selectedMessage && <Space><Button icon={<CheckOutlined/>} onClick={() => { setMessages(messages.map(m => m.id === selectedMessage.id ? {...m, isRead:true} : m)); message.success('已标记为已读') }}>标记已读</Button><Button icon={<DeleteOutlined/>} danger>删除</Button></Space>}>
          {selectedMessage ? <div><div style={{fontSize:16,lineHeight:1.8,minHeight:200}}>{selectedMessage.content}</div><div style={{marginTop:20,color:'#999',fontSize:12}}>{selectedMessage.time}</div></div> : <Empty description="选择一条消息查看详情" />}
        </Card>
      </div>
    </div>
  )
}