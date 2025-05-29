// renderer.js

const startBtn = document.getElementById('startBtn');
const minutesInput = document.getElementById('minutes');
const status = document.getElementById('status');
const stopBtn = document.getElementById('stopBtn');

startBtn.addEventListener('click', () => {
  const minutes = parseInt(minutesInput.value);

  if (isNaN(minutes) || minutes <= 0) {
    status.textContent = 'Por favor, ingresa un número válido de minutos.';
    return;
  }

  status.textContent = `Temporizador iniciado: ${minutes} minutos.`;

  // Envía el mensaje al main para iniciar apagado
  window.electronAPI.startShutdown(minutes);
});

// Registrar evento para cancelar apagado
if (stopBtn) {
  stopBtn.addEventListener('click', () => {
    window.electronAPI.cancelShutdown();
  });
}
