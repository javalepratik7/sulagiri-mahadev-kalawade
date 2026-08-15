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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { receiptsAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';

const Receipts = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [rows, setRows] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0 });
  const [preview, setPreview] = useState(null);
  const [share, setShare] = useState({ open: false, type: '', value: '', receiptNumber: '' });

  const load = async (page = 1) => {
    const { data } = await receiptsAPI.list({ page, limit: 10 });
    setRows(data.data);
    setPagination({ page: data.pagination.page, total: data.pagination.total });
  };

  useEffect(() => {
    load();
  }, []);

  const download = async (receiptNumber) => {
    const { data } = await receiptsAPI.download(receiptNumber);
    const url = window.URL.createObjectURL(new Blob([data], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${receiptNumber}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const printReceipt = () => {
    const w = window.open('', '_blank');
    w.document.write(preview.templateContent || `<pre>${JSON.stringify(preview, null, 2)}</pre>`);
    w.document.close();
    w.print();
  };

  const doShare = async () => {
    try {
      if (share.type === 'whatsapp') {
        const { data } = await receiptsAPI.whatsapp({
          receiptNumber: share.receiptNumber,
          mobileNumber: share.value,
        });
        window.open(data.data.whatsappUrl, '_blank');
      } else {
        await receiptsAPI.email({ receiptNumber: share.receiptNumber, email: share.value });
        enqueueSnackbar('Email share initiated', { variant: 'success' });
      }
      setShare({ open: false, type: '', value: '', receiptNumber: '' });
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Share failed', { variant: 'error' });
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Receipts
      </Typography>
      <Card>
        <CardContent sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Receipt No</TableCell>
                <TableCell>Donor</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Payment</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row._id}>
                  <TableCell>{row.receiptNumber}</TableCell>
                  <TableCell>{row.donorName}</TableCell>
                  <TableCell>{formatCurrency(row.donationAmount)}</TableCell>
                  <TableCell>{formatDate(row.donationDate)}</TableCell>
                  <TableCell>{row.paymentMethod}</TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => setPreview(row)}>
                      Preview
                    </Button>
                    <Button size="small" onClick={() => download(row.receiptNumber)}>
                      PDF
                    </Button>
                    <Button
                      size="small"
                      onClick={() =>
                        setShare({ open: true, type: 'whatsapp', value: '', receiptNumber: row.receiptNumber })
                      }
                    >
                      WhatsApp
                    </Button>
                    <Button
                      size="small"
                      onClick={() =>
                        setShare({ open: true, type: 'email', value: '', receiptNumber: row.receiptNumber })
                      }
                    >
                      Email
                    </Button>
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

      <Dialog open={Boolean(preview)} onClose={() => setPreview(null)} fullWidth maxWidth="md">
        <DialogTitle>Receipt Preview</DialogTitle>
        <DialogContent>
          {preview?.qrCode && <img src={preview.qrCode} alt="QR" width={120} />}
          <Box
            sx={{ mt: 2, border: '1px solid #eee', p: 2 }}
            dangerouslySetInnerHTML={{ __html: preview?.templateContent || '' }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={printReceipt}>Print</Button>
          <Button variant="contained" onClick={() => download(preview.receiptNumber)}>
            Download PDF
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={share.open} onClose={() => setShare({ ...share, open: false })}>
        <DialogTitle>Share via {share.type}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            sx={{ mt: 1 }}
            label={share.type === 'whatsapp' ? 'Mobile' : 'Email'}
            value={share.value}
            onChange={(e) => setShare({ ...share, value: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShare({ ...share, open: false })}>Cancel</Button>
          <Button variant="contained" onClick={doShare}>
            Share
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Receipts;
