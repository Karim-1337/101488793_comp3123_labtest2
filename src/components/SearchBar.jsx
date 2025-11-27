import { useState } from 'react'
import './SearchBar.css'

function SearchBar({ onSearch, loading }) {
  const [searchInput, setSearchInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      onSearch(searchInput)
    }
  }

  const handleInputChange = (e) => {
    setSearchInput(e.target.value)
  }

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="Enter city name (e.g., Toronto, New York, London)..."
          value={searchInput}
          onChange={handleInputChange}
          disabled={loading}
        />
        <button 
          type="submit" 
          className="search-button"
          disabled={loading || !searchInput.trim()}
        >
          {loading ? 'Searching...' : '🔍 Search'}
        </button>
      </form>
    </div>
  )
}

export default SearchBar

