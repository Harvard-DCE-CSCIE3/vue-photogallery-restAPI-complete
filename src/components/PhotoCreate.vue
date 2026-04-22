<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createPhoto } from '../services/photoData.ts'

const router = useRouter()

const title = ref('')
const description = ref('')
const image = ref<File | null>(null)
const isSubmitting = ref(false)
const errorMessage = ref('')

function onImageSelected(event: Event) {
  const input = event.target as HTMLInputElement
  image.value = input.files?.[0] ?? null
}

async function submitCreatePhoto() {
  if (!image.value) {
    errorMessage.value = 'Please select an image file.'
    return
  }

  isSubmitting.value = true
  errorMessage.value = ''

  try {
    const createdPhoto = await createPhoto({
      title: title.value,
      description: description.value,
      image: image.value,
    })

    router.push(`/photos/${createdPhoto._id}`)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Failed to create photo.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="container py-3">
    <h1 class="h3 mb-3">Add Photo</h1>

    <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>

    <form @submit.prevent="submitCreatePhoto" class="card p-3" enctype="multipart/form-data">
      <div class="mb-3">
        <label for="title" class="form-label">Title</label>
        <input id="title" v-model="title" type="text" class="form-control" required />
      </div>

      <div class="mb-3">
        <label for="description" class="form-label">Description</label>
        <input id="description" v-model="description" type="text" class="form-control" />
      </div>

      <div class="mb-3">
        <label for="image" class="form-label">Image</label>
        <input
          id="image"
          type="file"
          class="form-control"
          accept="image/*"
          required
          @change="onImageSelected"
        />
      </div>

      <div class="d-flex gap-2">
        <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
          {{ isSubmitting ? 'Adding...' : 'Add Photo' }}
        </button>
        <RouterLink to="/" class="btn btn-outline-secondary">Cancel</RouterLink>
      </div>
    </form>
  </section>
</template>
