// src/components/ProgressHeader.js
import React from 'react';
import {
  Paper,
  Grid,
  Box,
  Typography,
  LinearProgress,
} from '@mui/material';
import {
  School as StudyIcon,
  LibraryBooks as TotalIcon,
  TrendingUp as ProgressIcon,
} from '@mui/icons-material';

const ProgressHeader = ({ total, studied }) => {
  const progressPercentage = total > 0 ? Math.round((studied / total) * 100) : 0;

  const StatCard = ({ icon, value, label, color = 'primary' }) => (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        border: '1px solid',
        borderColor: 'grey.200',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
        {icon}
      </Box>
      <Typography variant="h4" component="div" color={`${color}.main`} fontWeight="700">
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" fontWeight="600">
        {label}
      </Typography>
    </Paper>
  );

  return (
    <Box sx={{ mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard
            icon={<TotalIcon sx={{ fontSize: 40, color: 'primary.main' }} />}
            value={total}
            label="Всего технологий"
            color="primary"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            icon={<StudyIcon sx={{ fontSize: 40, color: 'success.main' }} />}
            value={studied}
            label="Изучено"
            color="success"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            icon={<ProgressIcon sx={{ fontSize: 40, color: 'secondary.main' }} />}
            value={`${progressPercentage}%`}
            label="Общий прогресс"
            color="secondary"
          />
        </Grid>
      </Grid>

      {/* Прогресс бар */}
      <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight="600">
            Ваш общий прогресс
          </Typography>
          <Typography variant="h6" color="primary.main" fontWeight="700">
            {progressPercentage}%
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={progressPercentage}
          sx={{
            height: 12,
            borderRadius: 6,
            backgroundColor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              borderRadius: 6,
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
            },
          }}
        />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {studied} из {total} технологий изучено
        </Typography>
      </Paper>
    </Box>
  );
};

export default ProgressHeader;