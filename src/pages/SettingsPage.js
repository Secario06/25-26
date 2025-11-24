// src/pages/SettingsPage.js
import React, { useState } from 'react';
import {
  Container,
  Paper,
  Grid,
  Box,
  Typography,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  Divider,
  Alert,
} from '@mui/material';
import {
  Settings as SettingsIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { useTechnologies } from '../context/TechnologiesContext';
import { useApp } from '../context/AppContext';

function SettingsPage() {
  const { technologies } = useTechnologies();
  const { isDarkMode, toggleTheme, showNotification } = useApp();
  const [importJson, setImportJson] = useState('');
  const [importError, setImportError] = useState('');

  const handleExport = () => {
    const data = {
      technologies: technologies,
      exportedAt: new Date().toISOString(),
      version: '1.0',
      totalCount: technologies.length,
      studiedCount: technologies.filter(tech => tech.isStudied).length
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `technologies-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification('Данные успешно экспортированы!', 'success');
  };

  const handleImport = () => {
    try {
      if (!importJson.trim()) {
        setImportError('Введите JSON данные');
        return;
      }

      const data = JSON.parse(importJson);
      if (data.technologies && Array.isArray(data.technologies)) {
        // В реальном приложении здесь был бы вызов API для сохранения
        setImportJson('');
        setImportError('');
        showNotification(`Успешно импортировано ${data.technologies.length} технологий`, 'success');
      } else {
        setImportError('Неверный формат данных: отсутствует массив technologies');
      }
    } catch (error) {
      setImportError('Ошибка при импорте: неверный JSON формат');
    }
  };

  const clearData = () => {
    if (window.confirm('Вы уверены, что хотите очистить все данные? Это действие нельзя отменить.')) {
      // В реальном приложении здесь был бы вызов API для очистки
      showNotification('Данные очищены', 'info');
    }
  };

  const SettingSection = ({ icon, title, children }) => (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        {icon}
        <Typography variant="h6" fontWeight="600">
          {title}
        </Typography>
      </Box>
      {children}
    </Paper>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom fontWeight="700" sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <SettingsIcon />
        Настройки приложения
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          {/* Настройки темы */}
          <SettingSection
            icon={<SettingsIcon color="primary" />}
            title="Внешний вид"
          >
            <FormControlLabel
              control={
                <Switch
                  checked={isDarkMode}
                  onChange={toggleTheme}
                  color="primary"
                />
              }
              label={
                <Box>
                  <Typography variant="body1" fontWeight="600">
                    Тёмная тема
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {isDarkMode ? 'Тёмная тема активна' : 'Светлая тема активна'}
                  </Typography>
                </Box>
              }
            />
          </SettingSection>

          {/* Экспорт данных */}
          <SettingSection
            icon={<DownloadIcon color="primary" />}
            title="Экспорт данных"
          >
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Скачайте резервную копию всех ваших технологий и прогресса изучения.
            </Typography>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleExport}
              disabled={technologies.length === 0}
              fullWidth
            >
              Экспортировать данные ({technologies.length})
            </Button>
            {technologies.length === 0 && (
              <Alert severity="info" sx={{ mt: 2 }}>
                Нет данных для экспорта. Добавьте технологии в трекер.
              </Alert>
            )}
          </SettingSection>
        </Grid>

        <Grid item xs={12} md={6}>
          {/* Импорт данных */}
          <SettingSection
            icon={<UploadIcon color="primary" />}
            title="Импорт данных"
          >
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Восстановите данные из ранее созданной резервной копии.
            </Typography>
            <TextField
              multiline
              rows={6}
              fullWidth
              value={importJson}
              onChange={(e) => {
                setImportJson(e.target.value);
                setImportError('');
              }}
              placeholder={`Вставьте JSON данные здесь...\n\nПример структуры:\n{\n  "technologies": [\n    {\n      "title": "React",\n      "description": "...",\n      "category": "frontend"\n    }\n  ]\n}`}
              error={!!importError}
              helperText={importError}
              sx={{ mb: 2 }}
            />
            <Button
              variant="outlined"
              startIcon={<UploadIcon />}
              onClick={handleImport}
              disabled={!importJson.trim()}
              fullWidth
            >
              Импортировать данные
            </Button>
          </SettingSection>

          {/* О приложении */}
          <SettingSection
            icon={<InfoIcon color="primary" />}
            title="О приложении"
          >
            <Box sx={{ mb: 2 }}>
              <Typography variant="body1" fontWeight="600" gutterBottom>
                Трекер технологий v1.0.0
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Отслеживайте ваш прогресс в изучении технологий, 
                импортируйте дорожные карты и достигайте новых высот в разработке.
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" fontWeight="600">
                  Всего технологий
                </Typography>
                <Typography variant="h6" color="primary.main">
                  {technologies.length}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" fontWeight="600">
                  Изучено
                </Typography>
                <Typography variant="h6" color="success.main">
                  {technologies.filter(tech => tech.isStudied).length}
                </Typography>
              </Grid>
            </Grid>
          </SettingSection>
        </Grid>
      </Grid>

      {/* Опасная зона */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: 3, 
          mt: 3,
          border: '2px solid',
          borderColor: 'error.light',
          backgroundColor: 'error.light + 22'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <WarningIcon color="error" />
          <Typography variant="h6" color="error.main" fontWeight="600">
            Опасная зона
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Эти действия нельзя отменить. Все данные будут безвозвратно удалены.
        </Typography>
        <Button
          variant="contained"
          color="error"
          onClick={clearData}
          disabled={technologies.length === 0}
        >
          Очистить все данные
        </Button>
      </Paper>
    </Container>
  );
}

export default SettingsPage;