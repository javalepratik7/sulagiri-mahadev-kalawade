import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#FF9933', contrastText: '#fff' },
    secondary: { main: '#FFFFFF' },
    warning: { main: '#FFD700' },
    background: { default: '#F5F5F5', paper: '#FFFFFF' },
    text: { primary: '#333333' },
  },
  typography: {
    fontFamily: '"Noto Sans", "Noto Sans Devanagari", "Segoe UI", sans-serif',
    h1: { fontSize: 32, fontWeight: 700 },
    h2: { fontSize: 24, fontWeight: 700 },
    h3: { fontSize: 18, fontWeight: 600 },
    body1: { fontSize: 16 },
    body2: { fontSize: 14 },
    caption: { fontSize: 12 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600 },
      },
    },
  },
});

export default theme;
