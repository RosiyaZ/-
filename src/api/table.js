import http from './http'

export function uploadTable(formData) {
  return http.post('/api/table/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export function importTable(data) {
  return http.post('/api/table/import', data)
}

export function getTableList() {
  return http.get('/api/table/list')
}

export function getTableData(tableId) {
  return http.get(`/api/table/${tableId}`)
}

export function saveTable(tableId, data) {
  return http.post(`/api/table/${tableId}/save`, data)
}

export function getTableHistory(tableId) {
  return http.get(`/api/table/${tableId}/history`)
}

export function rollbackTable(tableId, versionId) {
  return http.post(`/api/table/${tableId}/rollback`, { versionId })
}
