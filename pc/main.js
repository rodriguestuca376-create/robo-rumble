const { app, BrowserWindow } = require('electron');

function criarJanela() {
  const w = new BrowserWindow({
    width: 1280,
    height: 720,
    backgroundColor: '#16213e',
    autoHideMenuBar: true,
    title: 'Robo Rumble'
  });
  w.removeMenu();
  w.loadFile('www/index.html');
  // F11 liga e desliga a tela cheia
  w.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      w.setFullScreen(!w.isFullScreen());
      e.preventDefault();
    }
  });
}

app.whenReady().then(criarJanela);
app.on('window-all-closed', () => app.quit());
