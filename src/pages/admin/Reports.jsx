import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { reportsAPI } from '../../services/endpoints';
import { formatCurrency } from '../../utils/constants';

const COLORS = ['#FF9933', '#FFD700', '#E67E22', '#F39C12', '#D35400', '#C0392B', '#8E44AD', '#2980B9'];

const Reports = () => {
  const [type, setType] = useState('monthly');
  const [period, setPeriod] = useState(null);
  const [categories, setCategories] = useState([]);
  const [villages, setVillages] = useState([]);
  const [payments, setPayments] = useState([]);
  const [topDonors, setTopDonors] = useState([]);

  const load = async () => {
    const map = {
      daily: reportsAPI.daily,
      weekly: reportsAPI.weekly,
      monthly: reportsAPI.monthly,
      yearly: reportsAPI.yearly,
    };
    const [p, c, v, pay, top] = await Promise.all([
      map[type](),
      reportsAPI.categoryWise(),
      reportsAPI.villageWise(),
      reportsAPI.paymentMethod(),
      reportsAPI.topDonors({ limit: 5 }),
    ]);
    setPeriod(p.data.data);
    setCategories(c.data.data.map((x) => ({ name: x._id, value: x.total })));
    setVillages(v.data.data.map((x) => ({ name: x._id || 'Unknown', total: x.total })));
    setPayments(pay.data.data.map((x) => ({ name: x._id, value: x.total })));
    setTopDonors(top.data.data);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const exportFile = async (format) => {
    const { data } = await reportsAPI.export(format);
    const url = window.URL.createObjectURL(new Blob([data]));
    const a = document.createElement('a');
    a.href = url;
    a.download = format === 'csv' ? 'donations.csv' : 'donations.xlsx';
    a.click();
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, gap: 1, flexWrap: 'wrap' }}>
        <Typography variant="h4" fontWeight={800}>
          Reports
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" onClick={() => exportFile('csv')}>
            Export CSV
          </Button>
          <Button variant="outlined" onClick={() => exportFile('excel')}>
            Export Excel
          </Button>
        </Box>
      </Box>

      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField select label="Report Period" size="small" value={type} onChange={(e) => setType(e.target.value)} sx={{ minWidth: 180 }}>
            {['daily', 'weekly', 'monthly', 'yearly'].map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </TextField>
          {period && (
            <Typography>
              Donations: <strong>{formatCurrency(period.donations.totalAmount)}</strong> ({period.donations.count}) ·
              Expenses: <strong>{formatCurrency(period.expenses.totalAmount)}</strong> · Balance:{' '}
              <strong>{formatCurrency(period.balance)}</strong>
            </Typography>
          )}
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Category-wise
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categories} dataKey="value" nameKey="name" outerRadius={90} label>
                      {categories.map((_e, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Payment Methods
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={payments}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(v) => formatCurrency(v)} />
                    <Bar dataKey="value" fill="#FF9933" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6">Village-wise</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Village</TableCell>
                    <TableCell>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {villages.map((v) => (
                    <TableRow key={v.name}>
                      <TableCell>{v.name}</TableCell>
                      <TableCell>{formatCurrency(v.total)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6">Top Donors</Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topDonors.map((d) => (
                    <TableRow key={d._id}>
                      <TableCell>{d.donorName}</TableCell>
                      <TableCell>{formatCurrency(d.totalDonations)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports;
