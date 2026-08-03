const Ticket = require('../models/Ticket');

exports.obtenerTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

exports.obtenerTicketPorId = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ mensaje: 'Ticket no encontrado' });
    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

exports.crearTicket = async (req, res) => {
  try {
    const nuevoTicket = new Ticket(req.body);
    const guardado = await nuevoTicket.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
};

exports.actualizarTicket = async (req, res) => {
  try {
    const actualizado = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(actualizado);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
};

exports.eliminarTicket = async (req, res) => {
  try {
    await Ticket.findByIdAndDelete(req.params.id);
    res.status(200).json({ mensaje: 'Ticket eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};