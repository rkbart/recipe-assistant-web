import api from './api'
import type { Ingredient, IngredientFormData } from '../types'

export async function fetchIngredients(): Promise<Ingredient[]> {
  const { data } = await api.get('/ingredients')
  return data
}

export async function fetchIngredient(id: number): Promise<Ingredient> {
  const { data } = await api.get(`/ingredients/${id}`)
  return data
}

export async function createIngredient(ingredient: IngredientFormData): Promise<Ingredient> {
  const { data } = await api.post('/ingredients', { ingredient })
  return data
}

export async function updateIngredient(id: number, ingredient: IngredientFormData): Promise<Ingredient> {
  const { data } = await api.patch(`/ingredients/${id}`, { ingredient })
  return data
}

export async function deleteIngredient(id: number): Promise<void> {
  await api.delete(`/ingredients/${id}`)
}