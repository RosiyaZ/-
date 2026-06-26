/**
 * 判断任务是否需要高亮(需求 3.2)
 * 任务被修改 + 当前用户是负责人 + 未确认 → 高亮
 */
export function shouldHighlight(task, currentUser) {
  if (!task.lastModifiedAt) return false
  if (task.lastModifiedBy === currentUser?.id) return false
  if (task.acknowledgedBy?.includes(currentUser?.id)) return false
  return true
}

export function setCellHighlight(row, col, type = 'changed') {
  if (!window.luckysheet) return
  const colors = {
    changed: '#fff3a3',
    orphan: '#ffccc7',
  }
  try {
    window.luckysheet.setCellValue(row, col, undefined, {
      bg: colors[type] || colors.changed,
    })
  } catch (e) {
    console.error('设置高亮失败', e)
  }
}

export function clearCellHighlight(row, col) {
  if (!window.luckysheet) return
  try {
    window.luckysheet.setCellValue(row, col, undefined, { bg: null })
  } catch (e) {}
}