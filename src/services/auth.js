import api from './api'

export const authService = {
  async login(nome, senha) {
    const response = await api.post('/admin/login', { nome, senha })
    if (response.data.success) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('admin', JSON.stringify({
        id: response.data.adminId,
        nome: response.data.nome
      }))
    }
    return response.data
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('admin')
  },

  isAuthenticated() {
    return !!localStorage.getItem('token')
  },

  getAdmin() {
    const admin = localStorage.getItem('admin')
    return admin ? JSON.parse(admin) : null
  }
}

