import { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Grid, TextField, Typography, Alert } from '@mui/material';
import { publicAPI, settingsAPI } from '../../services/endpoints';

const Contact = () => {
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [done, setDone] = useState('');

  useEffect(() => {
    settingsAPI.public().then((res) => setSettings(res.data.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const { data } = await publicAPI.contact(form);
    setDone(data.message);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Contact
      </Typography>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent component="form" onSubmit={submit} sx={{ display: 'grid', gap: 2 }}>
              {done && <Alert severity="success">{done}</Alert>}
              <TextField label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <TextField label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <TextField label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <TextField
                label="Message"
                required
                multiline
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <Button type="submit" variant="contained">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6">{settings?.templeName}</Typography>
              <Typography sx={{ mt: 1 }}>{settings?.templeAddress}</Typography>
              <Typography sx={{ mt: 1 }}>Phone: {settings?.contactNumber}</Typography>
              {settings?.bankDetails && (
                <Box sx={{ mt: 2 }}>
                  <Typography fontWeight={700}>Bank Details</Typography>
                  <Typography>{settings.bankDetails.accountName}</Typography>
                  <Typography>{settings.bankDetails.bankName}</Typography>
                  <Typography>A/C: {settings.bankDetails.accountNumber}</Typography>
                  <Typography>IFSC: {settings.bankDetails.ifsc}</Typography>
                </Box>
              )}
              <Box
                sx={{
                  mt: 3,
                  height: 220,
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <Box
                  component="iframe"
                  title="Shiv mandir Sulyacha Dongar location map"
                  src="https://www.google.com/maps?q=Shiv+mandir+Sulyacha+Dongar&ll=17.1660846,74.1319304&z=17&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  sx={{ border: 0, width: '100%', height: '100%', display: 'block' }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Contact;
