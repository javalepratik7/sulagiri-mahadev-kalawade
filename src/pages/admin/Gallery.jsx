import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  MenuItem,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSnackbar } from 'notistack';
import { galleryAPI } from '../../services/endpoints';
import { GALLERY_CATEGORIES } from '../../utils/constants';
import { assetUrl } from '../../services/api';

const GalleryAdmin = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [category, setCategory] = useState('Temple');
  const [items, setItems] = useState([]);
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);

  const load = async () => {
    const { data } = await galleryAPI.list({ category });
    setItems(data.data);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const upload = async () => {
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    fd.append('category', category);
    fd.append('caption', caption);
    try {
      await galleryAPI.upload(fd);
      enqueueSnackbar('Uploaded', { variant: 'success' });
      setFile(null);
      setCaption('');
      load();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Upload failed', { variant: 'error' });
    }
  };

  const remove = async (id) => {
    await galleryAPI.remove(id);
    load();
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Gallery
      </Typography>
      <Tabs value={category} onChange={(_e, v) => setCategory(v)} sx={{ mb: 2 }}>
        {GALLERY_CATEGORIES.map((c) => (
          <Tab key={c} value={c} label={c} />
        ))}
      </Tabs>
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField select size="small" label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {GALLERY_CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
          <TextField size="small" label="Caption" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <Button variant="outlined" component="label">
            Choose Image
            <input hidden type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0])} />
          </Button>
          <Button variant="contained" onClick={upload} disabled={!file}>
            Upload
          </Button>
        </CardContent>
      </Card>
      <Grid container spacing={2}>
        {items.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item._id}>
            <Card>
              <CardMedia component="img" height="160" image={assetUrl(item.imageUrl)} alt={item.caption} />
              <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2">{item.caption || item.category}</Typography>
                <IconButton color="error" onClick={() => remove(item._id)}>
                  <DeleteIcon />
                </IconButton>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default GalleryAdmin;
