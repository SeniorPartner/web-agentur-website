const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Contact form endpoint
app.post('/api/kontakt', (req, res) => {
  const { name, email, phone, website, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Bitte füllen Sie alle Pflichtfelder aus.' });
  }

  // Log the inquiry (replace with email service or database in production)
  console.log('--- Neue Kontaktanfrage ---');
  console.log(`Name: ${name}`);
  console.log(`E-Mail: ${email}`);
  console.log(`Telefon: ${phone || '-'}`);
  console.log(`Website: ${website || '-'}`);
  console.log(`Nachricht: ${message}`);
  console.log('--------------------------');

  res.json({ success: true, message: 'Vielen Dank! Wir melden uns innerhalb von 24 Stunden.' });
});

// Fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
