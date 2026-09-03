import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { publicAPI, settingsAPI } from '../../services/endpoints';
import { assetUrl } from '../../services/api';
import ReceiptPreview from '../../components/ReceiptPreview';

const VerifyReceipt = () => {
  const { t } = useTranslation();
  const { receiptNumber } = useParams();
  const [receipt, setReceipt] = useState(null);
  const [settings, setSettings] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      publicAPI.verifyReceipt(receiptNumber),
      settingsAPI.public().catch(() => ({ data: { data: {} } })),
    ])
      .then(([receiptRes, settingsRes]) => {
        setReceipt(receiptRes.data.data);
        setSettings(settingsRes.data.data || {});
      })
      .catch(() => setError(t('receiptNotFound')))
      .finally(() => setLoading(false));
  }, [receiptNumber, t]);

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
        {t('receiptVerification')}
      </Typography>
      {error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <ReceiptPreview
          receipt={receipt}
          settings={{
            ...settings,
            templeLogoUrl: settings.templeLogoUrl ? assetUrl(settings.templeLogoUrl) : '',
          }}
        />
      )}
    </Box>
  );
};

export default VerifyReceipt;
