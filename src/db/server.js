import express from 'express';
import cors from 'cors';
import { queries } from './queries.js';

const app = express();

app.use(cors());

app.use(express.json());

app.get('/clientes', (req, res) => res.json(queries.getClientes()));
app.post('/clientes', (req, res) => {
  try {
    queries.addCliente(req.body);
    res.json({ message: 'Cliente agregado' });
  } catch (error) {
    console.error(error)
  }
});

app.get('/profesionales', (req, res) => res.json(queries.getProfesionales()));
app.post('/profesionales', (req, res) => {
  queries.addProfesional(req.body);
  res.json({ message: 'Profesional agregado' });
});

app.get('/servicios', (req, res) => res.json(queries.getServicios()));
app.post('/servicios', (req, res) => {
  queries.addServicio(req.body);
  res.json({ message: 'Servicio agregado' });
});

app.get('/turnos', (req, res) => res.json(queries.getTurnos()));
app.post('/turnos', (req, res) => {
  queries.addTurno(req.body);
  res.json({ message: 'Turno agregado' });
});

app.listen(3001, () => console.log('Servidor en http://localhost:3001'));
