<template>
  <div class="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4" @click.self="$emit('close')">
    <div class="relative max-w-4xl w-full">
      <!-- Close Button -->
      <button
        @click="$emit('close')"
        class="absolute -top-10 right-0 text-white text-2xl hover:opacity-80"
        aria-label="Cerrar"
      >
        ✕
      </button>

      <!-- Loading -->
      <div v-if="isLoading" class="bg-white rounded-lg p-8 text-center">
        <div class="animate-spin text-4xl mb-4">⏳</div>
        <p class="text-gray-600">Cargando foto...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="bg-white rounded-lg p-8 text-center">
        <div class="text-4xl mb-4">❌</div>
        <p class="text-red-600">{{ error }}</p>
        <button @click="$emit('close')" class="btn-primary mt-4">
          Cerrar
        </button>
      </div>

      <!-- Image -->
      <div v-else-if="photoUrl" class="bg-white rounded-lg overflow-hidden">
        <img :src="photoUrl" :alt="'Foto de pago'" class="w-full h-auto" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getAttachmentBody } from '@services/api'

interface Props {
  attachmentId: string
}

const props = defineProps<Props>()

const isLoading = ref(true)
const error = ref('')
const photoUrl = ref<string | null>(null)

defineEmits<{
  close: []
}>()

onMounted(async () => {
  try {
    const blob = await getAttachmentBody(props.attachmentId)
    photoUrl.value = URL.createObjectURL(blob)
  } catch (err) {
    error.value = 'No se pudo cargar la foto'
    console.error('Error loading photo:', err)
  } finally {
    isLoading.value = false
  }
})
</script>
