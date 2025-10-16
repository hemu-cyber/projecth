import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './SearchPage.css';

const SearchPage = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('q') || '';

  useEffect(() => {
    if (!searchQuery) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      .then(res => res.json())
      .then(data => {
        setResults(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error searching:', err);
        setLoading(false);
      });
  }, [searchQuery]);

  return (
    <div className="search-page">
      <h2>Search Results for: "{searchQuery}"</h2>
      
      {loading ? (
        <div className="loading">Searching...</div>
      ) : results.length > 0 ? (
        <div className="search-results">
          {results.map(result => (
            <div key={result.id} className="search-result-item">
              <h3>{result.title}</h3>
              {result.category && <div className="category-tag">{result.category}</div>}
              <p className="snippet">{result.snippet}</p>
              <Link to={`/article/${result.id}`} className="read-more">
                Read Full Article
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No results found for "{searchQuery}".</p>
          <Link to="/add-content" className="add-content-btn">
            Add New Content
          </Link>
        </div>
      )}
    </div>
  );
};

export default SearchPage;