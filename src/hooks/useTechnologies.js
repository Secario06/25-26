import { useMemo } from 'react';
import useLocalStorage from './useLocalStorage';

// Начальные данные для технологий
const initialTechnologies = [
  { 
    id: 1, 
    title: 'React Components', 
    description: 'Изучение базовых компонентов и их жизненного цикла', 
    status: 'not-started',
    notes: '',
    category: 'frontend'
  },
  { 
    id: 2, 
    title: 'Node.js Basics', 
    description: 'Основы серверного JavaScript', 
    status: 'not-started',
    notes: '',
    category: 'backend'
  },
  { 
    id: 3, 
    title: 'State Management', 
    description: 'Работа с состоянием компонентов', 
    status: 'not-started',
    notes: '',
    category: 'frontend'
  },
  { 
    id: 4, 
    title: 'Express.js', 
    description: 'Фреймворк для создания серверов', 
    status: 'not-started',
    notes: '',
    category: 'backend'
  },
  { 
    id: 5, 
    title: 'React Hooks', 
    description: 'Изучение основных хуков React', 
    status: 'not-started',
    notes: '',
    category: 'frontend'
  },
  { 
    id: 6, 
    title: 'Database Basics', 
    description: 'Основы работы с базами данных', 
    status: 'not-started',
    notes: '',
    category: 'backend'
  }
];

function useTechnologies() {
  const [technologies, setTechnologies] = useLocalStorage('technologies', initialTechnologies);

  // Функция для обновления статуса технологии
  const updateStatus = (techId, newStatus) => {
    setTechnologies(prev => 
      prev.map(tech => 
        tech.id === techId ? { ...tech, status: newStatus } : tech
      )
    );
  };

  // Функция для обновления заметок
  const updateNotes = (techId, newNotes) => {
    setTechnologies(prev => 
      prev.map(tech => 
        tech.id === techId ? { ...tech, notes: newNotes } : tech
      )
    );
  };

  // Функция для обновления технологии (для редактирования)
  const updateTechnology = (techId, updatedFields) => {
    setTechnologies(prev => 
      prev.map(tech => 
        tech.id === techId ? { ...tech, ...updatedFields } : tech
      )
    );
  };

  // Функция для добавления новой технологии
  const addTechnology = (newTechnology) => {
    const techWithId = {
      ...newTechnology,
      id: Date.now() // Простой способ генерации уникального ID
    };
    setTechnologies(prev => [...prev, techWithId]);
    return techWithId.id; // Возвращаем ID новой технологии
  };

  // Функция для удаления технологии
  const deleteTechnology = (techId) => {
    setTechnologies(prev => prev.filter(tech => tech.id !== techId));
  };

  // Функция для отметки всех как выполненных
  const markAllCompleted = () => {
    setTechnologies(prev => 
      prev.map(tech => ({ ...tech, status: 'completed' }))
    );
  };

  // Функция для сброса всех статусов
  const resetAllStatuses = () => {
    setTechnologies(prev => 
      prev.map(tech => ({ ...tech, status: 'not-started' }))
    );
  };

  // Функция для полной замены технологий (для импорта)
  const replaceTechnologies = (newTechnologies) => {
    setTechnologies(newTechnologies);
  };

  // Функция для очистки всех данных
  const clearAllData = () => {
    setTechnologies([]);
  };

  // Функция для расчета общего прогресса
  const progress = useMemo(() => {
    if (technologies.length === 0) return 0;
    const completed = technologies.filter(tech => tech.status === 'completed').length;
    return Math.round((completed / technologies.length) * 100);
  }, [technologies]);

  // Статистика по категориям
  const categoryStats = useMemo(() => {
    const stats = {};
    technologies.forEach(tech => {
      if (!stats[tech.category]) {
        stats[tech.category] = { total: 0, completed: 0 };
      }
      stats[tech.category].total++;
      if (tech.status === 'completed') {
        stats[tech.category].completed++;
      }
    });
    return stats;
  }, [technologies]);

  // Получение технологии по ID
  const getTechnologyById = (techId) => {
    return technologies.find(tech => tech.id === parseInt(techId));
  };

  // Фильтрация технологий по статусу
  const getTechnologiesByStatus = (status) => {
    if (status === 'all') return technologies;
    return technologies.filter(tech => tech.status === status);
  };

  // Поиск технологий
  const searchTechnologies = (query) => {
    if (!query.trim()) return technologies;
    
    const lowercaseQuery = query.toLowerCase();
    return technologies.filter(tech =>
      tech.title.toLowerCase().includes(lowercaseQuery) ||
      tech.description.toLowerCase().includes(lowercaseQuery) ||
      tech.notes.toLowerCase().includes(lowercaseQuery) ||
      tech.category.toLowerCase().includes(lowercaseQuery)
    );
  };

  // Получение статистики
  const getStatistics = () => {
    const total = technologies.length;
    const completed = technologies.filter(t => t.status === 'completed').length;
    const inProgress = technologies.filter(t => t.status === 'in-progress').length;
    const notStarted = technologies.filter(t => t.status === 'not-started').length;
    
    return {
      total,
      completed,
      inProgress,
      notStarted,
      progress: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  };

  // Экспорт данных
  const exportData = () => {
    return {
      exportedAt: new Date().toISOString(),
      version: '1.0',
      totalTechnologies: technologies.length,
      completedTechnologies: technologies.filter(t => t.status === 'completed').length,
      technologies: technologies
    };
  };

  return {
    // Данные
    technologies,
    
    // Setters
    setTechnologies,
    updateStatus,
    updateNotes,
    updateTechnology,
    addTechnology,
    deleteTechnology,
    markAllCompleted,
    resetAllStatuses,
    replaceTechnologies,
    clearAllData,
    
    // Getters
    getTechnologyById,
    getTechnologiesByStatus,
    searchTechnologies,
    getStatistics,
    exportData,
    
    // Вычисляемые значения
    progress,
    categoryStats
  };
}

export default useTechnologies;