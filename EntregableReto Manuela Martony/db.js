const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "gastos.db");
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS Gastos (
      id INTEGER PRIMARY KEY,
      monto REAL,
      categoria TEXT,
      fecha TEXT,
      descripcion TEXT
    )
  `);

  db.run(
    `
    INSERT OR IGNORE INTO Gastos (id, monto, categoria, fecha, descripcion)
  VALUES
    (1, 2500.50, 'Alimentación', '2025-01-05', 'Supermercado'),
    (2, 1200.00, 'Transporte', '2025-01-08', 'Combustible'),
    (3, 3500.00, 'Vivienda', '2025-01-15', 'Alquiler'),
    (4, 1800.75, 'Alimentación', '2025-02-01', 'Restaurante familiar'),
    (5, 560.00, 'Transporte', '2025-02-03', 'Uber y taxis'),
    (6, 12500.00, 'Educación', '2025-02-05', 'Matrícula universidad'),
    (7, 3200.00, 'Alimentación', '2025-02-14', 'Compras del mes'),
    (8, 1500.00, 'Transporte', '2024-12-02', 'Mantenimiento auto'),
    (9, 4200.00, 'Salud', '2024-11-05', 'Odontología'),
    (10, 890.00, 'Alimentación', '2024-10-08', 'Panadería'),
    (11, 2800.00, 'Alimentación', '2024-09-10', 'Supermercado'),
    (12, 8900.00, 'Viajes', '2024-08-01', 'Pasajes avión'),
    (13, 890.00, 'Deportes', '2024-07-05', 'Gimnasio'),
    (14, 15800.00, 'Tecnología', '2024-06-05', 'Laptop nueva'),
    (15, 5200.00, 'Salud', '2024-05-08', 'Seguro médico')

  `,
    (err) => {
      if (err) console.error("Error insertando datos:", err);
      else console.log("Base de datos inicializada");
    },
  );
});

db.close();
