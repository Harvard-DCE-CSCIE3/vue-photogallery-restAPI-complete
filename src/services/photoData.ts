export interface Photo {
  _id: string
  originalname: string
  mimetype: string
  imageUrl: string
  description?: string
  title?: string
  size: string
  createdAt: string
  updatedAt?: string
  [key: string]: any
}

const apiBaseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

export interface CreatePhotoInput {
	title: string
	description?: string
	image: File
}

export async function listPhotos(): Promise<Photo[]> {
  const response = await fetch(`${apiBaseURL}/photos`)

  if (!response.ok) {
    throw new Error(`Failed to fetch photos: ${response.status}`)
  }

  return response.json()
}

export async function getPhoto(id: string): Promise<Photo | undefined> {
  const response = await fetch(`${apiBaseURL}/photos/${id}`)

  if (response.status === 404) {
    return undefined
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch photo ${id}: ${response.status}`)
  }

  return response.json()
}

export async function createPhoto(input: CreatePhotoInput): Promise<Photo> {
	const formData = new FormData()
	formData.append('title', input.title)
	formData.append('description', input.description ?? '')
	formData.append('image', input.image)

	const response = await fetch(`${apiBaseURL}/photos`, {
		method: 'POST',
		body: formData,
	})

	if (!response.ok) {
		throw new Error(`Failed to create photo: ${response.status}`)
	}

	return response.json()
}

export async function updatePhoto(photo: Photo): Promise<Photo | undefined> {
	const response = await fetch(`${apiBaseURL}/photos/${photo._id}`, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			title: photo.title,
			description: photo.description,
		}),
	})

	if (response.status === 404) {
		return undefined
	}

	if (!response.ok) {
		throw new Error(`Failed to update photo ${photo._id}: ${response.status}`)
	}

	return response.json()
}

export async function deletePhoto(id: string): Promise<boolean> {
	const response = await fetch(`${apiBaseURL}/photos/${id}`, {
		method: 'DELETE',
	})

	if (response.status === 404) {
		return false
	}

	if (!response.ok) {
		throw new Error(`Failed to delete photo ${id}: ${response.status}`)
	}

	return true
}