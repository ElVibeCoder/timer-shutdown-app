function startTimer() {
  const minutes = parseInt(document.getElementById('minutes').value);
  
  if (isNaN(minutes) || minutes <= 0) {
    document.getElementById('status').innerText = 'Por favor, ingresa un número válido de minutos.';
    return;
  }

  document.getElementById('status').innerText = `Apagado programado en ${minutes} minutos...`;

  fetch('http://localhost:3000/shutdown', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ minutes })
  })
  .then(response => response.text())
  .then(data => {
    document.getElementById('status').innerText = data;
  })
  .catch(err => {
    document.getElementById('status').innerText = 'Error al conectar con el servidor.';
    console.error(err);
  });
}
