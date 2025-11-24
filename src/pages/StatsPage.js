// src/pages/StatsPage.js
import React from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  LinearProgress,
  Card,
  CardContent,
} from '@mui/material'; // Убираем Paper
import {
  PieChart as PieChartIcon,
  TrendingUp as TrendingIcon,
  Category as CategoryIcon,
  School as StudyIcon,
} from '@mui/icons-material';
import { useTechnologies } from '../context/TechnologiesContext';

function StatsPage() {
  const { technologies } = useTechnologies();

  const studiedCount = technologies.filter(tech => tech.isStudied).length;
  const totalCount = technologies.length;
  const progressPercentage = totalCount > 0 ? Math.round((studiedCount / totalCount) * 100) : 0;

  // Статистика по категориям
  const categoryStats = technologies.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = { total: 0, studied: 0, color: getCategoryColor(tech.category) };
    }
    acc[tech.category].total++;
    if (tech.isStudied) {
      acc[tech.category].studied++;
    }
    return acc;
  }, {});

  // Статистика по сложности
  const difficultyStats = technologies.reduce((acc, tech) => {
    if (!acc[tech.difficulty]) {
      acc[tech.difficulty] = { total: 0, studied: 0, color: getDifficultyColor(tech.difficulty) };
    }
    acc[tech.difficulty].total++;
    if (tech.isStudied) {
      acc[tech.difficulty].studied++;
    }
    return acc;
  }, {});

  function getCategoryColor(category) {
    const colors = {
      frontend: '#667eea',
      backend: '#764ba2',
      language: '#48bb78',
      database: '#ed8936',
      devops: '#f56565',
    };
    return colors[category] || '#718096';
  }

  function getDifficultyColor(difficulty) {
    const colors = {
      beginner: '#48bb78',
      intermediate: '#ed8936',
      advanced: '#f56565',
    };
    return colors[difficulty] || '#718096';
  }

  const StatCard = ({ icon, title, value, subtitle, color = 'primary' }) => (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardContent sx={{ textAlign: 'center', p: 3 }}>
        <Box sx={{ color: `${color}.main`, mb: 2 }}>
          {icon}
        </Box>
        <Typography variant="h4" component="div" color={`${color}.main`} fontWeight="700">
          {value}
        </Typography>
        <Typography variant="h6" component="div" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );

  const ProgressItem = ({ label, studied, total, color }) => {
    const percent = total > 0 ? Math.round((studied / total) * 100) : 0;
    
    return (
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="body1" fontWeight="600">
            {label}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {studied}/{total} ({percent}%)
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={percent}
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              borderRadius: 4,
              backgroundColor: color,
            },
          }}
        />
      </Box>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h4" gutterBottom fontWeight="700" sx={{ mb: 4 }}>
        📊 Статистика изучения
      </Typography>

      {/* Основная статистика */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <StatCard
            icon={<StudyIcon sx={{ fontSize: 40 }} />}
            title="Изучено"
            value={studiedCount}
            subtitle="технологий"
            color="success"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            icon={<CategoryIcon sx={{ fontSize: 40 }} />}
            title="Всего"
            value={totalCount}
            subtitle="технологий в трекере"
            color="primary"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            icon={<TrendingIcon sx={{ fontSize: 40 }} />}
            title="Прогресс"
            value={`${progressPercentage}%`}
            subtitle="общего изучения"
            color="secondary"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Прогресс по категориям */}
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CategoryIcon color="primary" />
                Прогресс по категориям
              </Typography>
              {Object.entries(categoryStats).map(([category, stats]) => (
                <ProgressItem
                  key={category}
                  label={category.charAt(0).toUpperCase() + category.slice(1)}
                  studied={stats.studied}
                  total={stats.total}
                  color={stats.color}
                />
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Прогресс по сложности */}
        <Grid item xs={12} md={6}>
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PieChartIcon color="secondary" />
                Прогресс по сложности
              </Typography>
              {Object.entries(difficultyStats).map(([difficulty, stats]) => (
                <ProgressItem
                  key={difficulty}
                  label={difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  studied={stats.studied}
                  total={stats.total}
                  color={stats.color}
                />
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Общий прогресс */}
      <Card elevation={2} sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="600">
            📈 Общий прогресс изучения
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <LinearProgress
              variant="determinate"
              value={progressPercentage}
              sx={{
                flexGrow: 1,
                height: 16,
                borderRadius: 8,
                backgroundColor: 'grey.200',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 8,
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                },
              }}
            />
            <Typography variant="h6" color="primary.main" fontWeight="700" minWidth={60}>
              {progressPercentage}%
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            Вы изучили {studiedCount} из {totalCount} технологий. 
            {studiedCount === totalCount && totalCount > 0 
              ? ' Поздравляем! Вы изучили все технологии! 🎉'
              : ' Продолжайте в том же духе! 💪'
            }
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}

export default StatsPage;