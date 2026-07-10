import api from './api'
import type { Recipe, RecipeListResponse, RecipeFormData } from '../types'

export async function fetchRecipes(params?: {
  search?: string
  servings?: number
  sort?: string
  page?: number
  per_page?: number
}): Promise<RecipeListResponse> {
  const { data } = await api.get('/recipes', { params })
  return data
}

export async function fetchRecipe(id: number): Promise<Recipe> {
  const { data } = await api.get(`/recipes/${id}`)
  return data
}

export async function createRecipe(recipe: RecipeFormData): Promise<Recipe> {
  const { data } = await api.post('/recipes', { recipe })
  return data
}

export async function updateRecipe(id: number, recipe: Partial<RecipeFormData>): Promise<Recipe> {
  const { data } = await api.patch(`/recipes/${id}`, { recipe })
  return data
}

export async function deleteRecipe(id: number): Promise<void> {
  await api.delete(`/recipes/${id}`)
}