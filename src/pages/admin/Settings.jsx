import { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, MenuItem, TextField, Typography } from '@mui/material';
import { useSnackbar } from 'notistack';
import { settingsAPI } from '../../services/endpoints';

const Settings = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState(null);
  const [logo, setLogo] = useState(null);

  useEffect(() => {
    settingsAPI.get().then((res) => setForm(res.data.data));
  }, []);

  const save = async () => {
    const fd = new FormData();
    ['templeName', 'templeAddress', 'contactNumber', 'language', 'theme', 'progressPercentage', 'progressNotes'].forEach(
      (k) => {
        if (form[k] !== undefined && form[k] !== null) fd.append(k, form[k]);
      }
    );
    if (form.bankDetails) {
      Object.entries(form.bankDetails).forEach(([k, v]) => fd.append(`bankDetails[${k}]`, v || ''));
    }
    if (logo) fd.append('logo', logo);

    // Express urlencoded nested objects don't work with multipart easily —
    // send JSON fields separately via append of stringified bankDetails handled in controller.
    // Fallback: also hit with JSON for bank details after logo upload path.
    try {
      // Use JSON update for reliability
      const payload = new FormData();
      payload.append('templeName', form.templeName || '');
      payload.append('templeAddress', form.templeAddress || '');
      payload.append('contactNumber', form.contactNumber || '');
      payload.append('language', form.language || 'English');
      payload.append('theme', form.theme || 'saffron');
      payload.append('progressPercentage', form.progressPercentage || 0);
      payload.append('progressNotes', form.progressNotes || '');
      payload.append('bankDetails', JSON.stringify(form.bankDetails || {}));
      if (logo) payload.append('logo', logo);

      await settingsAPI.update(payload);
      enqueueSnackbar('Settings saved', { variant: 'success' });
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Save failed', { variant: 'error' });
    }
  };

  if (!form) return null;

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Settings
      </Typography>
      <Card>
        <CardContent sx={{ display: 'grid', gap: 2, maxWidth: 640 }}>
          <TextField
            label="Temple Name"
            value={form.templeName || ''}
            onChange={(e) => setForm({ ...form, templeName: e.target.value })}
          />
          <TextField
            label="Address"
            value={form.templeAddress || ''}
            onChange={(e) => setForm({ ...form, templeAddress: e.target.value })}
          />
          <TextField
            label="Contact Number"
            value={form.contactNumber || ''}
            onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
          />
          <TextField
            select
            label="Language"
            value={form.language || 'English'}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
          >
            <MenuItem value="English">English</MenuItem>
            <MenuItem value="Marathi">Marathi</MenuItem>
          </TextField>
          <Typography variant="h6">Bank Details</Typography>
          {['accountName', 'accountNumber', 'ifsc', 'bankName'].map((f) => (
            <TextField
              key={f}
              label={f}
              value={form.bankDetails?.[f] || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  bankDetails: { ...(form.bankDetails || {}), [f]: e.target.value },
                })
              }
            />
          ))}
          <Button variant="outlined" component="label">
            Upload Logo
            <input hidden type="file" accept="image/*" onChange={(e) => setLogo(e.target.files?.[0])} />
          </Button>
          <Button variant="contained" onClick={save}>
            Save Settings
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Settings;
