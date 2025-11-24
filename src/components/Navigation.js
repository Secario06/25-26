// src/components/Navigation.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from '@mui/material'; // Убираем useTheme
import {
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon,
} from '@mui/icons-material';
import { useApp } from '../context/AppContext';

function Navigation() {
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useApp();
  // Убираем неиспользуемую переменную theme

  return (
    <AppBar position="static" elevation={2}>
      <Toolbar>
        <Typography 
          variant="h6" 
          component={Link}
          to="/"
          sx={{ 
            flexGrow: 1, 
            textDecoration: 'none',
            color: 'inherit',
            fontWeight: 700,
          }}
        >
          🚀 Трекер технологий
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{ 
              fontWeight: location.pathname === '/' ? 700 : 400,
              background: location.pathname === '/' ? 'rgba(255,255,255,0.1)' : 'transparent',
            }}
          >
            🏠 Главная
          </Button>
          
          <Button
            color="inherit"
            component={Link}
            to="/stats"
            sx={{ 
              fontWeight: location.pathname === '/stats' ? 700 : 400,
              background: location.pathname === '/stats' ? 'rgba(255,255,255,0.1)' : 'transparent',
            }}
          >
            📊 Статистика
          </Button>
          
          <Button
            color="inherit"
            component={Link}
            to="/settings"
            sx={{ 
              fontWeight: location.pathname === '/settings' ? 700 : 400,
              background: location.pathname === '/settings' ? 'rgba(255,255,255,0.1)' : 'transparent',
            }}
          >
            ⚙️ Настройки
          </Button>

          <IconButton
            color="inherit"
            onClick={toggleTheme}
            aria-label="Переключить тему"
            sx={{ ml: 1 }}
          >
            {isDarkMode ? <LightIcon /> : <DarkIcon />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navigation;