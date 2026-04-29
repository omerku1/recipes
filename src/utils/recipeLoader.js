// Load all recipes at build time using Vite's import.meta.glob
const recipeModules = import.meta.glob('/src/data/recipes/*.json', { eager: true })

// Cache computed values at module level — data is static
let _allRecipes = null
let _allTags = null
let _allCategories = null

export const getAllRecipes = () => {
  if (_allRecipes === null) {
    _allRecipes = Object.keys(recipeModules).map((path) => {
      return recipeModules[path].default || recipeModules[path]
    })
  }
  return _allRecipes
}

export const getRecipeById = (id) => {
  const recipes = getAllRecipes()
  return recipes.find((recipe) => recipe.id === id)
}

export const getAllTags = () => {
  if (_allTags === null) {
    const recipes = getAllRecipes()
    const tagsSet = new Set()
    recipes.forEach((recipe) => {
      recipe.tags.forEach((tag) => tagsSet.add(tag))
    })
    _allTags = Array.from(tagsSet).sort()
  }
  return _allTags
}

export const getAllCategories = () => {
  if (_allCategories === null) {
    const recipes = getAllRecipes()
    const categoriesSet = new Set()
    recipes.forEach((recipe) => {
      if (recipe.category) {
        categoriesSet.add(recipe.category)
      }
    })
    _allCategories = Array.from(categoriesSet).sort()
  }
  return _allCategories
}

export const filterRecipesByCategory = (category, recipes) => {
  if (!category) return recipes
  return recipes.filter((recipe) => recipe.category === category)
}

export const searchRecipes = (query, recipes) => {
  if (!query) return recipes

  const lowerQuery = query.toLowerCase()
  return recipes.filter((recipe) => {
    if (recipe.name.toLowerCase().includes(lowerQuery)) {
      return true
    }
    return recipe.ingredients.some((ingredient) =>
      ingredient.name.toLowerCase().includes(lowerQuery)
    )
  })
}

export const filterRecipesByTags = (selectedTags, recipes) => {
  if (!selectedTags || selectedTags.length === 0) return recipes

  return recipes.filter((recipe) =>
    selectedTags.every((tag) => recipe.tags.includes(tag))
  )
}
