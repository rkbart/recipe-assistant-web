import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import RecipeList from './pages/RecipeList'
import RecipeDetail from './pages/RecipeDetail'
import RecipeForm from './pages/RecipeForm'
import IngredientList from './pages/IngredientList'
import IngredientForm from './pages/IngredientForm'
import AISuggestions from './pages/AISuggestions'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<RecipeList />} />
            <Route path="/recipes/new" element={<RecipeForm />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/recipes/:id/edit" element={<RecipeForm />} />
            <Route path="/ingredients" element={<IngredientList />} />
            <Route path="/ingredients/new" element={<IngredientForm />} />
            <Route path="/ingredients/:id/edit" element={<IngredientForm />} />
            <Route path="/suggestions" element={<AISuggestions />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}