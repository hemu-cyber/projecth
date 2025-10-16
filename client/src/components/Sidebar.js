import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ categories }) => {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li className="category-header">Categories</li>
          {categories.map((category, index) => (
            <li key={index}>
              <Link to={`/?category=${encodeURIComponent(category)}`}>
                {category}
              </Link>
            </li>
          ))}
          <li className="divider"></li>
          <li>
            <Link to="/add-content">Add Content</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;