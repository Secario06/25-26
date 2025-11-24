// src/context/TechnologiesContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';

const TechnologiesContext = createContext();

// Начальное состояние
const initialState = {
  technologies: [],
  loading: true,
  error: null
};

// Редьюсер для управления состоянием
function technologiesReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_TECHNOLOGIES':
      return { ...state, technologies: action.payload, loading: false, error: null };
    
    case 'ADD_TECHNOLOGY':
      return { 
        ...state, 
        technologies: [...state.technologies, action.payload] 
      };
    
    case 'UPDATE_TECHNOLOGY_STATUS':
      return {
        ...state,
        technologies: state.technologies.map(tech =>
          tech.id === action.payload.id 
            ? { ...tech, isStudied: action.payload.isStudied }
            : tech
        )
      };
    
    default:
      return state;
  }
}

// Провайдер контекста
export function TechnologiesProvider({ children }) {
  const [state, dispatch] = useReducer(technologiesReducer, initialState);

  // Загрузка технологий при монтировании
  useEffect(() => {
    const fetchTechnologies = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        
        // Имитация загрузки данных
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockTechnologies = [
          {
            id: 1,
            title: 'React',
            description: 'Библиотека для создания пользовательских интерфейсов',
            category: 'frontend',
            difficulty: 'beginner',
            resources: ['https://react.dev', 'https://ru.reactjs.org'],
            isStudied: false
          },
          {
            id: 2,
            title: 'Node.js',
            description: 'Среда выполнения JavaScript на сервере',
            category: 'backend',
            difficulty: 'intermediate',
            resources: ['https://nodejs.org', 'https://nodejs.org/ru/docs/'],
            isStudied: false
          },
          {
            id: 3,
            title: 'TypeScript',
            description: 'Типизированное надмножество JavaScript',
            category: 'language',
            difficulty: 'intermediate',
            resources: ['https://www.typescriptlang.org'],
            isStudied: false
          },
          {
            id: 4,
            title: 'Python',
            description: 'Высокоуровневый язык программирования',
            category: 'language',
            difficulty: 'beginner',
            resources: ['https://python.org', 'https://docs.python.org'],
            isStudied: false
          },
          {
            id: 5,
            title: 'Docker',
            description: 'Платформа для контейнеризации приложений',
            category: 'devops',
            difficulty: 'intermediate',
            resources: ['https://docker.com', 'https://docs.docker.com'],
            isStudied: false
          },
          {
            id: 6,
            title: 'MongoDB',
            description: 'Документоориентированная система управления базами данных',
            category: 'database',
            difficulty: 'intermediate',
            resources: ['https://mongodb.com', 'https://docs.mongodb.com'],
            isStudied: false
          }
        ];
        
        dispatch({ type: 'SET_TECHNOLOGIES', payload: mockTechnologies });
        
      } catch (err) {
        dispatch({ type: 'SET_ERROR', payload: 'Не удалось загрузить технологии' });
      }
    };

    fetchTechnologies();
  }, []);

  // Действия
  const addTechnology = async (techData) => {
    try {
      const newTech = {
        id: Date.now(),
        ...techData,
        createdAt: new Date().toISOString(),
        isStudied: false
      };
      
      dispatch({ type: 'ADD_TECHNOLOGY', payload: newTech });
      return newTech;
    } catch (err) {
      throw new Error('Не удалось добавить технологию');
    }
  };

  const updateTechnologyStatus = async (id, isStudied) => {
    dispatch({ 
      type: 'UPDATE_TECHNOLOGY_STATUS', 
      payload: { id, isStudied } 
    });
  };

  const refetch = () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    // Перезагрузка данных
    setTimeout(() => {
      const currentTech = state.technologies;
      dispatch({ type: 'SET_TECHNOLOGIES', payload: currentTech });
    }, 500);
  };

  const value = {
    technologies: state.technologies,
    loading: state.loading,
    error: state.error,
    addTechnology,
    updateTechnologyStatus,
    refetch
  };

  return (
    <TechnologiesContext.Provider value={value}>
      {children}
    </TechnologiesContext.Provider>
  );
}

// Хук для использования контекста
export function useTechnologies() {
  const context = useContext(TechnologiesContext);
  if (!context) {
    throw new Error('useTechnologies must be used within a TechnologiesProvider');
  }
  return context;
}