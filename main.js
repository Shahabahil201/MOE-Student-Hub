const { app, BrowserWindow, shell, ipcMain } = require("electron");
const path = require("node:path");
const { fileURLToPath } = require("node:url");
const { roles, getRole, canAccessPage, canPerformAction } = require("./access-control");

let activeRole = "student";

function isTrustedSender(event) {
  try {
    return path.resolve(fileURLToPath(event.senderFrame.url)) === path.join(__dirname, "index.html");
  } catch {
    return false;
  }
}

function getSession() {
  const role = getRole(activeRole);
  return {
    role: activeRole,
    roleLabel: role.label,
    workspace: role.workspace,
    pages: [...role.pages],
    demo: true,
    availableRoles: Object.entries(roles).map(([id, details]) => ({
      id,
      label: details.label,
      workspace: details.workspace,
    })),
  };
}

ipcMain.handle("hub:get-session", event => {
  if (!isTrustedSender(event)) return { ok: false, message: "Untrusted application frame." };
  return getSession();
});

ipcMain.handle("hub:set-demo-role", (event, roleId) => {
  if (!isTrustedSender(event)) return { ok: false, message: "Untrusted application frame." };
  if (!getRole(roleId)) return { ok: false, message: "That demo role is not available." };
  activeRole = roleId;
  return { ok: true, session: getSession() };
});

ipcMain.handle("hub:load-page", (event, page) => {
  if (!isTrustedSender(event)) return { ok: false, message: "Untrusted application frame." };
  if (typeof page !== "string" || !canAccessPage(activeRole, page)) {
    return { ok: false, message: "Your current demo role cannot access that section." };
  }
  return { ok: true, page, role: activeRole, demo: true };
});

ipcMain.handle("hub:submit-action", (event, action) => {
  if (!isTrustedSender(event)) return { ok: false, message: "Untrusted application frame." };
  if (typeof action !== "string" || !canPerformAction(activeRole, action)) {
    return { ok: false, message: "Your current demo role cannot perform that action." };
  }
  return { ok: true, demo: true, message: "Demo action accepted. Nothing was sent or saved." };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 620,
    title: "MOE Student Hub",
    backgroundColor: "#f4f7fb",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    }
  });
  win.loadFile(path.join(__dirname, "index.html"));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
}
app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
