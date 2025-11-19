<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-50">
    <!-- Header -->
    <header class="bg-white shadow-md border-b-4 border-green-500">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <span class="text-3xl">🐾</span>
          <h1 class="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            SOS Animal
          </h1>
        </div>
        <button
          @click="$router.push('/admin/login')"
          class="bg-gradient-to-r from-green-600 to-green-700 text-white px-5 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition shadow-md font-medium"
        >
          🔐 Login Admin
        </button>
      </div>
    </header>

    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-100">
        <div class="text-center mb-8">
          <div class="text-6xl mb-4">🏥</div>
          <h2 class="text-4xl font-bold mb-3 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Chamado de Socorro
          </h2>
          <p class="text-gray-600 text-lg">
            Preencha os dados abaixo para solicitar socorro veterinário
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📍</span> Endereço *
            </label>
            <input
              v-model="form.endereco"
              type="text"
              required
              placeholder="Digite o endereço completo onde o animal está"
              class="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📞</span> Telefone para Contato *
            </label>
            <input
              v-model="form.telefone"
              type="tel"
              required
              placeholder="(00) 00000-0000"
              class="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>🐕</span> Tipo de Animal *
            </label>
            <select
              v-model="form.tipo"
              required
              class="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition bg-white"
            >
              <option value="">Selecione o tipo de animal...</option>
              <option value="CACHORRO">🐕 Cachorro</option>
              <option value="GATO">🐱 Gato</option>
              <option value="OUTROS">🐾 Outros</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <span>📝</span> Descrição da Situação *
            </label>
            <textarea
              v-model="form.descricao"
              required
              rows="5"
              placeholder="Descreva a situação do animal, sintomas, comportamento, ou qualquer informação relevante..."
              class="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition resize-none"
            ></textarea>
          </div>

          <div>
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
            <p class="text-xs text-gray-500 mt-2">Formatos aceitos: JPG, PNG, GIF</p>
          </div>

          <div v-if="mensagem" :class="mensagemTipo === 'sucesso' ? 'bg-green-100 border-green-400 text-green-800' : 'bg-red-100 border-red-400 text-red-800'" class="border-2 rounded-lg p-4 text-center text-sm font-medium">
            <span v-if="mensagemTipo === 'sucesso'">✅</span>
            <span v-else>⚠️</span>
            {{ mensagem }}
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-lg hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <span v-if="loading">⏳ Enviando...</span>
            <span v-else>🚑 Enviar Chamado de Socorro</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { chamadosService } from '../services/chamados'

export default {
  name: 'HomePage',
  setup() {
    const loading = ref(false)
    const mensagem = ref('')
    const mensagemTipo = ref('')
    const arquivoImagem = ref(null)

    const form = reactive({
      endereco: '',
      telefone: '',
      tipo: '',
      descricao: ''
    })

    const handleFileChange = (event) => {
      arquivoImagem.value = event.target.files[0]
    }

    const handleSubmit = async () => {
      loading.value = true
      mensagem.value = ''
      mensagemTipo.value = ''

      try {
        const formData = new FormData()
        formData.append('endereco', form.endereco)
        formData.append('telefone', form.telefone)
        formData.append('tipo', form.tipo)
        formData.append('descricao', form.descricao)
        if (arquivoImagem.value) {
          formData.append('imagem', arquivoImagem.value)
        }

        const response = await chamadosService.criar(formData)
        
        if (response.success) {
          mensagem.value = 'Chamado enviado com sucesso! Nossa equipe entrará em contato em breve.'
          mensagemTipo.value = 'sucesso'
          
          // Limpar formulário
          form.endereco = ''
          form.telefone = ''
          form.tipo = ''
          form.descricao = ''
          arquivoImagem.value = null
          
          // Limpar input de arquivo
          const fileInput = document.querySelector('input[type="file"]')
          if (fileInput) fileInput.value = ''
        } else {
          mensagem.value = response.message || 'Erro ao enviar chamado'
          mensagemTipo.value = 'erro'
        }
      } catch (error) {
        mensagem.value = error.response?.data?.message || 'Erro ao conectar com o servidor. Tente novamente.'
        mensagemTipo.value = 'erro'
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      mensagem,
      mensagemTipo,
      handleFileChange,
      handleSubmit
    }
  }
}
</script>

