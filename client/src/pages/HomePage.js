import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category');

  useEffect(() => {
    setLoading(true);
    const url = category 
      ? `/api/articles?category=${encodeURIComponent(category)}`
      : '/api/articles';
      
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching articles:', err);
        setLoading(false);
      });
  }, [category]);

  return (
    <div className="home-page">
      <h2>{category ? `${category} Articles` : 'All Knowledge Articles'}</h2>
      
      {loading ? (
        <div className="loading">Loading articles...</div>
      ) : articles.length > 0 ? (
        <div className="article-grid">
          {articles.map(article => (
            <div key={article.id} className="article-card">
              <h3>{article.title}</h3>
              {article.category && <div className="category-tag">{article.category}</div>}
              <Link to={`/article/${article.id}`} className="read-more">
                Read Article
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-articles">
          <p>No articles found{category ? ` in ${category}` : ''}.</p>
          <Link to="/add-content" className="add-content-btn">
            Add New Content
          </Link>
        </div>
      )}
    </div>
  );
};

export default HomePage;