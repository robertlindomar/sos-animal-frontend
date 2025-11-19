<template>
  <div class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border-2 border-green-200">
      <div class="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-t-2xl border-b-2 border-green-200">
        <div class="flex justify-between items-center mb-4">
          <div>
            <h2 class="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
              <span>{{ chamado ? '👁️' : '➕' }}</span>
              {{ chamado ? 'Visualizar Chamado' : 'Novo Chamado' }}
            </h2>
            <p v-if="chamado" class="text-sm text-gray-600 mt-1">Visualize os detalhes e atualize o status</p>
          </div>
          <button
            @click="$emit('fechar')"
            class="text-gray-500 hover:text-red-600 text-3xl font-bold transition transform hover:scale-110"
          >
            ×
          </button>
        </div>
      </div>
      <div class="p-6">

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📍</span> Endereço *
            </label>
            <input
              v-model="form.endereco"
              type="text"
              :readonly="!!chamado"
              :required="!chamado"
              :class="chamado ? 'w-full px-4 py-3 border-2 border-green-200 rounded-lg bg-green-50 cursor-not-allowed' : 'w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition'"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📞</span> Telefone *
            </label>
            <input
              v-model="form.telefone"
              type="tel"
              :readonly="!!chamado"
              :required="!chamado"
              :class="chamado ? 'w-full px-4 py-3 border-2 border-green-200 rounded-lg bg-green-50 cursor-not-allowed' : 'w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition'"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>🐕</span> Tipo *
            </label>
            <select
              v-model="form.tipo"
              :disabled="!!chamado"
              :required="!chamado"
              :class="chamado ? 'w-full px-4 py-3 border-2 border-green-200 rounded-lg bg-green-50 cursor-not-allowed' : 'w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition bg-white'"
            >
              <option value="">Selecione...</option>
              <option value="CACHORRO">🐕 Cachorro</option>
              <option value="GATO">🐱 Gato</option>
              <option value="OUTROS">🐾 Outros</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📝</span> Descrição *
            </label>
            <textarea
              v-model="form.descricao"
              :readonly="!!chamado"
              :required="!chamado"
              rows="4"
              :class="chamado ? 'w-full px-4 py-3 border-2 border-green-200 rounded-lg bg-green-50 cursor-not-allowed resize-none' : 'w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition resize-none'"
            ></textarea>
          </div>

          <div class="bg-green-50 border-2 border-green-300 rounded-lg p-4">
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>🔄</span> Status *
            </label>
            <select
              v-model="form.status"
              required
              class="w-full px-4 py-3 border-2 border-green-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition bg-white font-medium"
            >
              <option value="ABERTO">⚠️ Aberto</option>
              <option value="ATENDIDO">✅ Atendido</option>
              <option value="CANCELADO">❌ Cancelado</option>
            </select>
            <p v-if="chamado" class="text-xs text-gray-600 mt-2">Você pode alterar apenas o status do chamado</p>
          </div>

          <div v-if="chamado?.imagem">
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📷</span> Foto do Animal
            </label>
            <img
              :src="`http://localhost:8080${chamado.imagem}`"
              alt="Imagem do chamado"
              class="w-full max-w-md rounded-xl border-2 border-green-200 shadow-md"
            />
          </div>
          <div v-else-if="!chamado">
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📷</span> Foto (opcional)
            </label>
            <div class="border-2 border-dashed border-green-300 rounded-lg p-4 bg-green-50 hover:bg-green-100 transition">
              <input
                type="file"
                accept="image/*"
                @change="handleFileChange"
                class="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-green-600 file:text-white hover:file:bg-green-700 cursor-pointer"
              />
            </div>
          </div>

          <div v-if="erro" class="bg-red-100 border-2 border-red-300 text-red-800 rounded-lg p-4 text-sm font-medium">
            ⚠️ {{ erro }}
          </div>

          <div class="flex justify-end gap-3 pt-4 border-t-2 border-green-100">
            <button
              type="button"
              @click="$emit('fechar')"
              class="px-5 py-2.5 border-2 border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
            >
              ❌ Cancelar
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-5 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span v-if="loading">{{ chamado ? '⏳ Atualizando...' : '⏳ Salvando...' }}</span>
              <span v-else>{{ chamado ? '✅ Atualizar Status' : '💾 Salvar' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { chamadosService } from '../services/chamados'

export default {
  name: 'ChamadoModal',
  props: {
    chamado: {
      type: Object,
      default: null
    }
  },
  emits: ['fechar', 'salvar'],
  setup(props, { emit }) {
    const loading = ref(false)
    const erro = ref('')
    const arquivoImagem = ref(null)

    const form = reactive({
      endereco: '',
      telefone: '',
      tipo: '',
      descricao: '',
      status: 'ABERTO'
    })

    onMounted(() => {
      if (props.chamado) {
        form.endereco = props.chamado.endereco || ''
        form.telefone = props.chamado.telefone || ''
        form.tipo = props.chamado.tipo || ''
        form.descricao = props.chamado.descricao || ''
        form.status = props.chamado.status || 'ABERTO'
      }
    })

    const handleFileChange = (event) => {
      arquivoImagem.value = event.target.files[0]
    }

    const handleSubmit = async () => {
      loading.value = true
      erro.value = ''

      try {
        if (props.chamado) {
          // Editar apenas status
          await chamadosService.atualizar(props.chamado.id, { status: form.status })
        } else {
          // Criar
          const formData = new FormData()
          formData.append('endereco', form.endereco)
          formData.append('telefone', form.telefone)
          formData.append('tipo', form.tipo)
          formData.append('descricao', form.descricao)
          if (arquivoImagem.value) {
            formData.append('imagem', arquivoImagem.value)
          }

          await chamadosService.criar(formData)
        }

        emit('salvar')
      } catch (error) {
        erro.value = error.response?.data?.message || 'Erro ao salvar chamado'
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      erro,
      handleFileChange,
      handleSubmit
    }
  }
}
</script>

