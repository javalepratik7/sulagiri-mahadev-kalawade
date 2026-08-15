import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardMedia,
  Dialog,
  DialogContent,
  Grid,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import { galleryAPI } from '../../services/endpoints';
import { GALLERY_CATEGORIES } from '../../utils/constants';
import { assetUrl } from '../../services/api';

const PublicGallery = () => {
  const [category, setCategory] = useState('Temple');
  const [items, setItems] = useState([]);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    galleryAPI.list({ category }).then((res) => setItems(res.data.data));
  }, [category]);

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Gallery
      </Typography>
      <Tabs value={category} onChange={(_e, v) => setCategory(v)} sx={{ mb: 2 }} variant="scrollable">
        {GALLERY_CATEGORIES.map((c) => (
          <Tab key={c} value={c} label={c} />
        ))}
      </Tabs>
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid size={{ xs: 6, md: 3 }} key={item._id}>
            <Card sx={{ cursor: 'pointer' }} onClick={() => setLightbox(item)}>
              <CardMedia component="img" height="160" image={assetUrl(item.imageUrl)} alt={item.caption} />
            </Card>
          </Grid>
        ))}
      </Grid>
      <Dialog open={Boolean(lightbox)} onClose={() => setLightbox(null)} maxWidth="md">
        <DialogContent>
          {lightbox && (
            <>
              <img src={assetUrl(lightbox.imageUrl)} alt={lightbox.caption} style={{ width: '100%' }} />
              <Typography sx={{ mt: 1 }}>{lightbox.caption}</Typography>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default PublicGallery;
