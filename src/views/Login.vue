<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-50 flex items-center justify-center p-4">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-2 border-green-100">
      <div class="text-center mb-6">
        <div class="text-5xl mb-3">🐾</div>
        <h1 class="text-3xl font-bold mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          SOS Animal
        </h1>
        <h2 class="text-xl text-gray-600 font-medium">Área Administrativa</h2>
      </div>
      
      <form @submit.prevent="handleLogin" class="space-y-5">
        <div>
          <label for="nome" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <span>👤</span> Nome de Usuário
          </label>
          <input
            type="text"
            id="nome"
            v-model="nome"
            required
            class="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            placeholder="Digite seu nome de usuário"
          />
        </div>
        
        <div>
          <label for="senha" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <span>🔒</span> Senha
          </label>
          <input
            type="password"
            id="senha"
            v-model="senha"
            required
            class="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            placeholder="Digite sua senha"
          />
        </div>
        
        <div v-if="erro" class="bg-red-100 border-2 border-red-300 text-red-800 rounded-lg p-3 text-sm text-center font-medium">
          ⚠️ {{ erro }}
        </div>
        
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-lg hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span v-if="loading">⏳ Entrando...</span>
          <span v-else>🚪 Entrar</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/auth'

export default {
  name: 'LoginPage',
  setup() {
    const router = useRouter()
    const nome = ref('')
    const senha = ref('')
    const loading = ref(false)
    const erro = ref('')

    const handleLogin = async () => {
      loading.value = true
      erro.value = ''

      try {
        const response = await authService.login(nome.value, senha.value)
        
        if (response.success) {
          router.push('/admin/dashboard')
        } else {
          erro.value = response.message || 'Erro ao fazer login'
        }
      } catch (error) {
        erro.value = error.response?.data?.message || 'Erro ao conectar com o servidor'
      } finally {
        loading.value = false
      }
    }

    return {
      nome,
      senha,
      loading,
      erro,
      handleLogin
    }
  }
}
</script>

