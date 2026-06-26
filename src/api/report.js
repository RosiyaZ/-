import http from './http'

export function getReports(params) {
  return http.get('/api/report/list', { params })
}

export function getReportByDate(date) {
  return http.get(`/api/report/${date}`)
}

export function generateReport(date) {
  return http.post('/api/report/generate', { date })
}

export function exportReport(date) {
  return http.get(`/api/report/${date}/export`, { responseType: 'blob' })
}
