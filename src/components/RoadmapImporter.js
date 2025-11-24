// src/components/RoadmapImporter.js
import { useState } from 'react';

function RoadmapImporter({ onAddTechnology }) {
  const [importing, setImporting] = useState(false);
  const [importStatus, setImportStatus] = useState('');

  const handleImportRoadmap = async (roadmapData) => {
    try {
      setImporting(true);
      setImportStatus('Начинаем импорт...');
      
      let importedCount = 0;
      
      // Добавляем каждую технологию из дорожной карты
      for (const tech of roadmapData.technologies) {
        setImportStatus(`Импортируем: ${tech.title}`);
        await onAddTechnology(tech);
        importedCount++;
        await new Promise(resolve => setTimeout(resolve, 200)); // Задержка для имитации
      }
      
      setImportStatus(`Успешно импортировано ${importedCount} технологий`);
      
      setTimeout(() => {
        setImportStatus('');
      }, 3000);
      
    } catch (err) {
      setImportStatus(`Ошибка импорта: ${err.message}`);
    } finally {
      setImporting(false);
    }
  };

  const handleFrontendImport = () => {
    const frontendRoadmap = {
      technologies: [
        {
          title: 'HTML5',
          description: 'Язык разметки для структурирования веб-страниц',
          category: 'frontend',
          difficulty: 'beginner',
          resources: ['https://developer.mozilla.org/ru/docs/Web/HTML']
        },
        {
          title: 'CSS3',
          description: 'Язык стилей для оформления веб-страниц',
          category: 'frontend',
          difficulty: 'beginner',
          resources: ['https://developer.mozilla.org/ru/docs/Web/CSS']
        },
        {
          title: 'JavaScript ES6+',
          description: 'Современный JavaScript с новыми возможностями',
          category: 'frontend',
          difficulty: 'intermediate',
          resources: ['https://developer.mozilla.org/ru/docs/Web/JavaScript']
        }
      ]
    };
    
    handleImportRoadmap(frontendRoadmap);
  };

  const handleBackendImport = () => {
    const backendRoadmap = {
      technologies: [
        {
          title: 'Express.js',
          description: 'Минималистичный веб-фреймворк для Node.js',
          category: 'backend',
          difficulty: 'intermediate',
          resources: ['https://expressjs.com']
        },
        {
          title: 'PostgreSQL',
          description: 'Мощная реляционная база данных с открытым исходным кодом',
          category: 'database',
          difficulty: 'intermediate',
          resources: ['https://postgresql.org']
        }
      ]
    };
    
    handleImportRoadmap(backendRoadmap);
  };

  return (
    <div className="roadmap-importer">
      <h3>🚀 Импорт дорожных карт</h3>
      
      <div className="import-actions">
        <button 
          onClick={handleFrontendImport}
          disabled={importing}
          className="import-button"
        >
          {importing ? 'Импорт...' : 'Frontend Roadmap'}
        </button>
        
        <button 
          onClick={handleBackendImport}
          disabled={importing}
          className="import-button"
        >
          {importing ? 'Импорт...' : 'Backend Roadmap'}
        </button>
      </div>

      {importStatus && (
        <div className={`import-status ${importStatus.includes('Ошибка') ? 'error' : 'success'}`}>
          {importStatus}
        </div>
      )}
    </div>
  );
}

export default RoadmapImporter;