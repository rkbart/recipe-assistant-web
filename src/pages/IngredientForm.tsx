import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchIngredient, createIngredient, updateIngredient } from '../api/ingredients'

export default function IngredientForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [name, setName] = useState('')

  useEffect(() => {
    if (id) {
      fetchIngredient(Number(id))
        .then((ing) => setName(ing.name))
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
        await updateIngredient(Number(id), { name })
      } else {
        await createIngredient({ name })
      }
      navigate('/ingredients')
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { data?: { errors?: Array<{ detail: string }> } } }
        setError(axiosErr.response?.data?.errors?.[0]?.detail || 'Failed to save')
      } else {
        setError('Failed to save ingredient')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-gray-500 text-center py-12">Loading...</p>

  return (
    <div className="max-w-md mx-auto">
      <Link to="/ingredients" className="text-sm text-gray-500 hover:text-gray-700 mb-6 block">
        ← Back to Ingredients
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {isEdit ? 'Edit Ingredient' : 'New Ingredient'}
      </h1>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g. Chicken, Flour, Olive Oil"
            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : isEdit ? 'Update' : 'Create'}
          </button>
          <Link
            to="/ingredients"
            className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}