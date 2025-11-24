// src/components/BulkEditPanel.js
import { useState } from 'react';

function BulkEditPanel({ technologies, onUpdateStatus, onClose }) {
  const [selectedStatus, setSelectedStatus] = useState('not-started');
  const [selectedTechnologies, setSelectedTechnologies] = useState([]);

  // Переключение выбора всех технологий
  const toggleSelectAll = () => {
    if (selectedTechnologies.length === technologies.length) {
      setSelectedTechnologies([]);
    } else {
      setSelectedTechnologies(technologies.map(tech => tech.id));
    }
  };

  // Переключение выбора отдельной технологии
  const toggleTechnology = (techId) => {
    setSelectedTechnologies(prev =>
      prev.includes(techId)
        ? prev.filter(id => id !== techId)
        : [...prev, techId]
    );
  };

  // Применение статуса к выбранным технологиям
  const applyStatus = () => {
    selectedTechnologies.forEach(techId => {
      const isStudied = selectedStatus === 'studied';
      onUpdateStatus(techId, isStudied);
    });
    
    // Закрываем панель после применения
    onClose();
  };

  return (
    <div className="bulk-edit-overlay">
      <div className="bulk-edit-panel">
        <div className="panel-header">
          <h3>⚡ Массовое редактирование</h3>
          <button onClick={onClose} className="close-btn" aria-label="Закрыть">
            ×
          </button>
        </div>

        <div className="panel-content">
          <div className="bulk-actions">
            <div className="form-group">
              <label htmlFor="bulk-status">Установить статус для выбранных:</label>
              <select
                id="bulk-status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="form-select"
              >
                <option value="not-started">Не начато</option>
                <option value="in-progress">В процессе</option>
                <option value="studied">Изучено</option>
              </select>
            </div>

            <button
              onClick={applyStatus}
              disabled={selectedTechnologies.length === 0}
              className="btn-primary bulk-apply-btn"
            >
              Применить к {selectedTechnologies.length} технологиям
            </button>
          </div>

          <div className="technologies-list">
            <div className="list-header">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedTechnologies.length === technologies.length}
                  onChange={toggleSelectAll}
                  className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                Выбрать все
              </label>
              <span className="selected-count">
                Выбрано: {selectedTechnologies.length}
              </span>
            </div>

            <div className="technologies-checkboxes">
              {technologies.map(tech => (
                <label key={tech.id} className="checkbox-label technology-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedTechnologies.includes(tech.id)}
                    onChange={() => toggleTechnology(tech.id)}
                    className="checkbox-input"
                  />
                  <span className="checkbox-custom"></span>
                  <span className="tech-info">
                    <span className="tech-title">{tech.title}</span>
                    <span className={`tech-status ${tech.isStudied ? 'studied' : 'not-studied'}`}>
                      {tech.isStudied ? '✅ Изучено' : '📖 Не изучено'}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulkEditPanel;