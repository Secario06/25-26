// src/components/TechnologyList.js
import React from 'react';
import ResourceLoader from './ResourceLoader';

function TechnologyList({ technologies, onUpdateStatus }) {
  if (technologies.length === 0) {
    return (
      <div className="technologies-section">
        <div className="no-results">
          Нет технологий для отображения
        </div>
      </div>
    );
  }

  return (
    <div className="technologies-section">
      <h2>Технологии ({technologies.length})</h2>
      
      <div className="technologies-grid">
        {technologies.map(tech => (
          <div key={tech.id} className={`technology-card ${tech.isStudied ? 'studied' : ''}`}>
            <div className="tech-header">
              <h3>{tech.title}</h3>
              <button
                onClick={() => onUpdateStatus(tech.id, !tech.isStudied)}
                className={`study-btn ${tech.isStudied ? 'studied' : ''}`}
              >
                {tech.isStudied ? '✅ Изучено' : '📖 Изучить'}
              </button>
            </div>
            
            <p className="tech-description">{tech.description}</p>
            
            <div className="tech-meta">
              <span className={`category-tag ${tech.category}`}>
                {tech.category}
              </span>
              <span className={`difficulty-badge ${tech.difficulty}`}>
                {tech.difficulty}
              </span>
            </div>

            <div className="tech-resources">
              <h4>Ресурсы:</h4>
              <ul>
                {tech.resources.map((resource, index) => (
                  <li key={index}>
                    <a href={resource} target="_blank" rel="noopener noreferrer">
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ResourceLoader technology={tech} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TechnologyList;