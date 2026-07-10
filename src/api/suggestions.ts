import api from './api'
import type { RecipeSuggestion } from '../types'

export async function fetchSuggestions(): Promise<RecipeSuggestion[]> {
  const { data } = await api.get('/ai/recipe_suggestions')
  return data
}

export async function fetchSuggestion(id: number): Promise<RecipeSuggestion> {
  const { data } = await api.get(`/ai/recipe_suggestions/${id}`)
  return data
}

export async function createSuggestion(prompt: string): Promise<RecipeSuggestion> {
  const { data } = await api.post('/ai/recipe_suggestions', {
    recipe_suggestion: { prompt },
  })
  return data
}