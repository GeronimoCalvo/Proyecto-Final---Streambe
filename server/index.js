const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DB_FILE = path.join(__dirname, 'vacaciones.db');
const db = new sqlite3.Database(DB_FILE);

// Listar solicitudes
app.get('/api/requests', (req, res) => {
  db.all('SELECT * FROM requests ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Crear solicitud
app.post('/api/requests', (req, res) => {
  const { name, days, start, comment } = req.body;
  if (!name || !days || !start) return res.status(400).json({ error: 'Faltan datos' });
  db.run(
    'INSERT INTO requests (name, days, start, comment) VALUES (?,?,?,?)',
    [name, days, start, comment],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM requests WHERE id = ?', [this.lastID], (e, row) => {
        if (e) return res.status(500).json({ error: e.message });
        res.json(row);
      });
    }
  );
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on port', PORT));
