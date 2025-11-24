// src/components/ResourceLoader.js
import { useState } from 'react';
import {
  Button,
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Collapse,
} from '@mui/material';
import {
  Link as LinkIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Book as BookIcon,
} from '@mui/icons-material';
import { useApp } from '../context/AppContext';

function ResourceLoader({ technology }) {
  const [loading, setLoading] = useState(false);
  const [additionalResources, setAdditionalResources] = useState([]);
  const [expanded, setExpanded] = useState(false);
  const { showNotification } = useApp();

  const fetchAdditionalResources = async () => {
    try {
      setLoading(true);
      
      // Имитация запроса к API для получения дополнительных ресурсов
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock данные дополнительных ресурсов
      const mockResources = {
        'React': [
          'https://reactpatterns.com/',
          'https://github.com/enaqx/awesome-react',
          'https://react-bootstrap.github.io/',
          'https://reactjs.org/tutorial/tutorial.html'
        ],
        'Node.js': [
          'https://nodejs.org/en/docs/guides/',
          'https://github.com/sindresorhus/awesome-nodejs',
          'https://nodejsdev.ru/',
          'https://nodeschool.io/'
        ],
        'TypeScript': [
          'https://www.typescriptlang.org/docs/handbook/',
          'https://github.com/dzharii/awesome-typescript',
          'https://typescript-course.org/',
          'https://www.typescriptlang.org/cheatsheets'
        ],
        'Python': [
          'https://docs.python.org/3/tutorial/',
          'https://github.com/vinta/awesome-python',
          'https://realpython.com/',
          'https://www.learnpython.org/'
        ],
        'Docker': [
          'https://docs.docker.com/get-started/',
          'https://github.com/veggiemonk/awesome-docker',
          'https://docker-curriculum.com/',
          'https://training.play-with-docker.com/'
        ],
        'MongoDB': [
          'https://university.mongodb.com/',
          'https://github.com/ramnes/awesome-mongodb',
          'https://www.mongodb.com/docs/manual/tutorial/',
          'https://mongodb.prakticum.com/'
        ],
        'default': [
          'https://developer.mozilla.org/',
          'https://stackoverflow.com/',
          'https://github.com/',
          'https://www.freecodecamp.org/'
        ]
      };
      
      const resources = mockResources[technology.title] || mockResources.default;
      setAdditionalResources(resources);
      showNotification(`Загружено ${resources.length} дополнительных ресурсов для ${technology.title}`, 'success');
      
    } catch (err) {
      console.error('Ошибка загрузки ресурсов:', err);
      showNotification('Ошибка при загрузке дополнительных ресурсов', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <Box sx={{ mt: 1 }}>
      <Button
        onClick={fetchAdditionalResources}
        disabled={loading}
        size="small"
        variant="outlined"
        fullWidth
        startIcon={loading ? <CircularProgress size={16} /> : <BookIcon />}
        sx={{ 
          justifyContent: 'flex-start',
          fontSize: '0.75rem',
          py: 0.75,
          fontWeight: 600,
          fontFamily: '"Inter", sans-serif',
          borderRadius: 1.5,
          borderColor: 'primary.light',
          color: 'primary.main',
          '&:hover': {
            backgroundColor: 'primary.light',
            borderColor: 'primary.main',
            color: 'primary.contrastText',
          },
          '&:disabled': {
            color: 'text.disabled',
            borderColor: 'action.disabled',
          }
        }}
      >
        {loading ? 'Загрузка...' : '📚 Дополнительные ресурсы'}
      </Button>
      
      {additionalResources.length > 0 && (
        <Box sx={{ mt: 1.5 }}>
          <Button
            size="small"
            onClick={toggleExpand}
            startIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            sx={{ 
              fontSize: '0.7rem',
              color: 'text.secondary',
              minWidth: 'auto',
              px: 1.5,
              py: 0.5,
              fontWeight: 600,
              fontFamily: '"Inter", sans-serif',
              '&:hover': {
                color: 'text.primary',
                backgroundColor: 'action.hover',
              }
            }}
          >
            {expanded ? 'Скрыть' : 'Показать'} ({additionalResources.length})
          </Button>
          
          <Collapse in={expanded}>
            <List 
              dense 
              sx={{ 
                py: 0.5, 
                maxHeight: 150, 
                overflow: 'auto',
                '&::-webkit-scrollbar': {
                  width: 6,
                },
                '&::-webkit-scrollbar-track': {
                  backgroundColor: 'grey.100',
                  borderRadius: 3,
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: 'grey.400',
                  borderRadius: 3,
                },
              }}
            >
              {additionalResources.map((resource, index) => (
                <ListItem 
                  key={index} 
                  sx={{ 
                    px: 1, 
                    py: 0.5,
                    borderRadius: 1,
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <LinkIcon sx={{ fontSize: 14, color: 'success.main' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          wordBreak: 'break-all',
                          fontSize: '0.75rem',
                          fontFamily: '"SF Mono", "Monaco", "Consolas", monospace',
                          fontWeight: 400,
                          lineHeight: 1.4,
                          color: 'text.primary',
                          '& a': {
                            color: 'success.main',
                            textDecoration: 'none',
                            transition: 'all 0.2s ease',
                            fontWeight: 500,
                            '&:hover': {
                              color: 'success.dark',
                              textDecoration: 'underline',
                            }
                          }
                        }}
                      >
                        <a 
                          href={resource} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {resource}
                        </a>
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Collapse>
        </Box>
      )}
    </Box>
  );
}

export default ResourceLoader;