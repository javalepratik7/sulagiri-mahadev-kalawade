import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  LinearProgress,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { publicAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';
import { assetUrl } from '../../services/api';

const Home = () => {
  const { t } = useTranslation();
  const [data, setData] = useState(null);

  useEffect(() => {
    publicAPI.home().then((res) => setData(res.data.data));
  }, []);

  if (!data) return null;

  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          borderRadius: 3,
          p: { xs: 3, md: 5 },
          mb: 4,
          color: '#fff',
          overflow: 'hidden',
          backgroundImage: 'url("/Images/temple-bg.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.45) 100%)',
          },
          '& > *': { position: 'relative', zIndex: 1 },
        }}
      >
        <Typography variant="h2" fontWeight={900} sx={{ fontSize: { xs: 28, md: 40 } }}>
          {data.templeName || t('brand')}
        </Typography>
        <Typography sx={{ mt: 1, opacity: 0.95 }}>{t('vision')}</Typography>
        <Typography sx={{ mt: 1 }}>{data.templeAddress}</Typography>
        <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button component={RouterLink} to="/search" variant="contained" sx={{ bgcolor: '#fff', color: '#E67E22' }}>
            {t('search')}
          </Button>
          <Button component={RouterLink} to="/contact" variant="outlined" sx={{ borderColor: '#fff', color: '#fff' }}>
            {t('contact')}
          </Button>
        </Box>
      </Box>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          [t('totalDonations'), formatCurrency(data.totalDonations)],
          [t('totalDonors'), data.totalDonors],
          ['Donation Count', data.donationCount],
          ['Temple Progress', `${data.progressPercentage}%`],
        ].map(([label, value]) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={label}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {label}
                </Typography>
                <Typography variant="h5" fontWeight={800} color="primary">
                  {value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Construction Progress
          </Typography>
          <LinearProgress
            variant="determinate"
            value={data.progressPercentage || 0}
            sx={{ height: 14, borderRadius: 7, bgcolor: '#FFE0B2', '& .MuiLinearProgress-bar': { bgcolor: '#FF9933' } }}
          />
        </CardContent>
      </Card>

      <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
        Upcoming Events
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {data.upcomingEvents?.length ? (
          data.upcomingEvents.map((ev) => (
            <Grid size={{ xs: 12, md: 4 }} key={ev._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{ev.eventName}</Typography>
                  <Typography>{formatDate(ev.date)} · {ev.time}</Typography>
                  <Typography color="text.secondary">{ev.location}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography color="text.secondary">No upcoming events</Typography>
        )}
      </Grid>

      <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
        Gallery
      </Typography>
      <Grid container spacing={2}>
        {data.recentGallery?.map((img) => (
          <Grid size={{ xs: 6, md: 3 }} key={img._id}>
            <Card>
              <CardMedia component="img" height="140" image={assetUrl(img.imageUrl)} alt={img.caption} />
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;
