import { useState, useMemo, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAllRecipes, getAllTags, getAllCategories } from '../utils/recipeLoader'
import './HomePage.css'

const categoryEmojis = {
  'עוף': '🍗',
  'בשר': '🥩',
  'דגים': '🐟',
  'פסטה': '🍝',
  'אפייה': '🍪',
  'קינוחים': '🍰',
  'סלטים': '🥗',
  'מרקים': '🍲',
  'ארוחת בוקר': '🥞',
  'טבעוני': '🌱',
  'צמחוני': '🥬',
  'אורז': '🍚',
  'לחמים': '🍞',
  'משקאות': '🥤',
}

const getCategoryEmoji = (category) => categoryEmojis[category] || '🍽️'

function HomePage() {
  const navigate = useNavigate()
  const allRecipes = getAllRecipes()
  const allTags = getAllTags()
  const allCategories = getAllCategories()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState([])

  const categoryCounts = useMemo(() => {
    const counts = {}
    allRecipes.forEach((recipe) => {
      if (recipe.category) {
        counts[recipe.category] = (counts[recipe.category] || 0) + 1
      }
    })
    return counts
  }, [allRecipes])

  const toggleTag = useCallback((tag) => {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) {
        return prev.filter((t) => t !== tag)
      }
      return [...prev, tag]
    })
  }, [])

  const handleSearch = useCallback(() => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('search', searchQuery)
    if (selectedTags.length > 0) params.set('tags', selectedTags.join(','))
    navigate(`/results?${params.toString()}`)
  }, [searchQuery, selectedTags, navigate])

  const handleCategoryClick = useCallback((category) => {
    navigate(`/results?category=${encodeURIComponent(category)}`)
  }, [navigate])

  const clearFilters = useCallback(() => {
    setSearchQuery('')
    setSelectedTags([])
  }, [])

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>מתכונים</h1>
        <p className="subtitle">המתכונים של המשפחה 🍳</p>
      </header>

      <div className="search-area">
        <div className="search-section">
          <input
            type="search"
            className="search-input"
            placeholder="חפש מתכון או מרכיב..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>

        {allTags.length > 0 && (
          <div className="tags-section">
            <div className="tags-label">סינון לפי תגיות:</div>
            <div className="tags-list">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`tag-btn ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            {(searchQuery || selectedTags.length > 0) && (
              <button className="clear-filters-btn" onClick={clearFilters}>
                נקה סינונים
              </button>
            )}
          </div>
        )}

        <button className="search-btn" onClick={handleSearch}>
          חפש מתכונים
        </button>
      </div>

      {allCategories.length > 0 && (
        <div className="categories-area">
          <h2 className="section-title">קטגוריות</h2>
          <div className="categories-grid">
            {allCategories.map((category) => (
              <button
                key={category}
                className="category-card"
                onClick={() => handleCategoryClick(category)}
              >
                <span className="category-icon">{getCategoryEmoji(category)}</span>
                <div className="category-content">
                  <h3 className="category-name">{category}</h3>
                  <p className="category-count">
                    {categoryCounts[category] || 0} מתכונים
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="view-all-section">
        <Link to="/results" className="view-all-link">
          צפה בכל המתכונים →
        </Link>
      </div>
    </div>
  )
}

export default HomePage
