const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────
//  ARREGLO EN MEMORIA — base de datos simulada
// ─────────────────────────────────────────────
let reservas = [
  {
    id: 1,
    nombreCliente: "Carlos Pérez",
    cancha: "Cancha 1",
    fecha: "2025-06-10",
    horaInicio: "08:00",
    horaFin: "09:00",
    estado: "confirmada"
  },
  {
    id: 2,
    nombreCliente: "Andrés García",
    cancha: "Cancha 2",
    fecha: "2025-06-10",
    horaInicio: "10:00",
    horaFin: "11:00",
    estado: "pendiente"
  },
  {
    id: 3,
    nombreCliente: "Luis Martínez",
    cancha: "Cancha 1",
    fecha: "2025-06-11",
    horaInicio: "15:00",
    horaFin: "16:00",
    estado: "confirmada"
  }
];

let nextId = 4; // contador autoincremental

// ─────────────────────────────────────────────
//  GET /reservas — Obtener todas las reservas
// ─────────────────────────────────────────────
app.get('/reservas', (req, res) => {
  res.status(200).json({
    success: true,
    total: reservas.length,
    data: reservas
  });
});

// ─────────────────────────────────────────────
//  GET /reservas/:id — Obtener una reserva por ID
// ─────────────────────────────────────────────
app.get('/reservas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const reserva = reservas.find(r => r.id === id);

  if (!reserva) {
    return res.status(404).json({
      success: false,
      message: `No se encontró una reserva con id ${id}`
    });
  }

  res.status(200).json({
    success: true,
    data: reserva
  });
});

// ─────────────────────────────────────────────
//  POST /reservas — Crear una nueva reserva
// ─────────────────────────────────────────────
app.post('/reservas', (req, res) => {
  const { nombreCliente, cancha, fecha, horaInicio, horaFin, estado } = req.body;

  // Validación de campos obligatorios
  if (!nombreCliente || !cancha || !fecha || !horaInicio || !horaFin) {
    return res.status(400).json({
      success: false,
      message: 'Los campos nombreCliente, cancha, fecha, horaInicio y horaFin son obligatorios'
    });
  }

  const nuevaReserva = {
    id: nextId++,
    nombreCliente,
    cancha,
    fecha,
    horaInicio,
    horaFin,
    estado: estado || 'pendiente'
  };

  reservas.push(nuevaReserva);

  res.status(201).json({
    success: true,
    message: 'Reserva creada exitosamente',
    data: nuevaReserva
  });
});

// ─────────────────────────────────────────────
//  PUT /reservas/:id — Actualizar una reserva
// ─────────────────────────────────────────────
app.put('/reservas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = reservas.findIndex(r => r.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `No se encontró una reserva con id ${id}`
    });
  }

  const { nombreCliente, cancha, fecha, horaInicio, horaFin, estado } = req.body;

  // Actualizar solo los campos que vengan en el body
  reservas[index] = {
    ...reservas[index],
    ...(nombreCliente && { nombreCliente }),
    ...(cancha       && { cancha }),
    ...(fecha        && { fecha }),
    ...(horaInicio   && { horaInicio }),
    ...(horaFin      && { horaFin }),
    ...(estado       && { estado })
  };

  res.status(200).json({
    success: true,
    message: 'Reserva actualizada exitosamente',
    data: reservas[index]
  });
});

// ─────────────────────────────────────────────
//  DELETE /reservas/:id — Eliminar una reserva
// ─────────────────────────────────────────────
app.delete('/reservas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = reservas.findIndex(r => r.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `No se encontró una reserva con id ${id}`
    });
  }

  const eliminada = reservas.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: 'Reserva eliminada exitosamente',
    data: eliminada
  });
});

// ─────────────────────────────────────────────
//  Ruta raíz — verificar que la API está activa
// ─────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: '⚽ API de Reservas de Canchas de Fútbol',
    version: '1.0.0',
    endpoints: {
      'GET    /reservas':      'Listar todas las reservas',
      'GET    /reservas/:id':  'Obtener una reserva por ID',
      'POST   /reservas':      'Crear una nueva reserva',
      'PUT    /reservas/:id':  'Actualizar una reserva',
      'DELETE /reservas/:id':  'Eliminar una reserva'
    }
  });
});

app.listen(PORT, () => {
  console.log(`⚽ API corriendo en http://localhost:${PORT}`);
});