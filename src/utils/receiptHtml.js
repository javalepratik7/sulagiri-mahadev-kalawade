import { formatCurrency, formatDate, RECEIPT_TEMPLE_NAME } from './constants';

export const CATEGORY_MR = {
  'Temple Construction': 'मंदिर बांधकाम',
  'Community Hall': 'सभामंडप',
  Idol: 'मूर्ती',
  Deepmal: 'दीपमाळ',
  Mahaprasad: 'महाप्रसाद',
  'Tree Plantation': 'वृक्षारोपण',
  'Drinking Water': 'पिण्याचे पाणी',
  'Electrical Work': 'विद्युत काम',
  'General Donation': 'सामान्य देणगी',
};

export const PAYMENT_MR = {
  Cash: 'रोख',
  UPI: 'UPI',
  'Bank Transfer': 'बँक ट्रान्सफर',
  Cheque: 'धनादेश',
};

export const categoryMr = (category) => CATEGORY_MR[category] || category || '—';
export const paymentMr = (method) => PAYMENT_MR[method] || method || '—';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const fieldRow = (mr, en, value) => `
  <tr>
    <td style="padding:8px 8px 8px 0;width:42%;vertical-align:top;border-bottom:1px solid #f0e6d8;">
      <strong>${mr}</strong>
      <div style="font-size:11px;color:#999;">${en}</div>
    </td>
    <td style="padding:8px 0;border-bottom:1px solid #f0e6d8;">${value}</td>
  </tr>`;

export const buildReceiptCardHtml = (receipt, settings = {}) => {
  const templeName = escapeHtml(RECEIPT_TEMPLE_NAME);
  const contact = settings.contactNumber ? escapeHtml(settings.contactNumber) : '';
  const categoryEn = escapeHtml(receipt.donationCategory || '—');
  const category = escapeHtml(categoryMr(receipt.donationCategory));
  const paymentEn = escapeHtml(receipt.paymentMethod || '—');
  const payment = escapeHtml(paymentMr(receipt.paymentMethod));

  return `
<div style="max-width:560px;margin:0 auto;background:#fff;border:3px solid #FF9933;border-radius:12px;padding:28px 28px 20px;box-shadow:0 8px 24px rgba(255,153,51,0.15);font-family:'Noto Sans Devanagari','Noto Sans',Arial,sans-serif;color:#333;">
  <div style="text-align:center;color:#E67E22;font-size:22px;letter-spacing:2px;">ॐ</div>
  <h1 style="margin:4px 0 4px;color:#E67E22;text-align:center;font-size:26px;font-weight:800;line-height:1.3;">${templeName}</h1>
  ${contact ? `<p style="margin:4px 0 0;text-align:center;font-size:13px;color:#555;">संपर्क / Contact: ${contact}</p>` : ''}
  <hr style="border:none;border-top:2px solid #FFD700;margin:16px 0 12px;" />
  <h2 style="margin:0;text-align:center;font-size:22px;color:#333;">देणगी पावती</h2>
  <p style="margin:2px 0 12px;text-align:center;font-size:13px;color:#888;letter-spacing:0.4px;">Donation Receipt</p>
  <table style="width:100%;border-collapse:collapse;font-size:15px;">
    ${fieldRow('पावती क्रमांक', 'Receipt No', escapeHtml(receipt.receiptNumber))}
    ${fieldRow('देणगीदार', 'Donor', escapeHtml(receipt.donorName))}
    ${fieldRow('रक्कम', 'Amount', formatCurrency(receipt.donationAmount))}
    ${fieldRow(
      'प्रकार',
      'Category',
      `${category}${categoryEn && categoryEn !== category ? ` / ${categoryEn}` : ''}`
    )}
    ${fieldRow('दिनांक', 'Date', formatDate(receipt.donationDate))}
    ${fieldRow(
      'भरणा पद्धत',
      'Payment',
      `${payment}${paymentEn && paymentEn !== payment ? ` / ${paymentEn}` : ''}`
    )}
  </table>
  <p style="text-align:center;margin:24px 0 4px;font-size:14px;">आपल्या उदार देणगीबद्दल धन्यवाद.</p>
  <p style="text-align:center;margin:0;font-size:12px;font-style:italic;color:#777;">पारदर्शक देणगी, प्रत्येक ग्रामस्थांचा विश्वास.<br/>Transparent Donations, Trusted by Every Villager.</p>
</div>`;
};

export const buildReceiptPrintDocument = (receipt, settings = {}) => `<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="utf-8" />
  <title>पावती ${receipt.receiptNumber || ''}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    @page { margin: 16mm; }
    body { margin: 0; padding: 16px; background: #fff; }
  </style>
</head>
<body>
  ${buildReceiptCardHtml(receipt, settings)}
  <script>window.onload = function () { setTimeout(function () { window.print(); }, 350); };</script>
</body>
</html>`;
