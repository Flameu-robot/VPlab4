import { createTheme } from '@mui/material/styles';
import { ThemeOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    status: {
      danger: string;
    };
    gradient?: {
      primaryStart: string;
      primaryEnd: string;
    };
  }
  interface ThemeOptions {
    status?: {
      danger?: string;
    };
    gradient?: {
      primaryStart?: string;
      primaryEnd?: string;
    };
  }
}

export const themeOptions: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary: { main: '#8a2be2' },
    secondary: { main: '#f48fb1' },
    error: { main: '#ef5350' },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0bec5',
    },
  },
  status: {
    danger: '#ef5350',
  },
  gradient: {
    primaryStart: '#4b0082',
    primaryEnd: '#8a2be2',
  },
};

export const theme = createTheme(themeOptions);