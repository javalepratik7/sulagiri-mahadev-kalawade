import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import { publicAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';

const SearchDonations = () => {
  const [mobile, setMobile] = useState('');
  const [rows, setRows] = useState(null);

  const search = async () => {
    const { data } = await publicAPI.searchDonations(mobile);
    setRows(data.data);
  };

  const download = async (receiptNumber) => {
    // Public verify endpoint exists; PDF download requires auth — open verify page
    window.open(`/verify/${receiptNumber}`, '_blank');
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>
        Search Your Donations
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Enter mobile number to view anonymous donation history (amounts & dates).
      </Typography>
      <Card sx={{ mb: 3, maxWidth: 520 }}>
        <CardContent sx={{ display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            label="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <Button variant="contained" onClick={search}>
            Search
          </Button>
        </CardContent>
      </Card>
      {rows && (
        <Card>
          <CardContent sx={{ overflowX: 'auto' }}>
            {rows.length === 0 ? (
              <Typography>No donations found.</Typography>
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Receipt</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((r, i) => (
                    <TableRow key={i}>
                      <TableCell>{formatDate(r.date)}</TableCell>
                      <TableCell>{formatCurrency(r.amount)}</TableCell>
                      <TableCell>{r.category}</TableCell>
                      <TableCell>
                        {r.canDownloadReceipt ? (
                          <Button size="small" onClick={() => download(r.receiptNumber)}>
                            View
                          </Button>
                        ) : (
                          r.receiptNumber
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default SearchDonations;
