import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchIngredients, deleteIngredient } from '../api/ingredients'
import type { Ingredient } from '../types'

export default function IngredientList() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchIngredients()
      .then(setIngredients)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (ingredient: Ingredient) => {
    if (!confirm(`Delete "${ingredient.name}"?`)) return
    try {
      await deleteIngredient(ingredient.id)
      setIngredients((prev) => prev.filter((i) => i.id !== ingredient.id))
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p className="text-gray-500 text-center py-12">Loading...</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Ingredients</h1>
        <Link
          to="/ingredients/new"
          className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
        >
          + New Ingredient
        </Link>
      </div>

      {ingredients.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No ingredients yet</p>
          <Link
            to="/ingredients/new"
            className="text-emerald-500 hover:text-emerald-600 font-medium"
          >
            Add your first ingredient
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left text-sm font-medium text-gray-500 px-5 py-3">Name</th>
                <th className="text-right text-sm font-medium text-gray-500 px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ingredients.map((ingredient) => (
                <tr key={ingredient.id} className="border-b border-gray-50 last:border-0">
                  <td className="px-5 py-3 text-sm text-gray-900">{ingredient.name}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/ingredients/${ingredient.id}/edit`}
                        className="text-sm text-gray-500 hover:text-gray-700"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(ingredient)}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}