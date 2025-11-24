// src/components/MuiTechnologyModal.js
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Box,
  Typography // Добавляем импорт Typography
} from '@mui/material';
import { useApp } from '../context/AppContext';

const defaultTechData = {
  title: '',
  description: '',
  category: 'frontend',
  difficulty: 'beginner',
  resources: [''],
  notes: '',
  deadline: '',
};

function MuiTechnologyModal({ open, onClose, technology, onSave }) {
  const [formData, setFormData] = useState(defaultTechData);
  const [errors, setErrors] = useState({});
  const { showNotification } = useApp();

  useEffect(() => {
    if (technology) {
      setFormData({
        title: technology.title || '',
        description: technology.description || '',
        category: technology.category || 'frontend',
        difficulty: technology.difficulty || 'beginner',
        resources: technology.resources || [''],
        notes: technology.notes || '',
        deadline: technology.deadline || '',
      });
    } else {
      setFormData(defaultTechData);
    }
    setErrors({});
  }, [technology, open]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Название обязательно';
    } else if (formData.title.length > 50) {
      newErrors.title = 'Название слишком длинное (макс. 50 символов)';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Описание обязательно';
    }

    if (formData.notes.length > 500) {
      newErrors.notes = 'Заметки слишком длинные (макс. 500 символов)';
    }

    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (deadlineDate < today) {
        newErrors.deadline = 'Срок не может быть в прошлом';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(formData);
      onClose();
      showNotification(
        `Технология "${formData.title}" ${technology ? 'обновлена' : 'добавлена'}`,
        'success'
      );
    }
  };

  const handleResourceChange = (index, value) => {
    const newResources = [...formData.resources];
    newResources[index] = value;
    setFormData(prev => ({ ...prev, resources: newResources }));
  };

  const addResource = () => {
    setFormData(prev => ({
      ...prev,
      resources: [...prev.resources, '']
    }));
  };

  const removeResource = (index) => {
    if (formData.resources.length > 1) {
      setFormData(prev => ({
        ...prev,
        resources: prev.resources.filter((_, i) => i !== index)
      }));
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        {technology ? 'Редактировать технологию' : 'Добавить технологию'}
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Название технологии"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                error={!!errors.title}
                helperText={errors.title}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Описание"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                error={!!errors.description}
                helperText={errors.description}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Категория</InputLabel>
                <Select
                  value={formData.category}
                  label="Категория"
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                >
                  <MenuItem value="frontend">Frontend</MenuItem>
                  <MenuItem value="backend">Backend</MenuItem>
                  <MenuItem value="language">Язык программирования</MenuItem>
                  <MenuItem value="database">База данных</MenuItem>
                  <MenuItem value="devops">DevOps</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Сложность</InputLabel>
                <Select
                  value={formData.difficulty}
                  label="Сложность"
                  onChange={(e) => setFormData(prev => ({ ...prev, difficulty: e.target.value }))}
                >
                  <MenuItem value="beginner">Начинающий</MenuItem>
                  <MenuItem value="intermediate">Средний</MenuItem>
                  <MenuItem value="advanced">Продвинутый</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Ресурсы для изучения
              </Typography>
              {formData.resources.map((resource, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    type="url"
                    placeholder="https://example.com"
                    value={resource}
                    onChange={(e) => handleResourceChange(index, e.target.value)}
                    size="small"
                  />
                  {formData.resources.length > 1 && (
                    <Button
                      type="button"
                      onClick={() => removeResource(index)}
                      color="error"
                      size="small"
                    >
                      Удалить
                    </Button>
                  )}
                </Box>
              ))}
              <Button
                type="button"
                onClick={addResource}
                variant="outlined"
                size="small"
              >
                Добавить ресурс
              </Button>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                label="Срок изучения"
                value={formData.deadline}
                onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                error={!!errors.deadline}
                helperText={errors.deadline}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Заметки"
                placeholder="Добавьте заметки по изучению..."
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                error={!!errors.notes}
                helperText={errors.notes || `${formData.notes.length}/500 символов`}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose}>
            Отмена
          </Button>
          <Button 
            type="submit" 
            variant="contained"
          >
            {technology ? 'Обновить' : 'Добавить'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default MuiTechnologyModal;