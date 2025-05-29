const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  startShutdown: (minutes) => ipcRenderer.send('shutdown', minutes),
  cancelShutdown: () => ipcRenderer.send('cancel-shutdown')
});