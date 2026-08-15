import { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  CircularProgress,
  Button,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { reportsAPI } from '../../services/endpoints';
import { formatCurrency, formatDate } from '../../utils/constants';
import { useTranslation } from 'react-i18next';

const StatCard = ({ title, value, subtitle }) => (
  <Card sx={{ height: '100%', borderLeft: '4px solid #FF9933' }}>
    <CardContent>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
      <Typography variant="h4" fontWeight={800} color="primary">
        {value}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsAPI
      .dashboard()
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const chartData =
    data?.monthlyTrend?.map((m) => ({
      name: `${m._id.month}/${m._id.year}`,
      total: m.total,
    })) || [];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h4" fontWeight={800}>
          {t('dashboard')}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="contained" component={RouterLink} to="/admin/donations">
            Add Donation
          </Button>
          <Button variant="outlined" component={RouterLink} to="/admin/expenses">
            Add Expense
          </Button>
        </Box>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title={t('totalDonations')} value={formatCurrency(data.totalDonations)} subtitle={`${data.donationCount} receipts`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title={t('todayDonations')} value={formatCurrency(data.todayDonations)} subtitle={`${data.todayCount} today`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title={t('monthlyDonations')} value={formatCurrency(data.monthlyDonations)} subtitle={`${data.monthlyCount} this month`} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard title={t('totalDonors')} value={data.totalDonors} subtitle={`Balance ${formatCurrency(data.balance)}`} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Monthly Donation Trends
              </Typography>
              <Box sx={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="total" fill="#FF9933" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6">Expense vs Donations</Typography>
              <Typography>Donations: {formatCurrency(data.totalDonations)}</Typography>
              <Typography>Expenses: {formatCurrency(data.totalExpenses)}</Typography>
              <Typography fontWeight={700} color="primary">
                Available: {formatCurrency(data.balance)}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Pending receipts: {data.pendingReceipts}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Transactions
              </Typography>
              <Box sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Receipt</TableCell>
                      <TableCell>Donor</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Method</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.recent?.map((d) => (
                      <TableRow key={d._id}>
                        <TableCell>{d.receiptNumber}</TableCell>
                        <TableCell>{d.donorName}</TableCell>
                        <TableCell>{formatCurrency(d.donationAmount)}</TableCell>
                        <TableCell>{formatDate(d.donationDate)}</TableCell>
                        <TableCell>{d.paymentMethod}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
