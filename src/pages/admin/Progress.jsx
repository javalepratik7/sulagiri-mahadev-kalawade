import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  LinearProgress,
  TextField,
  Typography,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { progressAPI } from '../../services/endpoints';
import { formatDate } from '../../utils/constants';

const ProgressPage = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [data, setData] = useState(null);
  const [form, setForm] = useState({ title: '', percentage: 0, description: '' });
  const [photos, setPhotos] = useState([]);

  const load = async () => {
    const res = await progressAPI.get();
    setData(res.data.data);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    photos.forEach((p) => fd.append('photos', p));
    try {
      await progressAPI.create(fd);
      enqueueSnackbar('Progress updated', { variant: 'success' });
      setForm({ title: '', percentage: 0, description: '' });
      setPhotos([]);
      load();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed', { variant: 'error' });
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Temple Progress
      </Typography>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">Current: {data?.current || 0}%</Typography>
          <LinearProgress
            variant="determinate"
            value={data?.current || 0}
            sx={{ height: 12, borderRadius: 6, my: 2, bgcolor: '#FFE0B2', '& .MuiLinearProgress-bar': { bgcolor: '#FF9933' } }}
          />
          <Typography color="text.secondary">{data?.notes}</Typography>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ display: 'grid', gap: 2 }}>
          <Typography variant="h6">Update Progress</Typography>
          <TextField label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <TextField
            type="number"
            label="Percentage"
            value={form.percentage}
            onChange={(e) => setForm({ ...form, percentage: e.target.value })}
            inputProps={{ min: 0, max: 100 }}
          />
          <TextField
            label="Description"
            multiline
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Button variant="outlined" component="label">
            Upload Photos
            <input hidden type="file" multiple accept="image/*" onChange={(e) => setPhotos([...e.target.files])} />
          </Button>
          <Button variant="contained" onClick={save}>
            Save Progress
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6">Timeline</Typography>
          <List>
            {data?.timeline?.map((item) => (
              <ListItem key={item._id} divider>
                <ListItemText
                  primary={`${item.title} — ${item.percentage}%`}
                  secondary={`${formatDate(item.date)} · ${item.description || ''}`}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProgressPage;
