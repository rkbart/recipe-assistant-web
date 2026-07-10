import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchRecipes } from '../api/recipes'
import RecipeCard from '../components/RecipeCard'
import Pagination from '../components/Pagination'
import type { Recipe } from '../types'

export default function RecipeList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get('search') || '')

  const page = Number(searchParams.get('page')) || 1

  useEffect(() => {
    setLoading(true)
    fetchRecipes({
      search: searchParams.get('search') || undefined,
      sort: 'title',
      page,
      per_page: 12,
    })
      .then((res) => {
        setRecipes(res.data)
        setPagination({ page: res.pagination.page, totalPages: res.pagination.total_pages })
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [searchParams, page])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams(search ? { search } : {})
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Recipes</h1>
        <Link
          to="/recipes/new"
          className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
        >
          + New Recipe
        </Link>
      </div>

      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipes..."
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          Search
        </button>
      </form>

      {loading ? (
        <p className="text-gray-500 text-center py-12">Loading...</p>
      ) : recipes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No recipes found</p>
          <Link
            to="/recipes/new"
            className="text-emerald-500 hover:text-emerald-600 font-medium"
          >
            Create your first recipe
          </Link>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={(p) => setSearchParams({ page: String(p) })}
          />
        </>
      )}
    </div>
  )
}