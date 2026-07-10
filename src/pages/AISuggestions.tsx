import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createSuggestion } from '../api/suggestions'
import type { RecipeSuggestion } from '../types'

export default function AISuggestions() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [suggestion, setSuggestion] = useState<RecipeSuggestion | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return

    setLoading(true)
    setError('')
    setSuggestion(null)

    try {
      const result = await createSuggestion(prompt)
      setSuggestion(result)
    } catch {
      setError('Failed to get suggestion. Make sure Ollama is running.')
    } finally {
      setLoading(false)
    }
  }

  const examples = [
    'quick chicken dinner',
    'vegetarian pasta',
    'breakfast under 15 minutes',
    'dessert with chocolate',
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">AI Recipe Suggestions</h1>
      <p className="text-sm text-gray-500 mb-6">
        Describe what you're looking for and let the local LLM suggest a recipe.
      </p>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. quick chicken dinner"
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="px-6 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Thinking...' : 'Suggest'}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-gray-400 self-center">Try:</span>
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setPrompt(ex)}
              className="text-xs px-2.5 py-1 bg-gray-50 text-gray-500 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-500">Generating recipe suggestion...</p>
          <p className="text-xs text-gray-400 mt-1">This may take 10–30 seconds</p>
        </div>
      )}

      {suggestion && suggestion.response && !suggestion.response.error && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {suggestion.response.title}
            </h2>

            <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
              {suggestion.response.servings && (
                <span>🍽️ {suggestion.response.servings} servings</span>
              )}
              {suggestion.response.prep_time && (
                <span>🔪 {suggestion.response.prep_time} min prep</span>
              )}
              {suggestion.response.cook_time && (
                <span>🔥 {suggestion.response.cook_time} min cook</span>
              )}
            </div>

            {suggestion.response.ingredients && suggestion.response.ingredients.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Ingredients</h3>
                <ul className="space-y-1">
                  {suggestion.response.ingredients.map((ing, i) => (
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

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Instructions</h3>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {suggestion.response.instructions}
              </p>
            </div>
          </div>
        </div>
      )}

      {suggestion && suggestion.response?.error && (
        <div className="p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-200">
          {suggestion.response.error}
        </div>
      )}

      <div className="mt-8 text-center">
        <Link
          to="/recipes"
          className="text-sm text-emerald-500 hover:text-emerald-600 font-medium"
        >
          Browse your saved recipes →
        </Link>
      </div>
    </div>
  )
}