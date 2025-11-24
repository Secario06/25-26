import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useTechnologies from '../hooks/useTechnologies';
import Modal from '../components/Modal';
import './AddTechnology.css';

function AddTechnology() {
  const navigate = useNavigate();
  const { technologies, setTechnologies } = useTechnologies();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'frontend',
    status: 'not-started',
    notes: ''
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Название технологии обязательно';
    } else if (formData.title.trim().length < 2) {
      newErrors.title = 'Название должно содержать минимум 2 символа';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Описание технологии обязательно';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Описание должно содержать минимум 10 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newTechnology = {
      id: Date.now(), // Простой способ генерации ID
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      notes: formData.notes.trim()
    };

    // Добавляем новую технологию
    const updatedTechnologies = [...technologies, newTechnology];
    setTechnologies(updatedTechnologies);

    // Показываем модальное окно успеха
    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    // Сбрасываем форму
    setFormData({
      title: '',
      description: '',
      category: 'frontend',
      status: 'not-started',
      notes: ''
    });
    // Возвращаемся к списку технологий
    navigate('/technologies');
  };

  const handleAddAnother = () => {
    setShowSuccessModal(false);
    // Сбрасываем форму для добавления следующей технологии
    setFormData({
      title: '',
      description: '',
      category: 'frontend',
      status: 'not-started',
      notes: ''
    });
    // Прокручиваем к верху формы
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="add-technology-page">
      <div className="page-header">
        <div className="header-content">
          <h1>➕ Добавить технологию</h1>
          <p>Добавьте новую технологию для отслеживания прогресса изучения</p>
        </div>
        <Link to="/technologies" className="btn btn-secondary">
          ← Назад к списку
        </Link>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="technology-form">
          <div className="form-section">
            <h3>📝 Основная информация</h3>
            
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Название технологии *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="Например: React, Node.js, MongoDB..."
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category" className="form-label">
                Категория
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="form-select"
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="tools">Инструменты</option>
                <option value="database">Базы данных</option>
                <option value="devops">DevOps</option>
                <option value="mobile">Мобильная разработка</option>
                <option value="other">Другое</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Описание технологии *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                placeholder="Опишите, что это за технология, для чего используется..."
                rows="4"
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
              <div className="char-count">
                {formData.description.length} символов
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>🎯 Начальный статус</h3>
            
            <div className="form-group">
              <label className="form-label">Статус изучения</label>
              <div className="status-options">
                <label className="status-option">
                  <input
                    type="radio"
                    name="status"
                    value="not-started"
                    checked={formData.status === 'not-started'}
                    onChange={handleInputChange}
                  />
                  <span className="status-option-content">
                    <span className="status-icon">⏳</span>
                    <span className="status-text">
                      <strong>Не начато</strong>
                      <small>Только планирую изучить</small>
                    </span>
                  </span>
                </label>

                <label className="status-option">
                  <input
                    type="radio"
                    name="status"
                    value="in-progress"
                    checked={formData.status === 'in-progress'}
                    onChange={handleInputChange}
                  />
                  <span className="status-option-content">
                    <span className="status-icon">🔄</span>
                    <span className="status-text">
                      <strong>В процессе</strong>
                      <small>Сейчас изучаю</small>
                    </span>
                  </span>
                </label>

                <label className="status-option">
                  <input
                    type="radio"
                    name="status"
                    value="completed"
                    checked={formData.status === 'completed'}
                    onChange={handleInputChange}
                  />
                  <span className="status-option-content">
                    <span className="status-icon">✅</span>
                    <span className="status-text">
                      <strong>Изучено</strong>
                      <small>Уже освоил</small>
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>📋 Дополнительная информация</h3>
            
            <div className="form-group">
              <label htmlFor="notes" className="form-label">
                Заметки (опционально)
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Добавьте ссылки на ресурсы, книги, курсы или личные заметки..."
                rows="3"
              />
              <div className="char-count">
                {formData.notes.length} символов
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-large">
              💾 Добавить технологию
            </button>
            <Link to="/technologies" className="btn btn-secondary">
              Отмена
            </Link>
          </div>
        </form>

        <div className="form-sidebar">
          <div className="sidebar-card">
            <h4>💡 Советы</h4>
            <ul className="tips-list">
              <li>Используйте конкретные названия технологий</li>
              <li>Добавляйте полезные ссылки в заметки</li>
              <li>Регулярно обновляйте статус изучения</li>
              <li>Группируйте технологии по категориям</li>
            </ul>
          </div>

          <div className="sidebar-card">
            <h4>📊 Статистика</h4>
            <div className="stats-preview">
              <div className="stat-preview">
                <span className="stat-number">{technologies.length}</span>
                <span className="stat-label">Всего технологий</span>
              </div>
              <div className="stat-preview">
                <span className="stat-number">
                  {technologies.filter(t => t.status === 'completed').length}
                </span>
                <span className="stat-label">Изучено</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Модальное окно успеха */}
      <Modal
        isOpen={showSuccessModal}
        onClose={handleSuccessClose}
        title="✅ Технология добавлена!"
        size="sm"
      >
        <div className="success-modal-content">
          <div className="success-icon">🎉</div>
          <p>Технология "<strong>{formData.title}</strong>" успешно добавлена в ваш трекер!</p>
          <div className="success-actions">
            <button onClick={handleAddAnother} className="btn btn-primary">
              ➕ Добавить еще одну
            </button>
            <button onClick={handleSuccessClose} className="btn btn-secondary">
              📋 К списку технологий
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AddTechnology;