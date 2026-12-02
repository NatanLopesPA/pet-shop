const express = require('express');
const cors = require('cors');
const storeRoutes = require('./routes/storeRoutes');

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'pet-amigo-backend' }));
app.use('/api', storeRoutes);
app.use((req, res) => res.status(404).json({ error: `Rota não encontrada: ${req.method} ${req.path}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Erro interno do servidor.' });
});

module.exports = app;
