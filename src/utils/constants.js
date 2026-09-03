export const DONATION_CATEGORIES = [
  'Temple Construction',
  'Community Hall',
  'Idol',
  'Deepmal',
  'Mahaprasad',
  'Tree Plantation',
  'Drinking Water',
  'Electrical Work',
  'General Donation',
];

export const EXPENSE_CATEGORIES = [
  'Cement',
  'Steel',
  'Sand',
  'Labour',
  'Electrical',
  'Water',
  'Puja Materials',
  'Others',
];

export const PAYMENT_METHODS = ['Cash', 'UPI', 'Bank Transfer', 'Cheque'];

export const GALLERY_CATEGORIES = ['Temple', 'Construction', 'Events', 'Festivals'];

export const RECEIPT_TEMPLE_NAME = 'Sulagiri Mandir';

export const formatCurrency = (n) =>
  `₹${Number(n || 0).toLocaleString('en-IN')}`;

export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN') : '—';
