export interface Ingredient {
  id: number
  name: string
}

export interface RecipeIngredient {
  name: string
  quantity: string
  unit: string
}

export interface Recipe {
  id: number
  title: string
  instructions: string
  servings: number
  prep_time: number | null
  cook_time: number | null
  ingredients: RecipeIngredient[]
}

export interface RecipeListResponse {
  data: Recipe[]
  pagination: {
    page: number
    per_page: number
    total_pages: number
    total_count: number
  }
}

export interface RecipeFormData {
  title: string
  instructions: string
  servings: number
  prep_time: number | null
  cook_time: number | null
  ingredient_ids: number[]
}

export interface IngredientFormData {
  name: string
}

export interface RecipeSuggestion {
  id: number
  prompt: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  model_used: string | null
  requested_at: string | null
  completed_at: string | null
  created_at: string
  response: {
    title?: string
    instructions?: string
    ingredients?: { name: string; quantity: number; unit: string }[]
    prep_time?: number
    cook_time?: number
    servings?: number
    error?: string
  } | null
}

export interface ApiError {
  errors: Array<{
    status: string
    title: string
    detail: string
    source?: { attribute: string }
  }>
}