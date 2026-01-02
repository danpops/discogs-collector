const API_BASE = 'http://localhost:8080'

const buildApiUrl = path => {
  if (!path) return API_BASE
  if (path.startsWith('http')) return path
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path
  return `${API_BASE}/${normalizedPath}`
}

export { API_BASE, buildApiUrl }
export default API_BASE
