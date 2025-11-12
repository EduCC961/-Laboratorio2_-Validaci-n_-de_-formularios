const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta para insertar usuario
app.post('/api/usuarios', (req, res) => {
  const {
    nombre_completo,
    cedula,
    fecha_nacimiento,
    correo,
    pais,
    sexo,
    biografia,
    terminos_aceptados
  } = req.body;

  const sql = `
    INSERT INTO usuarios 
    (nombre_completo, cedula, fecha_nacimiento, correo, pais, sexo, biografia, terminos_aceptados)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [nombre_completo, cedula, fecha_nacimiento, correo, pais, sexo, biografia, terminos_aceptados ? 1 : 0],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Error al guardar en la base de datos' });
      }
      res.json({ message: 'Usuario guardado correctamente', id: this.lastID });
    }
  );
});

// Ruta para listar usuarios (verificar si guarda)
app.get('/api/usuarios', (req, res) => {
  db.all('SELECT * FROM usuarios ORDER BY creado_en DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error al obtener usuarios' });
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});
