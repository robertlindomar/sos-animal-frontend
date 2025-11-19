<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-50">
    <!-- Header -->
    <header class="bg-white shadow-lg border-b-4 border-green-500">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <span class="text-3xl">🏥</span>
          <div>
            <h1 class="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              SOS Animal - Gerenciamento
            </h1>
            <p class="text-sm text-gray-500">Painel Administrativo</p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="text-right">
            <p class="text-sm text-gray-500">Bem-vindo,</p>
            <p class="font-semibold text-green-700">{{ adminNome }}</p>
          </div>
          <button
            @click="handleLogout"
            class="bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition shadow-md font-medium"
          >
            🚪 Sair
          </button>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Filtros -->
      <div class="mb-6 bg-white rounded-xl shadow-md p-4 border-2 border-green-100">
        <p class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <span>🔍</span> Filtrar por Status
        </p>
        <div class="flex gap-2 flex-wrap">
          <button
            @click="filtroStatus = null"
            :class="filtroStatus === null ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md' : 'bg-white text-gray-700 border-2 border-green-200'"
            class="px-5 py-2 rounded-lg hover:bg-green-50 transition font-medium"
          >
            📋 Todos
          </button>
          <button
            @click="filtroStatus = 'ABERTO'"
            :class="filtroStatus === 'ABERTO' ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-md' : 'bg-white text-gray-700 border-2 border-yellow-200'"
            class="px-5 py-2 rounded-lg hover:bg-yellow-50 transition font-medium"
          >
            ⚠️ Abertos
          </button>
          <button
            @click="filtroStatus = 'ATENDIDO'"
            :class="filtroStatus === 'ATENDIDO' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md' : 'bg-white text-gray-700 border-2 border-green-200'"
            class="px-5 py-2 rounded-lg hover:bg-green-50 transition font-medium"
          >
            ✅ Atendidos
          </button>
          <button
            @click="filtroStatus = 'CANCELADO'"
            :class="filtroStatus === 'CANCELADO' ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md' : 'bg-white text-gray-700 border-2 border-red-200'"
            class="px-5 py-2 rounded-lg hover:bg-red-50 transition font-medium"
          >
            ❌ Cancelados
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <div class="text-5xl mb-4">⏳</div>
        <p class="text-gray-600 font-medium">Carregando chamados...</p>
      </div>

      <!-- Lista de Chamados -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="chamado in chamadosFiltrados"
          :key="chamado.id"
          class="bg-white rounded-lg shadow-md hover:shadow-lg transition border-2 border-green-100 hover:border-green-300 overflow-hidden flex flex-col"
        >
          <!-- Imagem do topo -->
          <div v-if="chamado.imagem" class="w-full h-40 overflow-hidden bg-gray-100">
            <img
              :src="`http://localhost:8080${chamado.imagem}`"
              alt="Imagem do chamado"
              class="w-full h-full object-cover"
            />
          </div>
          <div v-else class="w-full h-40 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
            <span class="text-5xl">{{ chamado.tipo === 'CACHORRO' ? '🐕' : chamado.tipo === 'GATO' ? '🐱' : '🐾' }}</span>
          </div>

          <!-- Conteúdo do card -->
          <div class="p-4 flex-1 flex flex-col">
            <!-- Badges -->
            <div class="flex items-center gap-2 mb-3 flex-wrap">
              <span
                :class="{
                  'bg-yellow-100 text-yellow-800 border-yellow-300': chamado.status === 'ABERTO',
                  'bg-green-100 text-green-800 border-green-300': chamado.status === 'ATENDIDO',
                  'bg-red-100 text-red-800 border-red-300': chamado.status === 'CANCELADO'
                }"
                class="px-2 py-1 rounded-md text-xs font-bold border"
              >
                {{ chamado.status === 'ABERTO' ? '⚠️' : chamado.status === 'ATENDIDO' ? '✅' : '❌' }} {{ chamado.status }}
              </span>
              <span
                :class="{
                  'bg-blue-100 text-blue-800 border-blue-300': chamado.tipo === 'CACHORRO',
                  'bg-purple-100 text-purple-800 border-purple-300': chamado.tipo === 'GATO',
                  'bg-gray-100 text-gray-800 border-gray-300': chamado.tipo === 'OUTROS'
                }"
                class="px-2 py-1 rounded-md text-xs font-bold border"
              >
                {{ chamado.tipo === 'CACHORRO' ? '🐕' : chamado.tipo === 'GATO' ? '🐱' : '🐾' }} {{ chamado.tipo }}
              </span>
            </div>

            <!-- Descrição (truncada) -->
            <p class="text-gray-800 font-medium mb-3 text-sm flex-1 overflow-hidden" style="display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical;">
              {{ chamado.descricao }}
            </p>

            <!-- Informações compactas -->
            <div class="space-y-1.5 mb-3 text-xs text-gray-600">
              <p class="flex items-center gap-1.5 truncate">
                <span>📍</span>
                <span class="truncate">{{ chamado.endereco }}</span>
              </p>
              <p class="flex items-center gap-1.5">
                <span>📞</span>
                <span>{{ chamado.telefone }}</span>
              </p>
              <p class="flex items-center gap-1.5 text-gray-500">
                <span>🕒</span>
                <span>{{ formatarDataCurta(chamado.dataCriacao) }}</span>
              </p>
            </div>

            <!-- Botões -->
            <div class="flex gap-2 mt-auto pt-3 border-t border-green-100">
              <button
                @click="abrirModalEditar(chamado)"
                class="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-3 py-2 rounded-md text-xs hover:from-green-700 hover:to-green-800 transition font-medium"
              >
                👁️ Ver
              </button>
              <button
                @click="deletarChamado(chamado.id)"
                class="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-2 rounded-md text-xs hover:from-red-600 hover:to-red-700 transition font-medium"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>

        <div v-if="chamadosFiltrados.length === 0" class="col-span-full text-center py-12 bg-white rounded-xl shadow-md border-2 border-green-100">
          <div class="text-6xl mb-4">🐾</div>
          <p class="text-gray-600 font-medium text-lg">Nenhum chamado encontrado</p>
          <p class="text-gray-500 text-sm mt-2">Os chamados aparecerão aqui quando forem criados</p>
        </div>
      </div>
    </div>

    <!-- Modal Criar/Editar -->
    <ChamadoModal
      v-if="mostrarModal"
      :chamado="chamadoSelecionado"
      @fechar="fecharModal"
      @salvar="salvarChamado"
    />
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/auth'
import { chamadosService } from '../services/chamados'
import ChamadoModal from '../components/ChamadoModal.vue'

