import api from './api'

export const chamadosService = {
  async listarTodos() {
    const response = await api.get('/chamados')
    return response.data
  },

  async buscarPorId(id) {
    const response = await api.get(`/chamados/${id}`)
    return response.data
  },

  async buscarPorStatus(status) {
    const response = await api.get(`/chamados/status/${status}`)
    return response.data
  },

  async criar(formData) {
    const response = await api.post('/chamados', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  },

  async atualizar(id, dados) {
    const response = await api.put(`/chamados/${id}`, dados)
    return response.data
  },

  async deletar(id) {
    const response = await api.delete(`/chamados/${id}`)
    return response.data
  }
}

