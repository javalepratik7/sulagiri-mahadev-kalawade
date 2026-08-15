import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
  Grid,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSnackbar } from 'notistack';
import { eventsAPI } from '../../services/endpoints';
import { formatDate } from '../../utils/constants';

const Events = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    eventName: '',
    date: '',
    time: '',
    location: '',
    description: '',
  });

  const load = async () => {
    const { data } = await eventsAPI.list();
    setEvents(data.data);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    try {
      await eventsAPI.create(fd);
      enqueueSnackbar('Event created', { variant: 'success' });
      setOpen(false);
      load();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed', { variant: 'error' });
    }
  };

  const remove = async (id) => {
    await eventsAPI.remove(id);
    load();
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4" fontWeight={800}>
          Events
        </Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Add Event
        </Button>
      </Box>
      <Grid container spacing={2}>
        {events.map((ev) => (
          <Grid size={{ xs: 12, md: 6 }} key={ev._id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6">{ev.eventName}</Typography>
                  <IconButton color="error" onClick={() => remove(ev._id)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
                <Typography>{formatDate(ev.date)} {ev.time}</Typography>
                <Typography color="text.secondary">{ev.location}</Typography>
                <Typography sx={{ mt: 1 }}>{ev.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Add Event</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2, pt: 1 }}>
          <TextField label="Event Name" value={form.eventName} onChange={(e) => setForm({ ...form, eventName: e.target.value })} />
          <TextField type="date" label="Date" InputLabelProps={{ shrink: true }} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <TextField label="Time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          <TextField label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <TextField label="Description" multiline rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Events;
