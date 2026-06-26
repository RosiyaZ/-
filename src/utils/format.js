import dayjs from 'dayjs'

export function formatDate(date, format = 'YYYY-MM-DD HH:mm') {
  if (!date) return '-'
  return dayjs(date).format(format)
}

export function formatDay(date) {
  return formatDate(date, 'YYYY-MM-DD')
}

/** 距离截止日期还有几天:正数=还有 N 天,0=今天,负数=已过期 */
export function daysToDeadline(deadline) {
  if (!deadline) return null
  const target = dayjs(deadline).startOf('day')
  const today = dayjs().startOf('day')
  return target.diff(today, 'day')
}

export function deadlineText(deadline) {
  const days = daysToDeadline(deadline)
  if (days === null) return '-'
  if (days > 0) return `还剩 ${days} 天`
  if (days === 0) return '今天截止'
  return `已逾期 ${-days} 天`
}

export function deadlineColor(deadline) {
  const days = daysToDeadline(deadline)
  if (days === null) return 'default'
  if (days > 3) return 'green'
  if (days > 1) return 'blue'
  if (days === 1) return 'orange'
  return 'red'
}

export const TASK_STATUS = {
  todo:       { text: '未开始', color: 'default' },
  doing:      { text: '进行中', color: 'processing' },
  done:       { text: '已完成', color: 'success' },
  blocked:    { text: '阻塞中', color: 'warning' },
  cancelled:  { text: '已取消', color: 'default' },
}

export const PROGRESS_STATUS = {
  done:    { text: '已完成', color: 'success' },
  doing:   { text: '进行中', color: 'processing' },
  undone:  { text: '未完成', color: 'default' },
}