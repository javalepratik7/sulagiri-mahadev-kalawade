import { Box } from '@mui/material';
import { buildReceiptCardHtml } from '../utils/receiptHtml';

const ReceiptPreview = ({ receipt, settings, id = 'receipt-print-area' }) => {
  if (!receipt) return null;

  return (
    <Box
      id={id}
      sx={{
        '& img': { maxWidth: '100%' },
      }}
      dangerouslySetInnerHTML={{ __html: buildReceiptCardHtml(receipt, settings) }}
    />
  );
};

export default ReceiptPreview;
