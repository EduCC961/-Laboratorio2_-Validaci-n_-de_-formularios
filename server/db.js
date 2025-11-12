const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./usuarios.db', (err) => {
  if (err) {
    console.error('❌ Error al conectar con la base de datos', err);
  } else {
    console.log('✅ Conectado a la base de datos SQLite');

    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre_completo TEXT NOT NULL,
      cedula TEXT NOT NULL,
      fecha_nacimiento TEXT NOT NULL,
      correo TEXT NOT NULL,
      pais TEXT NOT NULL,
      sexo TEXT NOT NULL,
      biografia TEXT NOT NULL,
      terminos_aceptados INTEGER NOT NULL,
      creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

module.exports = db;
