import { useState, useMemo, useCallback } from 'react'
import { scaleRecipe } from '../utils/servingsCalculator'

export const useRecipeScaling = (recipe) => {
  const [currentServings, setCurrentServings] = useState(recipe?.baseServings || 1)

  // Reset servings when recipe changes
  const recipeId = recipe?.id
  const baseServings = recipe?.baseServings
  useMemo(() => {
    if (baseServings != null) {
      setCurrentServings(baseServings)
    }
  }, [recipeId, baseServings])

  // Derive scaled recipe synchronously — no extra render cycle
  const scaledRecipe = useMemo(() => {
    if (!recipe) return recipe
    return scaleRecipe(recipe, currentServings)
  }, [recipe, currentServings])

  const increaseServings = useCallback(() => {
    setCurrentServings((prev) => prev + 1)
  }, [])

  const decreaseServings = useCallback(() => {
    setCurrentServings((prev) => (prev > 1 ? prev - 1 : 1))
  }, [])

  const setServings = useCallback((servings) => {
    if (servings >= 1) {
      setCurrentServings(servings)
    }
  }, [])

  return {
    currentServings,
    scaledRecipe,
    increaseServings,
    decreaseServings,
    setServings,
  }
}
