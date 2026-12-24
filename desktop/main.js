// Application PC (Windows) : ouvre l'application locale dans une fenêtre, sans internet ni serveur.
const { app, BrowserWindow, shell, Menu } = require("electron");
const path = require("path");
function createWindow() {
  const w = new BrowserWindow({
    width: 1280, height: 850, minWidth: 380, minHeight: 600, backgroundColor: "#f8fafc",
    title: "PRISME — Plateforme de Ressources de l'IEPP", icon: path.join(__dirname, "www", "icon-512.png"),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, "www", "index.html"));
  const external = url => { if (/^(https:|mailto:|tel:)/.test(url)) shell.openExternal(url); };
  w.webContents.setWindowOpenHandler(({ url }) => { external(url); return { action: "deny" }; });   // WhatsApp, e-mail, téléphone, liens de paiement
  w.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file://")) { e.preventDefault(); external(url); } });
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(createWindow);
  app.on("window-all-closed", () => app.quit());
}
