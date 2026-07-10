import { Link } from 'react-router-dom'
import type { Recipe } from '../types'

interface Props {
  recipe: Recipe
}

export default function RecipeCard({ recipe }: Props) {
  const totalTime = (recipe.prep_time || 0) + (recipe.cook_time || 0)

  return (
    <Link
      to={`/recipes/${recipe.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-emerald-200 transition-all"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{recipe.title}</h3>

      <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
        {recipe.servings && (
          <span className="inline-flex items-center gap-1">🍽️ {recipe.servings} servings</span>
        )}
        {totalTime > 0 && (
          <span className="inline-flex items-center gap-1">⏱️ {totalTime} min</span>
        )}
        {recipe.cook_time && (
          <span className="inline-flex items-center gap-1">🔥 {recipe.cook_time} min cook</span>
        )}
      </div>

      {recipe.ingredients && recipe.ingredients.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {recipe.ingredients.slice(0, 4).map((ing, i) => (
            <span
              key={i}
              className="inline-block bg-gray-50 text-gray-600 text-xs px-2 py-1 rounded"
            >
              {ing.name}
            </span>
          ))}
          {recipe.ingredients.length > 4 && (
            <span className="text-xs text-gray-400">+{recipe.ingredients.length - 4} more</span>
          )}
        </div>
      )}
    </Link>
  )
}