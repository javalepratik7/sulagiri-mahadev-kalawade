import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Typography,
} from '@mui/material';
import { eventsAPI } from '../../services/endpoints';
import { formatDate } from '../../utils/constants';

const PublicEvents = () => {
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    eventsAPI.list({ upcoming: 'true' }).then((res) => setEvents(res.data.data));
  }, []);

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Upcoming Events
      </Typography>
      <Grid container spacing={2}>
        {events.map((ev) => (
          <Grid size={{ xs: 12, md: 4 }} key={ev._id}>
            <Card sx={{ cursor: 'pointer' }} onClick={() => setSelected(ev)}>
              <CardContent>
                <Typography variant="h6">{ev.eventName}</Typography>
                <Typography>{formatDate(ev.date)} · {ev.time}</Typography>
                <Typography color="text.secondary">{ev.location}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} fullWidth>
        <DialogTitle>{selected?.eventName}</DialogTitle>
        <DialogContent>
          <Typography>{formatDate(selected?.date)} · {selected?.time}</Typography>
          <Typography sx={{ my: 1 }}>{selected?.location}</Typography>
          <Typography>{selected?.description}</Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default PublicEvents;
