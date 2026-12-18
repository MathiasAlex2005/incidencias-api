const express = require('express');
const logger = require('./middleware/logger');
const incidenciasRouter = require('./routes/incidencias');

const app = express();

app.use(express.json());
app.use(logger);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    servicio: 'incidencias-api',
    estado: 'OK',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/incidencias', incidenciasRouter);

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      error: 'Solicitud inválida',
      detalle: ['El cuerpo de la solicitud debe ser JSON válido']
    });
  }
  return next(error);
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    detalle: `${req.method} ${req.originalUrl}`
  });
});

module.exports = app;
