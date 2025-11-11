CREATE TABLE clientes (
  id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL,
  telefono TEXT,
  contraseña TEXT NOT NULL
);

CREATE TABLE profesionales (
  id_profesional INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  especialidad TEXT NOT NULL,
  disponibilidad BOOLEAN NOT NULL
);

CREATE TABLE servicios (
  id_servicio INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  duracion TIME NOT NULL,
  precio DECIMAL(10,2) NOT NULL
);

CREATE TABLE turnos (
  id_turno INTEGER PRIMARY KEY AUTOINCREMENT,
  id_cliente INTEGER NOT NULL,
  id_profesional INTEGER NOT NULL,
  id_servicio INTEGER NOT NULL,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
  FOREIGN KEY (id_profesional) REFERENCES profesionales(id_profesional),
  FOREIGN KEY (id_servicio) REFERENCES servicios(id_servicio)
);
