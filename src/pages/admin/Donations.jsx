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
  Grid,
  IconButton,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { useSnackbar } from 'notistack';
import { donationsAPI, receiptsAPI } from '../../services/endpoints';
import {
  DONATION_CATEGORIES,
  PAYMENT_METHODS,
  formatCurrency,
  formatDate,
} from '../../utils/constants';

const emptyForm = {
  donorName: '',
  mobileNumber: '',
  village: '',
  email: '',
  donationAmount: '',
  donationCategory: 'General Donation',
  paymentMethod: 'Cash',
  donationDate: new Date().toISOString().slice(0, 10),
  notes: '',
};

const Donations = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const load = async (page = pagination.page) => {
    setLoading(true);
    try {
      const { data } = await donationsAPI.list({ page, limit: pagination.limit, q });
      setRows(data.data);
      setPagination((p) => ({ ...p, page: data.pagination.page, total: data.pagination.total }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (row) => {
    setEditId(row._id);
    setForm({
      donorName: row.donorName,
      mobileNumber: row.mobileNumber,
      village: row.village || '',
      email: '',
      donationAmount: row.donationAmount,
      donationCategory: row.donationCategory,
      paymentMethod: row.paymentMethod,
      donationDate: new Date(row.donationDate).toISOString().slice(0, 10),
      notes: row.notes || '',
    });
    setOpen(true);
  };

  const save = async () => {
    try {
      if (editId) {
        await donationsAPI.update(editId, form);
        enqueueSnackbar('Donation updated', { variant: 'success' });
      } else {
        await donationsAPI.create(form);
        enqueueSnackbar('Donation added', { variant: 'success' });
      }
      setOpen(false);
      load();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Save failed', { variant: 'error' });
    }
  };

  const remove = async () => {
    try {
      await donationsAPI.remove(confirmId);
      enqueueSnackbar('Donation deleted', { variant: 'success' });
      setConfirmId(null);
      load();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Delete failed', { variant: 'error' });
    }
  };

  const generateReceipt = async (id) => {
    try {
      await receiptsAPI.generate(id);
      enqueueSnackbar('Receipt generated', { variant: 'success' });
      load();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Receipt failed', { variant: 'error' });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, gap: 1, flexWrap: 'wrap' }}>
        <Typography variant="h4" fontWeight={800}>
          Donations
        </Typography>
        <Button variant="contained" onClick={openCreate}>
          Add Donation
        </Button>
      </Box>

      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <TextField
            size="small"
            label="Search name / mobile / village / receipt"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            sx={{ minWidth: 280, flexGrow: 1 }}
          />
          <Button variant="outlined" onClick={() => load(1)}>
            Search
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ overflowX: 'auto' }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Receipt</TableCell>
                    <TableCell>Donor</TableCell>
                    <TableCell>Mobile</TableCell>
                    <TableCell>Village</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row._id}>
                      <TableCell>{row.receiptNumber}</TableCell>
                      <TableCell>{row.donorName}</TableCell>
                      <TableCell>{row.mobileNumber}</TableCell>
                      <TableCell>{row.village}</TableCell>
                      <TableCell>{formatCurrency(row.donationAmount)}</TableCell>
                      <TableCell>{row.donationCategory}</TableCell>
                      <TableCell>{formatDate(row.donationDate)}</TableCell>
                      <TableCell align="right">
                        {!row.receiptGenerated && (
                          <IconButton color="primary" onClick={() => generateReceipt(row._id)} title="Generate receipt">
                            <ReceiptIcon />
                          </IconButton>
                        )}
                        <IconButton onClick={() => openEdit(row)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton color="error" onClick={() => setConfirmId(row._id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <TablePagination
                component="div"
                count={pagination.total}
                page={pagination.page - 1}
                onPageChange={(_e, p) => load(p + 1)}
                rowsPerPage={pagination.limit}
                rowsPerPageOptions={[10]}
              />
            </Box>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editId ? 'Edit Donation' : 'Add Donation'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            {[
              ['donorName', 'Donor Name *'],
              ['mobileNumber', 'Mobile *'],
              ['village', 'Village'],
              ['email', 'Email'],
              ['donationAmount', 'Amount *'],
              ['notes', 'Notes'],
            ].map(([key, label]) => (
              <Grid size={{ xs: 12, sm: key === 'notes' ? 12 : 6 }} key={key}>
                <TextField
                  fullWidth
                  label={label}
                  type={key === 'donationAmount' ? 'number' : 'text'}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required={label.includes('*')}
                />
              </Grid>
            ))}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Category"
                value={form.donationCategory}
                onChange={(e) => setForm({ ...form, donationCategory: e.target.value })}
              >
                {DONATION_CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Payment Method"
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
              >
                {PAYMENT_METHODS.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                type="date"
                label="Date"
                InputLabelProps={{ shrink: true }}
                value={form.donationDate}
                onChange={(e) => setForm({ ...form, donationDate: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(confirmId)} onClose={() => setConfirmId(null)}>
        <DialogTitle>Delete donation?</DialogTitle>
        <DialogContent>This action cannot be undone.</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmId(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={remove}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Donations;
