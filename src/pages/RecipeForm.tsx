import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchRecipe, createRecipe, updateRecipe } from '../api/recipes'
import { fetchIngredients } from '../api/ingredients'
import type { Ingredient, RecipeFormData } from '../types'

export default function RecipeForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [error, setError] = useState('')

  const [form, setForm] = useState<RecipeFormData>({
    title: '',
    instructions: '',
    servings: 1,
    prep_time: null,
    cook_time: null,
    ingredient_ids: [],
  })

  useEffect(() => {
    fetchIngredients().then(setIngredients).catch(console.error)

    if (id) {
      fetchRecipe(Number(id))
        .then((recipe) => {
          setForm({
            title: recipe.title,
            instructions: recipe.instructions,
            servings: recipe.servings,
            prep_time: recipe.prep_time,
            cook_time: recipe.cook_time,
            ingredient_ids: [],
          })
        })
        .catch(console.error)
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (isEdit) {
        await updateRecipe(Number(id), form)
      } else {
        await createRecipe(form)
      }
      navigate('/recipes')
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { data?: { errors?: Array<{ detail: string }> } } }
        const detail = axiosErr.response?.data?.errors?.[0]?.detail
        setError(detail || 'Failed to save recipe')
      } else {
        setError('Failed to save recipe')
      }
    } finally {
      setSaving(false)
    }
  }

  const toggleIngredient = (ingredientId: number) => {
    setForm((prev) => ({
      ...prev,
      ingredient_ids: prev.ingredient_ids.includes(ingredientId)
        ? prev.ingredient_ids.filter((id) => id !== ingredientId)
        : [...prev.ingredient_ids, ingredientId],
    }))
  }

  if (loading) return <p className="text-gray-500 text-center py-12">Loading...</p>

  return (
    <div className="max-w-xl mx-auto">
      <Link to="/recipes" className="text-sm text-gray-500 hover:text-gray-700 mb-6 block">
        ← Back to Recipes
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {isEdit ? 'Edit Recipe' : 'New Recipe'}
      </h1>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Instructions</label>
          <textarea
            value={form.instructions}
            onChange={(e) => setForm({ ...form, instructions: e.target.value })}
            rows={6}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Servings</label>
            <input
              type="number"
              value={form.servings}
              onChange={(e) => setForm({ ...form, servings: Math.max(1, Number(e.target.value)) })}
              min={1}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prep Time (min)</label>
            <input
              type="number"
              value={form.prep_time ?? ''}
              onChange={(e) => setForm({ ...form, prep_time: e.target.value ? Number(e.target.value) : null })}
              min={0}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cook Time (min)</label>
            <input
              type="number"
              value={form.cook_time ?? ''}
              onChange={(e) => setForm({ ...form, cook_time: e.target.value ? Number(e.target.value) : null })}
              min={0}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ingredients</label>
          <div className="flex flex-wrap gap-2">
            {ingredients.map((ing) => (
              <button
                key={ing.id}
                type="button"
                onClick={() => toggleIngredient(ing.id)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                  form.ingredient_ids.includes(ing.id)
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {ing.name}
              </button>
            ))}
            {ingredients.length === 0 && (
              <p className="text-sm text-gray-400">
                No ingredients yet.{' '}
                <Link to="/ingredients/new" className="text-emerald-500 hover:text-emerald-600">
                  Create some first
                </Link>
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : isEdit ? 'Update Recipe' : 'Create Recipe'}
          </button>
          <Link
            to="/recipes"
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}