export default {
  name: 'DashboardPage',
  components: {
    ChamadoModal
  },
  setup() {
    const router = useRouter()
    const chamados = ref([])
    const loading = ref(false)
    const filtroStatus = ref(null)
    const mostrarModal = ref(false)
    const chamadoSelecionado = ref(null)
    const adminNome = ref('')

    onMounted(() => {
      const admin = authService.getAdmin()
      if (admin) {
        adminNome.value = admin.nome
      }
      carregarChamados()
    })

    const chamadosFiltrados = computed(() => {
      if (filtroStatus.value === null) {
        return chamados.value
      }
      return chamados.value.filter(c => c.status === filtroStatus.value)
    })

    const carregarChamados = async () => {
      loading.value = true
      try {
        chamados.value = await chamadosService.listarTodos()
      } catch (error) {
        console.error('Erro ao carregar chamados:', error)
      } finally {
        loading.value = false
      }
    }

    const abrirModalEditar = (chamado) => {
      chamadoSelecionado.value = { ...chamado }
      mostrarModal.value = true
    }

    const fecharModal = () => {
      mostrarModal.value = false
      chamadoSelecionado.value = null
    }

    const salvarChamado = async () => {
      await carregarChamados()
      fecharModal()
    }

    const deletarChamado = async (id) => {
      if (!confirm('Tem certeza que deseja deletar este chamado?')) {
        return
      }

      try {
        await chamadosService.deletar(id)
        await carregarChamados()
      } catch (error) {
        alert('Erro ao deletar chamado')
      }
    }

    const handleLogout = () => {
      authService.logout()
      router.push('/')
    }

    const formatarData = (data) => {
      if (!data) return ''
      const date = new Date(data)
      return date.toLocaleString('pt-BR')
    }

    const formatarDataCurta = (data) => {
      if (!data) return ''
      const date = new Date(data)
      const hoje = new Date()
      const diffTime = Math.abs(hoje - date)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      
      if (diffDays === 1) return 'Hoje'
      if (diffDays === 2) return 'Ontem'
      if (diffDays <= 7) return `${diffDays - 1} dias atrás`
      
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
    }

    return {
      chamados,
      chamadosFiltrados,
      loading,
      filtroStatus,
      mostrarModal,
      chamadoSelecionado,
      adminNome,
      abrirModalEditar,
      fecharModal,
      salvarChamado,
      deletarChamado,
      handleLogout,
      formatarData,
      formatarDataCurta
    }
  }
}
</script>

