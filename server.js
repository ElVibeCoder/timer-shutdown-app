const { exec } = require('child_process');
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON en las peticiones POST
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// Ruta para shutdown
app.post('/shutdown', (req, res) => {
  const minutes = parseInt(req.body.minutes, 10);
  if (isNaN(minutes) || minutes <= 0) {
    return res.status(400).send('Tiempo inválido');
  }
  const seconds = minutes * 60;

  const command = `shutdown /s /t ${seconds}`;
  console.log(`Ejecutando comando: ${command}`);

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Error al ejecutar shutdown:', error);
      return res.status(500).send('Error al programar apagado');
    }
    console.log(`Apagado programado en ${minutes} minutos`);
    res.send(`Apagado programado en ${minutes} minutos.`);
  });
});

// Inicia el servidor
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
