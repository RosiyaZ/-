import http from './http'

export function getTasks(params) {
  return http.get('/api/task/list', { params })
}

export function getTask(taskId) {
  return http.get(`/api/task/${taskId}`)
}

export function createTask(data) {
  return http.post('/api/task/create', data)
}

export function updateTask(taskId, data) {
  return http.post('/api/task/update', { taskId, ...data })
}

export function deleteTask(taskId) {
  return http.post('/api/task/delete', { taskId })
}

/** 已知晓(需求 4.4) */
export function acknowledgeTask(taskId) {
  return http.post('/api/task/acknowledge', { taskId })
}

/** 填报进度(需求 4.7) */
export function reportProgress(taskId, data) {
  return http.post('/api/task/progress', { taskId, ...data })
}

/** 批量更新(需求 3.1) */
export function batchUpdateTasks(tasks) {
  return http.post('/api/task/batch-update', { tasks })
}
