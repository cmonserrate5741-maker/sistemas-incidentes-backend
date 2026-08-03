const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');
require('dotenv').config();

const ticketRoutes = require('./routes/ticketRoutes');

const app = express();

app.use(express.json());
app.use(cors());

// Rutas de la API
app.use('/api/tickets', ticketRoutes);

// Iniciar Base de Datos Local en Memoria y Servidor
async function startServer() {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();

    await mongoose.connect(mongoUri);
    console.log('🟢 Base de datos conectada correctamente (Modo Local)');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Servidor listo en puerto ${PORT}`));
  } catch (error) {
    console.error('🔴 Error al conectar:', error);
  }
}

startServer();