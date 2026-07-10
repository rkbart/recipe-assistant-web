import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchRecipe, deleteRecipe } from '../api/recipes'
import { fetchIngredients } from '../api/ingredients'
import type { Recipe, Ingredient } from '../types'

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([])

  useEffect(() => {
    if (!id) return
    setLoading(true)
    Promise.all([
      fetchRecipe(Number(id)),
      fetchIngredients(),
    ])
      .then(([recipe, ingredients]) => {
        setRecipe(recipe)
        setAllIngredients(ingredients)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!recipe || !confirm('Delete this recipe?')) return
    setDeleting(true)
    try {
      await deleteRecipe(recipe.id)
      navigate('/recipes')
    } catch (err) {
      console.error(err)
      setDeleting(false)
    }
  }

  const totalTime = (recipe?.prep_time || 0) + (recipe?.cook_time || 0)

  if (loading) return <p className="text-gray-500 text-center py-12">Loading...</p>
  if (!recipe) return <p className="text-gray-500 text-center py-12">Recipe not found</p>

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link to="/recipes" className="text-sm text-gray-500 hover:text-gray-700 mb-1 block">
            ← Back to Recipes
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{recipe.title}</h1>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/recipes/${recipe.id}/edit`}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-3 py-1.5 text-sm rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
        {recipe.servings && (
          <span className="inline-flex items-center gap-1">🍽️ {recipe.servings} servings</span>
        )}
        {recipe.prep_time && (
          <span className="inline-flex items-center gap-1">🔪 {recipe.prep_time} min prep</span>
        )}
        {recipe.cook_time && (
          <span className="inline-flex items-center gap-1">🔥 {recipe.cook_time} min cook</span>
        )}
        {totalTime > 0 && (
          <span className="inline-flex items-center gap-1">⏱️ {totalTime} min total</span>
        )}
      </div>

      {recipe.ingredients && recipe.ingredients.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Ingredients</h2>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="font-medium">{ing.quantity}</span>
                <span>{ing.unit}</span>
                <span>{ing.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Instructions</h2>
        <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
          {recipe.instructions || 'No instructions provided.'}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">All Ingredients in Pantry</h2>
        <div className="flex flex-wrap gap-2">
          {allIngredients.map((ing) => (
            <span
              key={ing.id}
              className="inline-block bg-gray-50 text-gray-600 text-sm px-3 py-1 rounded-lg border border-gray-100"
            >
              {ing.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}