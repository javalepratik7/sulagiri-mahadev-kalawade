import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  Select,
  MenuItem,
} from '@mui/material';
import { useTranslation } from 'react-i18next';

const PublicLayout = ({ children }) => {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const links = [
    { to: '/', label: t('publicHome') },
    { to: '/search', label: t('search') },
    { to: '/gallery', label: t('gallery') },
    { to: '/events', label: t('events') },
    { to: '/contact', label: t('contact') },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(180deg, #FFF5E6 0%, #F5F5F5 35%, #F5F5F5 100%)' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ background: 'linear-gradient(90deg, #FF9933 0%, #E67E22 100%)' }}
      >
        <Toolbar sx={{ gap: 1, flexWrap: 'wrap' }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: 'flex', alignItems: 'center', mr: 2, textDecoration: 'none' }}
          >
            <Box
              component="img"
              src="/Images/MahaDev Kalawade665.png"
              alt="SULAGIRI MahaDev Kalawade"
              sx={{ height: 48, width: 'auto', display: 'block' }}
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', flexGrow: 1 }}>
            {links.map((l) => (
              <Button
                key={l.to}
                color="inherit"
                component={RouterLink}
                to={l.to}
                sx={{ fontWeight: location.pathname === l.to ? 800 : 500 }}
              >
                {l.label}
              </Button>
            ))}
          </Box>
          <Select
            size="small"
            value={i18n.language.startsWith('mr') ? 'mr' : 'en'}
            onChange={(e) => {
              i18n.changeLanguage(e.target.value);
              localStorage.setItem('lang', e.target.value);
            }}
            sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', '.MuiOutlinedInput-notchedOutline': { border: 0 }, mr: 1 }}
          >
            <MenuItem value="en">EN</MenuItem>
            <MenuItem value="mr">मर</MenuItem>
          </Select>
          <Button variant="contained" color="warning" component={RouterLink} to="/login" sx={{ color: '#333' }}>
            {t('login')}
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {children}
      </Container>
      <Box component="footer" sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
        <Typography variant="body2">{t('vision')}</Typography>
      </Box>
    </Box>
  );
};

export default PublicLayout;
