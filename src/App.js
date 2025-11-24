// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { TechnologiesProvider } from './context/TechnologiesContext';
import { AppProvider, useApp } from './context/AppContext';
import { lightTheme, darkTheme } from './styles/theme';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import StatsPage from './pages/StatsPage';
import SettingsPage from './pages/SettingsPage';

// Обертка для использования темы - ДОЛЖНА БЫТЬ ВНУТРИ AppProvider
function ThemedApp() {
  const { isDarkMode } = useApp();
  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="app">
          <Navigation />
          
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <AppProvider>
      <TechnologiesProvider>
        <ThemedApp />
      </TechnologiesProvider>
    </AppProvider>
  );
}

export default App;