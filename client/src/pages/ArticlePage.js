import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ArticlePage.css';

const ArticlePage = () => {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    fetch(`/api/articles/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Article not found');
        }
        return res.json();
      })
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching article:', err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="loading">Loading article...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error: {error}</h2>
        <Link to="/" className="back-link">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="article-page">
      {article && (
        <>
          <header>
            <h2>{article.title}</h2>
            {article.category && <div className="category-tag">{article.category}</div>}
            <div className="article-meta">
              Added on {new Date(article.created_at).toLocaleDateString()}
            </div>
          </header>
          
          <div className="article-content">
            {article.content.split('\n').map((paragraph, index) => (
              paragraph ? <p key={index}>{paragraph}</p> : <br key={index} />
            ))}
          </div>
          
          <div className="article-actions">
            <Link to="/" className="back-link">Back to Home</Link>
          </div>
        </>
      )}
    </div>
  );
};

export default ArticlePage;