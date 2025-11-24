import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useTechnologies from '../hooks/useTechnologies';
import ProgressBar from '../components/ProgressBar';
import Modal from '../components/Modal';
import './TechnologyDetail.css';

function TechnologyDetail() {
  const { techId } = useParams();
  const navigate = useNavigate();
  const { technologies, updateStatus, updateNotes } = useTechnologies();
  const [technology, setTechnology] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const tech = technologies.find(t => t.id === parseInt(techId));
    if (tech) {
      setTechnology(tech);
      setEditForm({
        title: tech.title,
        description: tech.description,
        category: tech.category
      });
    }
  }, [techId, technologies]);

  const handleStatusChange = (newStatus) => {
    updateStatus(parseInt(techId), newStatus);
  };

  const handleNotesChange = (newNotes) => {
    updateNotes(parseInt(techId), newNotes);
  };

  const handleSaveEdit = () => {
    // В реальном приложении здесь была бы функция для обновления технологии
    console.log('Сохранение изменений:', editForm);
    setIsEditing(false);
    // Обновляем локальное состояние
    setTechnology(prev => ({ ...prev, ...editForm }));
  };

  const handleDelete = () => {
    // В реальном приложении здесь была бы функция для удаления технологии
    console.log('Удаление технологии:', techId);
    navigate('/technologies');
  };

  if (!technology) {
    return (
      <div className="technology-detail-page">
        <div className="not-found">
          <div className="not-found-icon">❌</div>
          <h1>Технология не найдена</h1>
          <p>Технология с ID {techId} не существует или была удалена.</p>
          <Link to="/technologies" className="btn btn-primary">
            ← Вернуться к списку технологий
          </Link>
        </div>
      </div>
    );
  }

  const getStatusProgress = () => {
    switch (technology.status) {
      case 'not-started': return 0;
      case 'in-progress': return 50;
      case 'completed': return 100;
      default: return 0;
    }
  };

  return (
    <div className="technology-detail-page">
      <div className="detail-header">
        <Link to="/technologies" className="back-link">
          <span className="back-arrow">←</span>
          Назад к списку
        </Link>
        
        <div className="header-actions">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="btn btn-secondary"
          >
            {isEditing ? 'Отменить' : '✏️ Редактировать'}
          </button>
          <button 
            onClick={() => setShowDeleteModal(true)}
            className="btn btn-danger"
          >
            🗑️ Удалить
          </button>
        </div>
      </div>

      <div className="detail-content">
        <div className="detail-main">
          {isEditing ? (
            <div className="edit-form">
              <div className="form-group">
                <label>Название технологии</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>Категория</label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm(prev => ({ ...prev, category: e.target.value }))}
                  className="form-select"
                >
                  <option value="frontend">Frontend</option>
                  <option value="backend">Backend</option>
                  <option value="tools">Инструменты</option>
                  <option value="other">Другое</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Описание</label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                  className="form-textarea"
                  rows="4"
                />
              </div>
              
              <div className="form-actions">
                <button onClick={handleSaveEdit} className="btn btn-primary">
                  💾 Сохранить изменения
                </button>
                <button onClick={() => setIsEditing(false)} className="btn btn-secondary">
                  Отмена
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="tech-header">
                <div className="tech-title-section">
                  <h1 className="tech-title">{technology.title}</h1>
                  <span 
                    className={`category-badge category-${technology.category}`}
                  >
                    {technology.category === 'frontend' ? 'Frontend' : 
                     technology.category === 'backend' ? 'Backend' : 
                     technology.category}
                  </span>
                </div>
                <div className={`status-badge status-${technology.status}`}>
                  {technology.status === 'completed' && '✅ Изучено'}
                  {technology.status === 'in-progress' && '🔄 В процессе'}
                  {technology.status === 'not-started' && '⏳ Не начато'}
                </div>
              </div>

              <div className="progress-section">
                <ProgressBar 
                  progress={getStatusProgress()}
                  label="Прогресс изучения"
                  color={
                    technology.status === 'completed' ? '#10b981' :
                    technology.status === 'in-progress' ? '#f59e0b' : '#6b7280'
                  }
                  height={12}
                  showPercentage={true}
                />
              </div>

              <div className="detail-section">
                <h3>📝 Описание</h3>
                <p className="tech-description">{technology.description}</p>
              </div>
            </>
          )}

          <div className="detail-section">
            <h3>🎯 Статус изучения</h3>
            <div className="status-buttons">
              <button
                onClick={() => handleStatusChange('not-started')}
                className={`status-btn ${technology.status === 'not-started' ? 'active' : ''}`}
              >
                <span className="status-icon">⏳</span>
                Не начато
              </button>
              <button
                onClick={() => handleStatusChange('in-progress')}
                className={`status-btn ${technology.status === 'in-progress' ? 'active' : ''}`}
              >
                <span className="status-icon">🔄</span>
                В процессе
              </button>
              <button
                onClick={() => handleStatusChange('completed')}
                className={`status-btn ${technology.status === 'completed' ? 'active' : ''}`}
              >
                <span className="status-icon">✅</span>
                Завершено
              </button>
            </div>
          </div>

          <div className="detail-section">
            <h3>📋 Мои заметки</h3>
            <textarea
              value={technology.notes || ''}
              onChange={(e) => handleNotesChange(e.target.value)}
              placeholder="Добавьте свои заметки, идеи, ссылки на ресурсы..."
              className="notes-textarea"
              rows="6"
            />
            <div className="notes-info">
              {technology.notes ? (
                <span className="notes-saved">
                  ✅ Заметка сохранена ({technology.notes.length} символов)
                </span>
              ) : (
                <span className="notes-empty">
                  💡 Добавьте свои заметки...
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="sidebar-card">
            <h4>📊 Информация</h4>
            <div className="info-item">
              <span className="info-label">ID:</span>
              <span className="info-value">#{technology.id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Категория:</span>
              <span className={`info-value category-${technology.category}`}>
                {technology.category}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Статус:</span>
              <span className={`info-value status-${technology.status}`}>
                {technology.status}
              </span>
            </div>
          </div>

          <div className="sidebar-card">
            <h4>⚡ Быстрые действия</h4>
            <button 
              onClick={() => handleStatusChange('completed')}
              className="sidebar-btn success"
              disabled={technology.status === 'completed'}
            >
              ✅ Отметить как изученное
            </button>
            <button 
              onClick={() => handleStatusChange('in-progress')}
              className="sidebar-btn warning"
              disabled={technology.status === 'in-progress'}
            >
              🔄 Начать изучение
            </button>
            <button 
              onClick={() => handleStatusChange('not-started')}
              className="sidebar-btn secondary"
              disabled={technology.status === 'not-started'}
            >
              ⏳ Сбросить статус
            </button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Подтверждение удаления"
        size="sm"
      >
        <div className="delete-modal-content">
          <div className="delete-warning">⚠️</div>
          <h4>Вы уверены, что хотите удалить эту технологию?</h4>
          <p>Технология "<strong>{technology.title}</strong>" будет удалена безвозвратно.</p>
          <div className="modal-actions">
            <button 
              onClick={() => setShowDeleteModal(false)}
              className="btn btn-secondary"
            >
              Отмена
            </button>
            <button 
              onClick={handleDelete}
              className="btn btn-danger"
            >
              🗑️ Удалить
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default TechnologyDetail;