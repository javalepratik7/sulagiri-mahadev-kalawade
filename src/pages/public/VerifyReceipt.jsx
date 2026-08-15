import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Card, CardContent, CircularProgress, Typography } from '@mui/material';
import { publicAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';

const VerifyReceipt = () => {
  const { receiptNumber } = useParams();
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicAPI
      .verifyReceipt(receiptNumber)
      .then((res) => setReceipt(res.data.data))
      .catch(() => setError('Receipt not found'))
      .finally(() => setLoading(false));
  }, [receiptNumber]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 560, mx: 'auto' }}>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Receipt Verification
      </Typography>
      {error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <Card sx={{ borderTop: '5px solid #FF9933' }}>
          <CardContent>
            <Typography>Receipt: {receipt.receiptNumber}</Typography>
            <Typography>Donor: {receipt.donorName}</Typography>
            <Typography>Amount: {formatCurrency(receipt.donationAmount)}</Typography>
            <Typography>Date: {formatDate(receipt.donationDate)}</Typography>
            <Typography>Payment: {receipt.paymentMethod}</Typography>
            {receipt.qrCode && <img src={receipt.qrCode} alt="QR" width={120} style={{ marginTop: 16 }} />}
            <Typography sx={{ mt: 2, fontStyle: 'italic' }}>Verified authentic temple donation receipt.</Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default VerifyReceipt;
