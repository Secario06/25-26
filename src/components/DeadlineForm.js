// src/components/DeadlineForm.js
import { useState } from 'react';

function DeadlineForm({ technology, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    deadline: technology.deadline || '',
    priority: technology.priority || 'medium',
    notes: technology.notes || ''
  });
  const [errors, setErrors] = useState({});

  // Валидация формы
  const validateForm = () => {
    const newErrors = {};

    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (deadlineDate < today) {
        newErrors.deadline = 'Срок не может быть в прошлом';
      }
    }

    if (formData.notes && formData.notes.length > 500) {
      newErrors.notes = 'Заметки не должны превышать 500 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Обработчик изменений
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Валидация в реальном времени
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Обработчик отправки
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...technology,
        ...formData
      });
    }
  };

  return (
    <div className="deadline-form-overlay">
      <div className="deadline-form">
        <h3>📅 Установить срок изучения</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="deadline">Срок изучения</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className={errors.deadline ? 'error' : ''}
              aria-describedby={errors.deadline ? 'deadline-error' : undefined}
            />
            {errors.deadline && (
              <div id="deadline-error" className="error-message" role="alert">
                {errors.deadline}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="priority">Приоритет</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="form-select"
            >
              <option value="low">Низкий</option>
              <option value="medium">Средний</option>
              <option value="high">Высокий</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Заметки</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Добавьте заметки по изучению..."
              className={errors.notes ? 'error' : ''}
              aria-describedby={errors.notes ? 'notes-error' : undefined}
            />
            {errors.notes && (
              <div id="notes-error" className="error-message" role="alert">
                {errors.notes}
              </div>
            )}
            <div className="char-count">
              {formData.notes.length}/500 символов
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn-secondary">
              Отмена
            </button>
            <button type="submit" className="btn-primary">
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DeadlineForm;