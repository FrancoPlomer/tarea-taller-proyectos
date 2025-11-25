import DB from 'better-sqlite3'

const db = DB('./database.db')

const getClientes = () => db.prepare('SELECT * FROM clientes').all();

const getClienteByCredentials = (credentials) =>{

  const perValuesCredentials = Object.entries(credentials);

  let queryResult;
  for(const [key, value] of perValuesCredentials) {
    const result = db.prepare(`SELECT * FROM clientes WHERE ${key} = ?`).get(value);
    if(result) {
      queryResult = {
        value,
        result
      };
      break;
    }
  }

  return queryResult;
}

const addCliente = (cliente) =>
  db.prepare(
    `INSERT INTO clientes (nombre, correo, contraseña)
     VALUES (@nombre, @correo, @contraseña)`
  ).run(cliente);

const updateCliente = (cliente) =>
  db.prepare(
    `UPDATE clientes
     SET nombre = @nombre, correo = @correo, telefono = @telefono, contraseña = @contraseña
     WHERE id_cliente = @id_cliente`
  ).run(cliente);

const deleteCliente = (id) =>
  db.prepare('DELETE FROM clientes WHERE id_cliente = ?').run(id);


// ---------- PROFESIONALES ----------
const getProfesionales = () => db.prepare('SELECT * FROM profesionales').all();

const addProfesional = (profesional) =>
  db.prepare(
    `INSERT INTO profesionales (id_profesional, nombre, especialidad, disponibilidad)
     VALUES (@id_profesional, @nombre, @especialidad, @disponibilidad)`
  ).run(profesional);


// ---------- SERVICIOS ----------
const getServicios = () => db.prepare('SELECT * FROM servicios').all();

const addServicio = (servicio) =>
  db.prepare(
    `INSERT INTO servicios (id_servicio, nombre, duracion, precio)
     VALUES (@id_servicio, @nombre, @duracion, @precio)`
  ).run(servicio);


// ---------- TURNOS ----------
const getTurnos = () =>
  db.prepare(
    `SELECT t.*, c.nombre AS cliente, p.nombre AS profesional, s.nombre AS servicio
     FROM turnos t
     JOIN clientes c ON t.id_cliente = c.id_cliente
     JOIN profesionales p ON t.id_profesional = p.id_profesional
     JOIN servicios s ON t.id_servicio = s.id_servicio`
  ).all();

const addTurno = (turno) =>
  db.prepare(
    `INSERT INTO turnos (id_cliente, id_profesional, id_servicio, fecha)
     VALUES (@id_cliente, @id_profesional, @id_servicio, @fecha)`
  ).run(turno);

export const queries = {
  getClientes,
  getClienteByCredentials,
  addCliente,
  updateCliente,
  deleteCliente,
  getProfesionales,
  addProfesional,
  getServicios,
  addServicio,
  getTurnos,
  addTurno,
};


