import { useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Button,
  useMediaQuery,
  Select,
  MenuItem,
  Alert,
  Snackbar,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PaymentsIcon from '@mui/icons-material/Payments';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ConstructionIcon from '@mui/icons-material/Construction';
import EventIcon from '@mui/icons-material/Event';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SettingsIcon from '@mui/icons-material/Settings';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

const drawerWidth = 260;

const AdminLayout = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { user, logout, showTimeoutWarning, resetInactivityTimer, isSuperAdmin } = useAuth();

  const nav = [
    { to: '/admin', label: t('dashboard'), icon: <DashboardIcon />, roles: ['super_admin', 'admin', 'treasurer'] },
    { to: '/admin/donations', label: t('donations'), icon: <VolunteerActivismIcon />, roles: ['super_admin', 'admin', 'treasurer'] },
    { to: '/admin/donors', label: t('donors'), icon: <PeopleIcon />, roles: ['super_admin', 'admin', 'treasurer'] },
    { to: '/admin/receipts', label: t('receipts'), icon: <ReceiptLongIcon />, roles: ['super_admin', 'admin', 'treasurer'] },
    { to: '/admin/expenses', label: t('expenses'), icon: <PaymentsIcon />, roles: ['super_admin', 'admin', 'treasurer'] },
    { to: '/admin/reports', label: t('reports'), icon: <AssessmentIcon />, roles: ['super_admin', 'admin', 'treasurer'] },
    { to: '/admin/progress', label: t('progress'), icon: <ConstructionIcon />, roles: ['super_admin', 'admin'] },
    { to: '/admin/events', label: t('events'), icon: <EventIcon />, roles: ['super_admin', 'admin'] },
    { to: '/admin/gallery', label: t('gallery'), icon: <PhotoLibraryIcon />, roles: ['super_admin', 'admin'] },
    { to: '/admin/admins', label: t('admins'), icon: <AdminPanelSettingsIcon />, roles: ['super_admin'] },
    { to: '/admin/settings', label: t('settings'), icon: <SettingsIcon />, roles: ['super_admin', 'admin'] },
  ].filter((item) => item.roles.includes(user?.role));

  const drawer = (
    <Box sx={{ height: '100%', background: 'linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 40%)' }}>
      <Toolbar>
        <Typography variant="h6" color="primary" fontWeight={800}>
          {t('brand')}
        </Typography>
      </Toolbar>
      <List>
        {nav.map((item) => (
          <ListItemButton
            key={item.to}
            component={RouterLink}
            to={item.to}
            selected={location.pathname === item.to}
            onClick={() => setOpen(false)}
          >
            <ListItemIcon sx={{ color: 'primary.main' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
          background: 'linear-gradient(90deg, #FF9933 0%, #FFB347 100%)',
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton color="inherit" edge="start" onClick={() => setOpen(true)} sx={{ mr: 1 }}>
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            {user?.name} ({user?.role})
          </Typography>
          <Select
            size="small"
            value={i18n.language.startsWith('mr') ? 'mr' : 'en'}
            onChange={(e) => {
              i18n.changeLanguage(e.target.value);
              localStorage.setItem('lang', e.target.value);
            }}
            sx={{ mr: 2, bgcolor: 'rgba(255,255,255,0.2)', color: 'white', '.MuiOutlinedInput-notchedOutline': { border: 0 } }}
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="mr">मराठी</MenuItem>
          </Select>
          <Button color="inherit" onClick={() => navigate('/')}>
            Public
          </Button>
          <Button color="inherit" onClick={logout}>
            {t('logout')}
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? open : true}
        onClose={() => setOpen(false)}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        {drawer}
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, width: '100%' }}>
        <Toolbar />
        {children}
      </Box>

      <Snackbar open={showTimeoutWarning} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert
          severity="warning"
          action={
            <Button color="inherit" size="small" onClick={resetInactivityTimer}>
              Stay logged in
            </Button>
          }
        >
          Session will expire in 5 minutes due to inactivity.
        </Alert>
      </Snackbar>
      {/* silence unused */}
      {isSuperAdmin ? null : null}
    </Box>
  );
};

export default AdminLayout;
