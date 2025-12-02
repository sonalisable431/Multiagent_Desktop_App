const path = require("path");
const { app, BrowserWindow, ipcMain, dialog } = require("electron");

const isDev = process.env.NODE_ENV !== "development";
const isWindows = process.platform === "win32";

let mainWindow;  // <--- Keep the window instance globally

function createMainWindow() {
  mainWindow = new BrowserWindow({
    title: "Multi Agent Lambda",
    width: isDev ? 1000 : 500,
    height: 800,  // <-- Use lowercase "height", not "Height"
    minWidth: 400,
    minHeight: 600,
    resizable: true,
    minimizable: true,
    maximizable: true,
    closable: true,
    frame: true,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, "./rendere/index.html"));

  // Open DevTools only in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  createMainWindow();

  ipcMain.handle('select-folder', () => {
    mainWindow.focus();
    const result = dialog.showOpenDialogSync(mainWindow, {
      properties: ['openDirectory']
    });
    return result ? result[0] : null;
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

// Quit when all windows closed (except macOS)
app.on("window-all-closed", () => {
  if (!isWindows) {
    app.quit();
  }
});
