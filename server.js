const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Very small in-memory "DB" just so the demo signup flow has somewhere to go.
const signups = [];

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Mirrors Netflix's real flow: landing page takes an email, then would hand off
// to a registration/payment step. Here we just validate + store it in memory.
app.post('/api/signup', (req, res) => {
  const { email } = req.body || {};

  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
  }

  if (signups.includes(email)) {
    return res.status(200).json({ ok: true, message: 'Welcome back! Continue to create your password.' });
  }

  signups.push(email);
  return res.status(201).json({ ok: true, message: 'Great! Continue to create your password.' });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

// Fallback to index.html for any other route (simple single-page behavior)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Netflix sign page running at http://localhost:${PORT}`);
});
