import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Recipe Assistant
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mx-auto mb-10">
        Manage your recipes, browse ingredients, and generate new recipe ideas with AI.
      </p>

      <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        <Link
          to="/recipes"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:border-emerald-200 transition-all"
        >
          <div className="text-4xl mb-3">📖</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Recipes</h2>
          <p className="text-sm text-gray-500">Browse, create, and edit your recipe collection</p>
        </Link>

        <Link
          to="/ingredients"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:border-emerald-200 transition-all"
        >
          <div className="text-4xl mb-3">🥕</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Ingredients</h2>
          <p className="text-sm text-gray-500">Manage your ingredient pantry</p>
        </Link>

        <Link
          to="/suggestions"
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md hover:border-emerald-200 transition-all"
        >
          <div className="text-4xl mb-3">🤖</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-1">AI Suggestions</h2>
          <p className="text-sm text-gray-500">Generate recipe ideas with local LLM</p>
        </Link>
      </div>
    </div>
  )
}