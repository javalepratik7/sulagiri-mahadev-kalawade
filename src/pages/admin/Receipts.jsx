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
import { useTranslation } from 'react-i18next';
import { receiptsAPI, settingsAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';
import { paymentMr, buildReceiptPrintDocument } from '../../utils/receiptHtml';
import { assetUrl } from '../../services/api';
import ReceiptPreview from '../../components/ReceiptPreview';

const Receipts = () => {
  const { t, i18n } = useTranslation();
  const isMr = i18n.language.startsWith('mr');
  const { enqueueSnackbar } = useSnackbar();
  const [rows, setRows] = useState([]);
  const [settings, setSettings] = useState({});
  const [pagination, setPagination] = useState({ page: 1, total: 0 });
  const [preview, setPreview] = useState(null);
  const [share, setShare] = useState({ open: false, type: '', value: '', receiptNumber: '' });

  const previewSettings = {
    ...settings,
    templeLogoUrl: settings.templeLogoUrl ? assetUrl(settings.templeLogoUrl) : '',
  };

  const load = async (page = 1) => {
    try {
      const { data } = await receiptsAPI.list({ page, limit: 10 });
      setRows(data.data);
      if (data.settings) setSettings((s) => ({ ...s, ...data.settings }));
      setPagination({ page: data.pagination.page, total: data.pagination.total });
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to load receipts', { variant: 'error' });
    }
  };

  useEffect(() => {
    load();
    settingsAPI
      .public()
      .then((res) => setSettings((s) => ({ ...res.data.data, ...s })))
      .catch(() => {});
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
    if (!preview) return;
    const w = window.open('', '_blank', 'width=800,height=900');
    w.document.write(buildReceiptPrintDocument(preview, previewSettings));
    w.document.close();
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
        enqueueSnackbar(t('emailShareInitiated'), { variant: 'success' });
      }
      setShare({ open: false, type: '', value: '', receiptNumber: '' });
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || t('shareFailed'), { variant: 'error' });
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        {t('receipts')}
      </Typography>
      <Card>
        <CardContent sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t('receiptNo')}</TableCell>
                <TableCell>{t('donor')}</TableCell>
                <TableCell>{t('amount')}</TableCell>
                <TableCell>{t('date')}</TableCell>
                <TableCell>{t('payment')}</TableCell>
                <TableCell align="right">{t('actions')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                    {t('noReceipts')}
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                <TableRow key={row._id}>
                  <TableCell>{row.receiptNumber}</TableCell>
                  <TableCell>{row.donorName}</TableCell>
                  <TableCell>{formatCurrency(row.donationAmount)}</TableCell>
                  <TableCell>{formatDate(row.donationDate)}</TableCell>
                  <TableCell>
                    {isMr ? paymentMr(row.paymentMethod) : row.paymentMethod}
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => setPreview(row)}>
                      {t('preview')}
                    </Button>
                    <Button size="small" onClick={() => download(row.receiptNumber)}>
                      {t('pdf')}
                    </Button>
                    <Button
                      size="small"
                      onClick={() =>
                        setShare({ open: true, type: 'whatsapp', value: '', receiptNumber: row.receiptNumber })
                      }
                    >
                      {t('whatsapp')}
                    </Button>
                    <Button
                      size="small"
                      onClick={() =>
                        setShare({ open: true, type: 'email', value: '', receiptNumber: row.receiptNumber })
                      }
                    >
                      {t('email')}
                    </Button>
                  </TableCell>
                </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <TablePagination
            component="div"
            count={pagination.total}
            page={pagination.page - 1}
            onPageChange={(_e, p) => load(p + 1)}
            rowsPerPage={10}
            rowsPerPageOptions={[10]}
            labelRowsPerPage=""
          />
        </CardContent>
      </Card>

      <Dialog open={Boolean(preview)} onClose={() => setPreview(null)} fullWidth maxWidth="md">
        <DialogTitle>{t('receiptPreview')}</DialogTitle>
        <DialogContent>
          <ReceiptPreview receipt={preview} settings={previewSettings} />
        </DialogContent>
        <DialogActions>
          <Button onClick={printReceipt}>{t('print')}</Button>
          <Button variant="contained" onClick={() => download(preview.receiptNumber)}>
            {t('downloadPdf')}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={share.open} onClose={() => setShare({ ...share, open: false })}>
        <DialogTitle>{t('shareVia', { type: share.type === 'whatsapp' ? t('whatsapp') : t('email') })}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            sx={{ mt: 1 }}
            label={share.type === 'whatsapp' ? t('mobile') : t('email')}
            value={share.value}
            onChange={(e) => setShare({ ...share, value: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShare({ ...share, open: false })}>{t('cancel')}</Button>
          <Button variant="contained" onClick={doShare}>
            {t('share')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Receipts;
