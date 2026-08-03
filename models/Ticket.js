const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    descripcion: { type: String, required: true },
    prioridad: { type: String, enum: ['BAJA', 'MEDIA', 'ALTA'], default: 'MEDIA' },
    estado: { type: String, enum: ['ABIERTO', 'EN_PROCESO', 'RESUELTO'], default: 'ABIERTO' },
    usuarioReporta: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Ticket', TicketSchema);