// src/components/MuiTechnologyCard.js
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
  Menu,
  MenuItem,
  LinearProgress,
  Collapse,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  School as StudyIcon,
  Schedule as DeadlineIcon,
  Link as LinkIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import ResourceLoader from './ResourceLoader';

function MuiTechnologyCard({ technology, onEdit, onDelete, onStatusChange }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const { showNotification } = useApp();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    onEdit(technology);
    handleMenuClose();
  };

  const handleDelete = () => {
    if (window.confirm(`Удалить технологию "${technology.title}"?`)) {
      onDelete(technology.id);
      showNotification(`Технология "${technology.title}" удалена`, 'success');
    }
    handleMenuClose();
  };

  const handleStatusToggle = () => {
    const newStatus = !technology.isStudied;
    onStatusChange(technology.id, newStatus);
    showNotification(
      `Технология "${technology.title}" ${newStatus ? 'изучена' : 'в процессе изучения'}`,
      'success'
    );
  };

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'success';
      case 'intermediate': return 'warning';
      case 'advanced': return 'error';
      default: return 'default';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      frontend: 'primary',
      backend: 'secondary',
      language: 'success',
      database: 'info',
      devops: 'warning',
    };
    return colors[category] || 'default';
  };

  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: technology.isStudied ? '2px solid' : 'none',
        borderColor: technology.isStudied ? 'success.main' : 'transparent',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography 
            variant="h6" 
            component="h3" 
            sx={{ 
              fontWeight: 700,
              fontSize: '1.1rem',
              lineHeight: 1.3,
              color: 'text.primary',
              fontFamily: '"Inter", "SF Pro Display", -apple-system, sans-serif',
            }}
          >
            {technology.title}
          </Typography>
          <IconButton
            size="small"
            onClick={handleMenuOpen}
            aria-label="Действия"
            sx={{ 
              color: 'text.secondary',
              '&:hover': {
                color: 'text.primary',
                backgroundColor: 'action.hover',
              }
            }}
          >
            <MoreIcon />
          </IconButton>
        </Box>

        <Typography 
          variant="body2" 
          sx={{ 
            mb: 2,
            color: 'text.secondary',
            lineHeight: 1.5,
            fontSize: '0.9rem',
            fontFamily: '"Inter", -apple-system, sans-serif',
            fontWeight: 400,
          }}
        >
          {technology.description}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
          <Chip
            label={technology.category}
            size="small"
            color={getCategoryColor(technology.category)}
            variant="outlined"
            sx={{ 
              fontWeight: 600,
              fontSize: '0.75rem',
              fontFamily: '"Inter", sans-serif',
            }}
          />
          <Chip
            label={technology.difficulty}
            size="small"
            color={getDifficultyColor(technology.difficulty)}
            sx={{ 
              fontWeight: 600,
              fontSize: '0.75rem',
              fontFamily: '"Inter", sans-serif',
            }}
          />
        </Box>

        {technology.deadline && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <DeadlineIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'text.secondary',
                fontWeight: 500,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              {new Date(technology.deadline).toLocaleDateString()}
            </Typography>
          </Box>
        )}

        {technology.notes && (
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'text.secondary',
              fontStyle: 'italic',
              lineHeight: 1.4,
              fontFamily: '"Inter", sans-serif',
              display: 'block',
              mt: 1,
            }}
          >
            {technology.notes}
          </Typography>
        )}

        {/* Ресурсы для изучения */}
        {(technology.resources && technology.resources.length > 0) && (
          <Box sx={{ mt: 2 }}>
            <Button
              size="small"
              startIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              onClick={toggleExpand}
              sx={{ 
                mb: 1,
                fontWeight: 600,
                fontSize: '0.8rem',
                fontFamily: '"Inter", sans-serif',
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'primary.light',
                  color: 'primary.contrastText',
                }
              }}
            >
              Ресурсы для изучения ({technology.resources.length})
            </Button>
            
            <Collapse in={expanded}>
              <List dense sx={{ py: 0 }}>
                {technology.resources.map((resource, index) => (
                  <ListItem 
                    key={index} 
                    sx={{ 
                      px: 0, 
                      py: 0.5,
                      '&:hover': {
                        backgroundColor: 'action.hover',
                        borderRadius: 1,
                      }
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <LinkIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography 
                          variant="caption" 
                          sx={{ 
                            wordBreak: 'break-all',
                            fontSize: '0.8rem',
                            fontFamily: '"SF Mono", "Monaco", "Consolas", monospace',
                            fontWeight: 400,
                            lineHeight: 1.4,
                            '& a': {
                              color: 'primary.main',
                              textDecoration: 'none',
                              transition: 'color 0.2s ease',
                              fontWeight: 500,
                              '&:hover': {
                                color: 'primary.dark',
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
      </CardContent>

      <CardActions sx={{ pt: 0, justifyContent: 'space-between', flexDirection: 'column', alignItems: 'stretch' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Button
            size="small"
            startIcon={<StudyIcon />}
            onClick={handleStatusToggle}
            color={technology.isStudied ? 'success' : 'primary'}
            variant={technology.isStudied ? 'contained' : 'outlined'}
            sx={{ 
              fontWeight: 600,
              fontSize: '0.8rem',
              fontFamily: '"Inter", sans-serif',
              minWidth: 'auto',
              px: 2,
            }}
          >
            {technology.isStudied ? 'Изучено' : 'Изучить'}
          </Button>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <LinearProgress
              variant="determinate"
              value={technology.isStudied ? 100 : 0}
              sx={{ 
                width: 60, 
                mr: 1,
                borderRadius: 2,
                height: 6,
              }}
              color={technology.isStudied ? 'success' : 'primary'}
            />
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'text.secondary',
                fontWeight: 600,
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.75rem',
                minWidth: 35,
              }}
            >
              {technology.isStudied ? '100%' : '0%'}
            </Typography>
          </Box>
        </Box>

        {/* Компонент загрузки дополнительных ресурсов */}
        <ResourceLoader technology={technology} />
      </CardActions>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          }
        }}
      >
        <MenuItem onClick={handleEdit} sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500 }}>
          <EditIcon sx={{ mr: 1.5, fontSize: 20 }} />
          Редактировать
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main', fontFamily: '"Inter", sans-serif', fontWeight: 500 }}>
          <DeleteIcon sx={{ mr: 1.5, fontSize: 20 }} />
          Удалить
        </MenuItem>
      </Menu>
    </Card>
  );
}

export default MuiTechnologyCard;