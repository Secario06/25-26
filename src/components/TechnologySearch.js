// src/components/TechnologySearch.js
import { useState, useEffect } from 'react';

function TechnologySearch({ onSearch, technologies }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      // Проверяем, что onSearch - функция
      if (typeof onSearch === 'function') {
        onSearch(searchQuery);
      }
      
      // Генерация подсказок
      if (searchQuery.length > 1) {
        const filteredSuggestions = technologies
          .filter(tech => 
            tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.category.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 5);
        setSuggestions(filteredSuggestions);
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, technologies, onSearch]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSuggestionClick = (tech) => {
    setSearchQuery(tech.title);
    setSuggestions([]);
    if (typeof onSearch === 'function') {
      onSearch(tech.title);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSuggestions([]);
    if (typeof onSearch === 'function') {
      onSearch('');
    }
  };

  return (
    <div className="technology-search">
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Поиск технологий по названию, описанию или категории..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-input"
        />
        {searchQuery && (
          <button onClick={clearSearch} className="clear-search">
            ×
          </button>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-list">
          {suggestions.map(tech => (
            <div
              key={tech.id}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(tech)}
            >
              <span className="suggestion-title">{tech.title}</span>
              <span className="suggestion-category">{tech.category}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TechnologySearch;