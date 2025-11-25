import express from 'express';
import cors from 'cors';
import { queries } from './queries.js';

const app = express();

app.use(cors());

app.use(express.json());

app.get('/clientes', (req, res) => res.json(queries.getClientes()));
app.post('/searchClient', async(req, res) => {
  try {
    const response = await queries.getClienteByCredentials(req.body);
    res.json(response).status(Boolean(response?.length) ? 200 : 204);
  } catch (error) {
    console.error(error)
  }
})
app.post('/clientes', async (req, res) => {
  try {
    await queries.addCliente(req.body);
    const user = await queries.getClienteByCredentials(req.body);
    res.json(user);
  } catch (error) {
    console.error(error)
  }
});

app.get('/profesionales', (req, res) => res.json(queries.getProfesionales()));

app.get('/servicios', (req, res) => res.json(queries.getServicios()));

app.get('/turnos', (req, res) => res.json(queries.getTurnos()));

app.listen(3001, () => console.log('Servidor en http://localhost:3001'));
