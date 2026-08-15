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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import HistoryIcon from '@mui/icons-material/History';
import { useSnackbar } from 'notistack';
import { donorsAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';

const Donors = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
  const [q, setQ] = useState('');
  const [edit, setEdit] = useState(null);
  const [history, setHistory] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const load = async (page = 1) => {
    const { data } = await donorsAPI.list({ page, limit: pagination.limit, q });
    setRows(data.data);
    setPagination((p) => ({ ...p, page: data.pagination.page, total: data.pagination.total }));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = async () => {
    try {
      await donorsAPI.update(edit._id, edit);
      enqueueSnackbar('Donor updated', { variant: 'success' });
      setEdit(null);
      load(pagination.page);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Update failed', { variant: 'error' });
    }
  };

  const showHistory = async (id) => {
    const { data } = await donorsAPI.history(id);
    setHistory(data.data);
  };

  const remove = async () => {
    await donorsAPI.remove(confirmId);
    enqueueSnackbar('Donor deleted', { variant: 'success' });
    setConfirmId(null);
    load();
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Donors
      </Typography>
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ display: 'flex', gap: 1 }}>
          <TextField size="small" fullWidth label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
          <Button variant="outlined" onClick={() => load(1)}>
            Search
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardContent sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Mobile</TableCell>
                <TableCell>Village</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Last Donation</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row._id}>
                  <TableCell>{row.donorName}</TableCell>
                  <TableCell>{row.mobileNumber}</TableCell>
                  <TableCell>{row.village}</TableCell>
                  <TableCell>{formatCurrency(row.totalDonations)}</TableCell>
                  <TableCell>{formatDate(row.lastDonationDate)}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => showHistory(row._id)}>
                      <HistoryIcon />
                    </IconButton>
                    <IconButton onClick={() => setEdit({ ...row })}>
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
            rowsPerPage={10}
            rowsPerPageOptions={[10]}
          />
        </CardContent>
      </Card>

      <Dialog open={Boolean(edit)} onClose={() => setEdit(null)} fullWidth>
        <DialogTitle>Edit Donor</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2, pt: 1 }}>
          {['donorName', 'mobileNumber', 'email', 'village', 'address'].map((f) => (
            <TextField
              key={f}
              label={f}
              value={edit?.[f] || ''}
              onChange={(e) => setEdit({ ...edit, [f]: e.target.value })}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEdit(null)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(history)} onClose={() => setHistory(null)} fullWidth>
        <DialogTitle>Donation History — {history?.donor?.donorName}</DialogTitle>
        <DialogContent>
          <List>
            {history?.donations?.map((d) => (
              <ListItem key={d._id} divider>
                <ListItemText
                  primary={`${formatCurrency(d.donationAmount)} · ${d.donationCategory}`}
                  secondary={`${formatDate(d.donationDate)} · ${d.receiptNumber}`}
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(confirmId)} onClose={() => setConfirmId(null)}>
        <DialogTitle>Delete donor?</DialogTitle>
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

export default Donors;
