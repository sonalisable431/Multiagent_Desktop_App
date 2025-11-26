const path = require("path");
const { app, BrowserWindow } = require("electron");

const isDev = process.env.NODE_ENV !== "devlopment";
const isWindows = process.platform === "win32";

let mainWindow;  // <--- Keep the window instance globally

function createMainWindow() {
  mainWindow = new BrowserWindow({
    title: "Multi Agent Lambda",
    width: isDev ? 1000 : 500,
    height: 800,  // <-- Use lowercase "height", not "Height"
  });

  mainWindow.loadFile(path.join(__dirname, "./rendere/index.html"));

  // Open DevTools only in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  createMainWindow();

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
