# Recipe Assistant

A modern web application for managing recipes and ingredients, with AI-powered recipe suggestions using a local LLM.

## Features

- **Recipe Management**: Create, read, update, and delete recipes
- **Ingredient Management**: Maintain your ingredient pantry
- **AI Recipe Suggestions**: Generate new recipe ideas using a local LLM (Ollama)
- **Search & Pagination**: Browse recipes with search and pagination support
- **Responsive Design**: Built with Tailwind CSS for a clean, modern interface

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing

## Prerequisites

- Node.js (v18 or higher)
- npm or pnpm
- A backend API server running at `http://localhost:3000` (see [recipe-assistant](https://github.com/rkbart/recipe-assistant) for the Rails API)
- [Ollama](https://ollama.com) (optional, for AI recipe suggestions)

## Installation

```bash
# Clone the repository
git clone https://github.com/rkbart/recipe-assistant-web.git
cd recipe-assistant-web

# Install dependencies
npm install
```

## Development

```bash
# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

The development server is configured to proxy API requests to `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Endpoints

The application expects the following API endpoints:

### Recipes
- `GET /api/v1/recipes` - List recipes (supports `search`, `sort`, `page`, `per_page` params)
- `GET /api/v1/recipes/:id` - Get a single recipe
- `POST /api/v1/recipes` - Create a recipe
- `PATCH /api/v1/recipes/:id` - Update a recipe
- `DELETE /api/v1/recipes/:id` - Delete a recipe

### Ingredients
- `GET /api/v1/ingredients` - List all ingredients
- `GET /api/v1/ingredients/:id` - Get a single ingredient
- `POST /api/v1/ingredients` - Create an ingredient
- `PATCH /api/v1/ingredients/:id` - Update an ingredient
- `DELETE /api/v1/ingredients/:id` - Delete an ingredient

### AI Suggestions
- `GET /api/v1/ai/recipe_suggestions` - List all suggestions
- `GET /api/v1/ai/recipe_suggestions/:id` - Get a suggestion
- `POST /api/v1/ai/recipe_suggestions` - Create a new recipe suggestion

## Project Structure

```
src/
├── api/
│   ├── api.ts           # Axios instance with base configuration
│   ├── recipes.ts       # Recipe API functions
│   ├── ingredients.ts     # Ingredient API functions
│   └── suggestions.ts     # AI suggestion API functions
├── components/
│   ├── NavBar.tsx       # Navigation bar
│   ├── RecipeCard.tsx   # Recipe card component
│   └── Pagination.tsx   # Pagination component
├── pages/
│   ├── Home.tsx         # Landing page
│   ├── RecipeList.tsx   # Recipe listing page
│   ├── RecipeDetail.tsx # Recipe detail page
│   ├── RecipeForm.tsx   # Recipe create/edit form
│   ├── IngredientList.tsx # Ingredient listing page
│   ├── IngredientForm.tsx # Ingredient create/edit form
│   └── AISuggestions.tsx  # AI recipe suggestions page
├── types.ts             # TypeScript type definitions
├── App.tsx              # Main application with routes
└── main.tsx             # Application entry point
```

## Routes

- `/` - Home page
- `/recipes` - Recipe list
- `/recipes/new` - Create new recipe
- `/recipes/:id` - Recipe detail
- `/recipes/:id/edit` - Edit recipe
- `/ingredients` - Ingredient list
- `/ingredients/new` - Create new ingredient
- `/ingredients/:id/edit` - Edit ingredient
- `/suggestions` - AI recipe suggestions

## License

MIT