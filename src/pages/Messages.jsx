import { useState } from 'react'
import { Card, List, Avatar, Button, Input, Space, Tag, Empty, message, Badge, Modal } from 'antd'
import { SearchOutlined, SendOutlined, DeleteOutlined, CheckOutlined, UserOutlined } from '@ant-design/icons'

// 模拟消息数据
const mockMessages = [
  {
    id: '1',
    from: { name: '李四', avatar: null, dept: '设计部' },
    content: 'UI设计稿已经完成了，你们可以开始开发了～',
    time: '2026-06-26 10:30',
    isRead: false,
    type: 'mention',
  },
  {
    id: '2',
    from: { name: '王五', avatar: null, dept: '研发部' },
    content: '登录接口已经对接好了，你们测试一下',
    time: '2026-06-26 09:15',
    isRead: false,
    type: 'system',
  },
  {
    id: '3',
    from: { name: '赵六', avatar: null, dept: '研发部' },
    content: '数据库表结构已经建好了，文档在wiki上',
    time: '2026-06-25 18:20',
    isRead: true,
    type: 'task',
  },
  {
    id: '4',
    from: { name: '钱七', avatar: null, dept: '测试部' },
    content: '测试用例已经编写完成，大家看看有没有遗漏',
    time: '2026-06-25 15:45',
    isRead: true,
    type: 'system',
  },
  {
    id: '5',
    from: { name: '系统通知', avatar: null, dept: '系统' },
    content: '本周五下午3点进行产品评审会议，请相关人员准时参加',
    time: '2026-06-25 10:00',
    isRead: true,
    type: 'notice',
  },
]

const typeColors = {
  'mention': 'blue',
  'system': 'green',
  'task': 'orange',
  'notice': 'red',
}

const typeLabels = {
  'mention': '@提及',
  'system': '系统消息',
  'task': '任务提醒',
  'notice': '通知',
}

export default function Messages() {
  const [messages, setMessages] = useState(mockMessages)
  const [searchText, setSearchText] = useState('')
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [replyText, setReplyText] = useState('')

  // 过滤消息
  const filteredMessages = messages.filter(m => 
    !searchText || m.content.includes(searchText) || m.from.name.includes(searchText)
  )

  // 未读数
  const unreadCount = messages.filter(m => !m.isRead).length

  // 标记已读
  const handleRead = (msg) => {
    setMessages(messages.map(m => 
      m.id === msg.id ? { ...m, isRead: true } : m
    ))
    setSelectedMessage(msg)
  }

  // 全部标记已读
  const handleReadAll = () => {
    setMessages(messages.map(m => ({ ...m, isRead: true })))
    message.success('全部已读')
  }

  // 删除消息
  const handleDelete = (msg) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这条消息吗？',
      onOk: () => {
        setMessages(messages.filter(m => m.id !== msg.id))
        if (selectedMessage?.id === msg.id) {
          setSelectedMessage(null)
        }
        message.success('消息已删除')
      }
    })
  }

  // 发送回复
  const handleReply = () => {
    if (!replyText.trim()) {
      message.warning('请输入回复内容')
      return
    }
    message.success('回复发送成功！')
    setReplyText('')
  }

  return (
    <div style={{ padding: 24, height: '100%', display: 'flex', gap: 24 }}>
      {/* 消息列表 */}
      <div style={{ width: 400, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0 }}>📬 消息中心</h2>
          <Badge count={unreadCount} offset={[10, 0]}>
            <Button size="small" onClick={handleReadAll}>全部已读</Button>
          </Badge>
        </div>

        <Input
          placeholder="搜索消息..."
          prefix={<SearchOutlined />}
          style={{ marginBottom: 16 }}
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />

        <Card bodyStyle={{ padding: 0 }} style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ height: 'calc(100vh - 280px)', overflow: 'auto' }}>
            {filteredMessages.length === 0 ? (
              <Empty description="暂无消息" style={{ padding: 40 }} />
            ) : (
              <List
                itemLayout="horizontal"
                dataSource={filteredMessages}
                renderItem={(msg) => (
                  <List.Item
                    style={{ 
                      cursor: 'pointer', 
                      background: selectedMessage?.id === msg.id ? '#e6f7ff' : msg.isRead ? '#fff' : '#f6ffed',
                      padding: '12px 16px',
                    }}
                    onClick={() => handleRead(msg)}
                  >
                    <List.Item.Meta
                      avatar={
                        <Badge dot={!msg.isRead} offset={[5, 5]}>
                          <Avatar style={{ backgroundColor: msg.from.dept === '系统' ? '#ff4d4f' : '#1890ff' }}>
                            {msg.from.name[0]}
                          </Avatar>
                        </Badge>
                      }
                      title={
                        <Space>
                          <span style={{ fontWeight: 500 }}>{msg.from.name}</span>
                          <Tag color={typeColors[msg.type]} style={{ fontSize: 10 }}>{typeLabels[msg.type]}</Tag>
                        </Space>
                      }
                      description={
                        <div>
                          <div style={{ 
                            overflow: 'hidden', 
                            textOverflow: 'ellipsis', 
                            whiteSpace: 'nowrap',
                            maxWidth: 220,
                            color: '#666'
                          }}>
                            {msg.content}
                          </div>
                          <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>{msg.time}</div>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </div>
        </Card>
      </div>

      {/* 消息详情 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {selectedMessage ? (
          <>
            <Card 
              title={
                <Space>
                  <Avatar style={{ backgroundColor: '#1890ff' }}>{selectedMessage.from.name[0]}</Avatar>
                  <div>
                    <div style={{ fontWeight: 500 }}>{selectedMessage.from.name}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{selectedMessage.from.dept}</div>
                  </div>
                  <Tag color={typeColors[selectedMessage.type]}>{typeLabels[selectedMessage.type]}</Tag>
                </Space>
              }
              extra={
                <Space>
                  <Button icon={<CheckOutlined />} onClick={() => {
                    setMessages(messages.map(m => 
                      m.id === selectedMessage.id ? { ...m, isRead: true } : m
                    ))
                    message.success('已标记为已读')
                  }}>
                    标记已读
                  </Button>
                  <Button icon={<DeleteOutlined />} danger onClick={() => handleDelete(selectedMessage)}>
                    删除
                  </Button>
                </Space>
              }
            >
              <div style={{ minHeight: 200, padding: '20px 0' }}>
                <div style={{ fontSize: 16, lineHeight: 1.8 }}>
                  {selectedMessage.content}
                </div>
                <div style={{ marginTop: 20, color: '#999', fontSize: 12 }}>
                  {selectedMessage.time}
                </div>
              </div>
            </Card>

            {/* 回复框 */}
            <Card style={{ marginTop: 16 }} title="回复">
              <Input.TextArea 
                rows={4} 
                placeholder="输入回复内容..."
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
              />
              <div style={{ marginTop: 12, textAlign: 'right' }}>
                <Button type="primary" icon={<SendOutlined />} onClick={handleReply}>
                  发送回复
                </Button>
              </div>
            </Card>
          </>
        ) : (
          <Card style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Empty description="选择一条消息查看详情" />
          </Card>
        )}
      </div>
    </div>
  )
}