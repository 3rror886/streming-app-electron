const { app, BrowserWindow } = require('electron');
const path = require('path');

function criarJanela() {
    const mainWindow = new BrowserWindow({
        width: 1280,
        height: 850,
        minWidth: 1000,
        minHeight: 700,
        title: 'CineFlux Premium Streaming',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    });

    // Remove the default menu bar for a cleaner, premium design
    mainWindow.removeMenu();

    mainWindow.loadFile('index.html');
}

app.whenReady().then(criarJanela);

