CREATE TABLE clientes (
  id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL,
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
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
  FOREIGN KEY (id_profesional) REFERENCES profesionales(id_profesional),
  FOREIGN KEY (id_servicio) REFERENCES servicios(id_servicio)
);

DELETE FROM clientes;

INSERT INTO profesionales (nombre, especialidad, disponibilidad) VALUES
('María González', 'Corte y Peinado', true),
('Luciano Pérez', 'Barbería', true),
('Carolina Duarte', 'Coloración y Mechas', true),
('Sofía Ramírez', 'Manicuría y Pedicuría', true),
('Julián Torres', 'Barbería y Afeitado', true),
('Valentina Ruiz', 'Maquillaje Profesional', true),
('Gabriela Salcedo', 'Depilación Láser', true),
('Fernando López', 'Tratamientos Capilares', true);

INSERT INTO servicios (nombre, duracion, precio) VALUES
('Corte de Cabello Dama', '00:45:00', 5500.00),
('Corte de Cabello Caballero', '00:30:00', 4000.00),
('Corte + Barba', '00:45:00', 6500.00),
('Afeitado Tradicional', '00:25:00', 3000.00),
('Coloración Completa', '01:30:00', 15000.00),
('Mechas y Reflejos', '02:00:00', 22000.00),
('Peinado para Evento', '01:00:00', 9000.00),
('Manicuría Tradicional', '00:40:00', 3500.00),
('Pedicuría Completa', '00:50:00', 4000.00),
('Maquillaje Profesional', '01:15:00', 18000.00),
('Depilación Láser Axilas', '00:20:00', 8500.00),
('Tratamiento Capilar Hidratante', '00:45:00', 10000.00),
('Botox Capilar', '01:10:00', 18000.00),
('Keratina', '02:30:00', 25000.00);

INSERT INTO turnos (id_cliente, id_profesional, id_servicio, fecha) VALUES
(1, 1, 2, '04/11/2025');
