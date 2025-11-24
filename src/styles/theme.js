// src/styles/theme.js
import { createTheme } from '@mui/material/styles';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#667eea',
      light: '#a3bffa',
      dark: '#5a6fd8',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#764ba2',
      light: '#9f7aea',
      dark: '#553c9a',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#2d3748',
      secondary: '#4a5568',
    },
    success: {
      main: '#48bb78',
      light: '#9ae6b4',
      dark: '#38a169',
    },
    warning: {
      main: '#ed8936',
    },
    error: {
      main: '#f56565',
    },
    grey: {
      50: '#f7fafc',
      100: '#edf2f7',
      200: '#e2e8f0',
      300: '#cbd5e0',
      400: '#a0aec0',
      500: '#718096',
      600: '#4a5568',
      700: '#2d3748',
      800: '#1a202c',
      900: '#171923',
    },
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '3rem',
      lineHeight: 1.1,
      color: '#2d3748',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      color: '#2d3748',
    },
    h3: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
      color: '#2d3748',
    },
    h4: {
      fontWeight: 700,
      fontSize: '1.75rem',
      lineHeight: 1.3,
      color: '#2d3748',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      color: '#2d3748',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
      color: '#2d3748',
    },
    subtitle1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      fontWeight: 500,
      color: '#4a5568',
    },
    subtitle2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 500,
      color: '#4a5568',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      fontWeight: 400,
      color: '#4a5568',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 400,
      color: '#718096',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      fontSize: '0.875rem',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 400,
      color: '#718096',
    },
    overline: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 600,
      textTransform: 'uppercase',
      color: '#718096',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid #e2e8f0',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '8px 16px',
          fontFamily: '"Inter", sans-serif',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#ffffff',
            fontFamily: '"Inter", sans-serif',
          },
          '& .MuiInputLabel-root': {
            fontFamily: '"Inter", sans-serif',
            fontWeight: 500,
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: '"Inter", sans-serif',
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#667eea',
      light: '#a3bffa',
      dark: '#5a6fd8',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#764ba2',
      light: '#9f7aea',
      dark: '#553c9a',
      contrastText: '#ffffff',
    },
    background: {
      default: '#0f1419',
      paper: '#1a202c',
    },
    text: {
      primary: '#e2e8f0',
      secondary: '#a0aec0',
      disabled: '#718096',
    },
    success: {
      main: '#68d391',
      light: '#9ae6b4',
      dark: '#48bb78',
    },
    warning: {
      main: '#f6ad55',
    },
    error: {
      main: '#fc8181',
    },
    grey: {
      50: '#0f1419',
      100: '#1a202c',
      200: '#2d3748',
      300: '#4a5568',
      400: '#718096',
      500: '#a0aec0',
      600: '#cbd5e0',
      700: '#e2e8f0',
      800: '#edf2f7',
      900: '#f7fafc',
    },
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '3rem',
      lineHeight: 1.1,
      color: '#e2e8f0',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      color: '#e2e8f0',
    },
    h3: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
      color: '#e2e8f0',
    },
    h4: {
      fontWeight: 700,
      fontSize: '1.75rem',
      lineHeight: 1.3,
      color: '#e2e8f0',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      color: '#e2e8f0',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
      color: '#e2e8f0',
    },
    subtitle1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      fontWeight: 500,
      color: '#cbd5e0',
    },
    subtitle2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 500,
      color: '#cbd5e0',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      fontWeight: 400,
      color: '#cbd5e0',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 400,
      color: '#a0aec0',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      fontSize: '0.875rem',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 400,
      color: '#a0aec0',
    },
    overline: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 600,
      textTransform: 'uppercase',
      color: '#a0aec0',
    },
  },
  shape: {
    borderRadius: 12,
  },
  cssVariables: {
    cssVarPrefix: 'mui',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a202c',
          backgroundImage: 'none',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          border: '1px solid #2d3748',
          transition: 'all 0.3s ease',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
          '&:hover': {
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a202c',
          backgroundImage: 'none',
          border: '1px solid #2d3748',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
        },
        elevation0: {
          boxShadow: 'none',
        },
        elevation1: {
          boxShadow: 'var(--Paper-shadow, 0px 2px 1px -1px rgba(0,0,0,0.4),0px 1px 1px 0px rgba(0,0,0,0.28),0px 1px 3px 0px rgba(0,0,0,0.24))',
        },
        elevation2: {
          boxShadow: 'var(--Paper-shadow, 0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24))',
        },
        elevation3: {
          boxShadow: 'var(--Paper-shadow, 0px 3px 3px -2px rgba(0,0,0,0.4),0px 3px 4px 0px rgba(0,0,0,0.28),0px 1px 8px 0px rgba(0,0,0,0.24))',
        },
        elevation4: {
          boxShadow: 'var(--Paper-shadow, 0px 2px 4px -1px rgba(0,0,0,0.4),0px 4px 5px 0px rgba(0,0,0,0.28),0px 1px 10px 0px rgba(0,0,0,0.24))',
        },
        elevation5: {
          boxShadow: 'var(--Paper-shadow, 0px 3px 5px -1px rgba(0,0,0,0.4),0px 5px 8px 0px rgba(0,0,0,0.28),0px 1px 14px 0px rgba(0,0,0,0.24))',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '8px 16px',
          fontFamily: '"Inter", sans-serif',
          transition: 'all 0.2s ease',
        },
        contained: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#ffffff',
          '&:hover': {
            background: 'linear-gradient(135deg, #5a6fd8 0%, #553c9a 100%)',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderColor: '#4a5568',
          color: '#a0aec0',
          '&:hover': {
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
          },
        },
        text: {
          color: '#a0aec0',
          '&:hover': {
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            color: '#667eea',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
          background: 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)',
          borderBottom: '1px solid #2d3748',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#2d3748',
            fontFamily: '"Inter", sans-serif',
            color: '#e2e8f0',
            '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
            '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
            '& fieldset': {
              borderColor: '#4a5568',
              transition: 'border-color 0.2s ease',
            },
            '&:hover fieldset': {
              borderColor: '#667eea',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#667eea',
              borderWidth: '2px',
            },
            '& input::placeholder': {
              color: '#718096',
              opacity: 1,
            },
            '&.Mui-focused': {
              backgroundColor: '#2d3748',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#a0aec0',
            fontFamily: '"Inter", sans-serif',
            fontWeight: 500,
            '&.Mui-focused': {
              color: '#667eea',
            },
          },
          '& .MuiFormHelperText-root': {
            color: '#718096',
            fontFamily: '"Inter", sans-serif',
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          backgroundColor: '#2d3748',
          color: '#e2e8f0',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
          '&.Mui-focused': {
            backgroundColor: '#2d3748',
          },
          '&:hover': {
            backgroundColor: '#2d3748',
          },
        },
        input: {
          color: '#e2e8f0',
          '&::placeholder': {
            color: '#718096',
            opacity: 1,
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          backgroundColor: '#2d3748',
          fontFamily: '"Inter", sans-serif',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#4a5568',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#667eea',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#667eea',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontFamily: '"Inter", sans-serif',
          '&.MuiChip-filled': {
            backgroundColor: '#2d3748',
            color: '#cbd5e0',
          },
          '&.MuiChip-outlined': {
            borderColor: '#4a5568',
            color: '#a0aec0',
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: '"Inter", sans-serif',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: '#2d3748',
          backgroundColor: '#2d3748',
        },
      },
    },
    MuiList: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a202c',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
          '& .MuiListItem-root': {
            '&:hover': {
              backgroundColor: '#2d3748',
            },
            '&.Mui-selected': {
              backgroundColor: '#2d3748',
              '&:hover': {
                backgroundColor: '#4a5568',
              },
            },
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          backgroundColor: '#2d3748',
          borderRadius: 4,
          height: 8,
        },
        bar: {
          backgroundColor: '#667eea',
          borderRadius: 4,
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: '#667eea',
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a202c',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
          '&:last-child': {
            paddingBottom: 16,
          },
        },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a202c',
          borderBottom: '1px solid #2d3748',
          '--Paper-shadow': '0px 3px 1px -2px rgba(0,0,0,0.4),0px 2px 2px 0px rgba(0,0,0,0.28),0px 1px 5px 0px rgba(0,0,0,0.24)',
          '--Paper-overlay': 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))',
        },
        title: {
          color: '#e2e8f0',
          fontWeight: 600,
        },
        subheader: {
          color: '#a0aec0',
        },
      },
    },
  },
});