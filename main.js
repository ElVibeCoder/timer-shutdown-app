const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');

function createWindow() {
  const win = new BrowserWindow({
    width: 450,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // Asegúrate de tener este archivo
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadFile(path.join(__dirname, 'public/index.html'));
}

app.whenReady().then(createWindow);

ipcMain.on('shutdown', (event, minutes) => {
  console.log(`Apagado programado en ${minutes} minutos`);
  exec(`shutdown -s -t ${minutes * 60}`, (err) => {
    if (err) {
      console.error('Error programando apagado:', err.message);
    }
  });
});

ipcMain.on('cancel-shutdown', () => {
  exec('shutdown -a', (err) => {
    if (err) {
      console.error('Error cancelando apagado:', err.message);
    } else {
      console.log('Apagado cancelado correctamente');
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
