// src/pages/HomePage.js
import React, { useState } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  Paper,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
} from '@mui/material'; // Убираем Fab
import {
  Add as AddIcon,
  ImportExport as ImportExportIcon,
  Dashboard as DashboardIcon,
  // Убираем SearchIcon
} from '@mui/icons-material';
import { useTechnologies } from '../context/TechnologiesContext';
import { useApp } from '../context/AppContext';
import ProgressHeader from '../components/ProgressHeader';
import RoadmapImporter from '../components/RoadmapImporter';
import TechnologySearch from '../components/TechnologySearch';
import MuiTechnologyCard from '../components/MuiTechnologyCard';
import MuiTechnologyModal from '../components/MuiTechnologyModal';
import DataExporter from '../components/DataExporter';
import DataImporter from '../components/DataImporter';

function HomePage() {
  const { technologies, loading, error, refetch, addTechnology, updateTechnologyStatus, deleteTechnology } = useTechnologies();
  const { showNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState(null);
  const [activeSection, setActiveSection] = useState('technologies'); // 'technologies', 'import', 'export'

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const filteredTechnologies = technologies.filter(tech => 
    !searchQuery || 
    tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tech.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tech.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveTechnology = (techData) => {
    if (editingTech) {
      updateTechnologyStatus(editingTech.id, techData.isStudied);
      showNotification(`Технология "${techData.title}" обновлена`, 'success');
    } else {
      addTechnology(techData);
      showNotification(`Технология "${techData.title}" добавлена`, 'success');
    }
    setIsModalOpen(false);
    setEditingTech(null);
  };

  const handleEdit = (technology) => {
    setEditingTech(technology);
    setIsModalOpen(true);
  };

  const handleDelete = (techId) => {
    const tech = technologies.find(t => t.id === techId);
    if (tech && window.confirm(`Удалить технологию "${tech.title}"?`)) {
      deleteTechnology(techId);
      showNotification(`Технология "${tech.title}" удалена`, 'success');
    }
  };

  const handleStatusChange = (techId, isStudied) => {
    updateTechnologyStatus(techId, isStudied);
  };

  if (loading) {
    return (
      <Box 
        display="flex" 
        flexDirection="column" 
        alignItems="center" 
        justifyContent="center" 
        minHeight="60vh"
      >
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Загрузка технологий...
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Подготавливаем ваш трекер...
        </Typography>
      </Box>
    );
  }

  const studiedCount = technologies.filter(tech => tech.isStudied).length;
  const totalCount = technologies.length;

  const speedDialActions = [
    {
      icon: <AddIcon />,
      name: 'Добавить технологию',
      onClick: () => {
        setEditingTech(null);
        setIsModalOpen(true);
      }
    },
    {
      icon: <ImportExportIcon />,
      name: 'Импорт/Экспорт',
      onClick: () => setActiveSection(activeSection === 'import' ? 'technologies' : 'import')
    },
    {
      icon: <DashboardIcon />,
      name: 'К технологиям',
      onClick: () => setActiveSection('technologies')
    },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 3, position: 'relative' }}>
      {/* Основная статистика */}
      <ProgressHeader total={totalCount} studied={studiedCount} />
      
      {/* Сообщение об ошибке */}
      {error && (
        <Paper 
          elevation={2}
          sx={{ 
            p: 3, 
            mb: 3, 
            background: 'error.light',
            color: 'error.contrastText',
            textAlign: 'center'
          }}
        >
          <Typography variant="h6" gutterBottom>
            Ошибка загрузки
          </Typography>
          <Typography variant="body1" gutterBottom>
            {error}
          </Typography>
          <Button 
            onClick={refetch} 
            variant="contained" 
            color="inherit"
            sx={{ mt: 1 }}
          >
            Попробовать снова
          </Button>
        </Paper>
      )}

      {/* Быстрые действия */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2} justifyContent="center">
          <Grid item>
            <Button
              variant={activeSection === 'technologies' ? 'contained' : 'outlined'}
              startIcon={<DashboardIcon />}
              onClick={() => setActiveSection('technologies')}
              size="large"
            >
              Мои технологии ({technologies.length})
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant={activeSection === 'import' ? 'contained' : 'outlined'}
              startIcon={<ImportExportIcon />}
              onClick={() => setActiveSection('import')}
              size="large"
            >
              Импорт/Экспорт
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Поиск */}
      {activeSection === 'technologies' && (
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <TechnologySearch 
            onSearch={handleSearch}
            technologies={technologies}
          />
        </Paper>
      )}

      {/* Основной контент */}
      <Grid container spacing={3}>
        {/* Секция технологий */}
        {activeSection === 'technologies' && (
          <Grid item xs={12}>
            {filteredTechnologies.length === 0 ? (
              <Paper 
                elevation={2}
                sx={{ 
                  p: 6, 
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
                }}
              >
                <Typography variant="h5" gutterBottom color="text.secondary">
                  {searchQuery ? 'Технологии не найдены' : 'Технологий пока нет'}
                </Typography>
                <Typography variant="body1" gutterBottom color="text.secondary">
                  {searchQuery 
                    ? 'Попробуйте изменить поисковый запрос или очистить фильтры'
                    : 'Начните отслеживать свой прогресс в изучении технологий'
                  }
                </Typography>
                {!searchQuery && (
                  <Button 
                    variant="contained" 
                    startIcon={<AddIcon />}
                    onClick={() => {
                      setEditingTech(null);
                      setIsModalOpen(true);
                    }}
                    sx={{ mt: 2 }}
                    size="large"
                  >
                    Добавить первую технологию
                  </Button>
                )}
              </Paper>
            ) : (
              <Box>
                <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
                  📚 Мои технологии 
                  <Typography 
                    component="span" 
                    color="primary.main" 
                    sx={{ ml: 1, fontWeight: 600 }}
                  >
                    ({filteredTechnologies.length})
                  </Typography>
                </Typography>
                
                <Grid container spacing={3}>
                  {filteredTechnologies.map(technology => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={technology.id}>
                      <MuiTechnologyCard
                        technology={technology}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onStatusChange={handleStatusChange}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Grid>
        )}

        {/* Секция импорта/экспорта */}
        {activeSection === 'import' && (
          <>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
                <RoadmapImporter onAddTechnology={addTechnology} />
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
                <DataExporter technologies={technologies} />
              </Paper>
            </Grid>
            <Grid item xs={12}>
              <Paper elevation={2} sx={{ p: 3 }}>
                <DataImporter onImport={(importedTechs) => {
                  importedTechs.forEach(tech => addTechnology(tech));
                  showNotification(`Импортировано ${importedTechs.length} технологий`, 'success');
                }} />
              </Paper>
            </Grid>
          </>
        )}
      </Grid>

      {/* Плавающая кнопка быстрых действий */}
      <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
        <SpeedDial
          ariaLabel="Быстрые действия"
          icon={<SpeedDialIcon />}
          direction="up"
        >
          {speedDialActions.map((action) => (
            <SpeedDialAction
              key={action.name}
              icon={action.icon}
              tooltipTitle={action.name}
              onClick={action.onClick}
            />
          ))}
        </SpeedDial>
      </Box>

      {/* Модальное окно */}
      <MuiTechnologyModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTech(null);
        }}
        technology={editingTech}
        onSave={handleSaveTechnology}
      />
    </Container>
  );
}

export default HomePage;