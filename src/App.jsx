import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { SnackbarProvider } from 'notistack';
import theme from './theme/theme';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';
import PublicLayout from './components/PublicLayout';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Donations from './pages/admin/Donations';
import Donors from './pages/admin/Donors';
import Expenses from './pages/admin/Expenses';
import Receipts from './pages/admin/Receipts';
import Reports from './pages/admin/Reports';
import ProgressPage from './pages/admin/Progress';
import Events from './pages/admin/Events';
import GalleryAdmin from './pages/admin/Gallery';
import Admins from './pages/admin/Admins';
import Settings from './pages/admin/Settings';
import Home from './pages/public/Home';
import SearchDonations from './pages/public/SearchDonations';
import PublicGallery from './pages/public/PublicGallery';
import PublicEvents from './pages/public/PublicEvents';
import Contact from './pages/public/Contact';
import VerifyReceipt from './pages/public/VerifyReceipt';
import './i18n';

const AdminPage = ({ children }) => <AdminLayout>{children}</AdminLayout>;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider maxSnack={3} autoHideDuration={3000}>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route element={<ProtectedRoute roles={['super_admin', 'admin', 'treasurer']} />}>
                <Route path="/admin" element={<AdminPage><Dashboard /></AdminPage>} />
                <Route path="/admin/donations" element={<AdminPage><Donations /></AdminPage>} />
                <Route path="/admin/donors" element={<AdminPage><Donors /></AdminPage>} />
                <Route path="/admin/expenses" element={<AdminPage><Expenses /></AdminPage>} />
                <Route path="/admin/receipts" element={<AdminPage><Receipts /></AdminPage>} />
                <Route path="/admin/reports" element={<AdminPage><Reports /></AdminPage>} />
              </Route>

              <Route element={<ProtectedRoute roles={['super_admin', 'admin']} />}>
                <Route path="/admin/progress" element={<AdminPage><ProgressPage /></AdminPage>} />
                <Route path="/admin/events" element={<AdminPage><Events /></AdminPage>} />
                <Route path="/admin/gallery" element={<AdminPage><GalleryAdmin /></AdminPage>} />
                <Route path="/admin/settings" element={<AdminPage><Settings /></AdminPage>} />
              </Route>

              <Route element={<ProtectedRoute roles={['super_admin']} />}>
                <Route path="/admin/admins" element={<AdminPage><Admins /></AdminPage>} />
              </Route>

              <Route
                path="/"
                element={
                  <PublicLayout>
                    <Home />
                  </PublicLayout>
                }
              />
              <Route
                path="/search"
                element={
                  <PublicLayout>
                    <SearchDonations />
                  </PublicLayout>
                }
              />
              <Route
                path="/gallery"
                element={
                  <PublicLayout>
                    <PublicGallery />
                  </PublicLayout>
                }
              />
              <Route
                path="/events"
                element={
                  <PublicLayout>
                    <PublicEvents />
                  </PublicLayout>
                }
              />
              <Route
                path="/contact"
                element={
                  <PublicLayout>
                    <Contact />
                  </PublicLayout>
                }
              />
              <Route
                path="/verify/:receiptNumber"
                element={
                  <PublicLayout>
                    <VerifyReceipt />
                  </PublicLayout>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;
