const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("moeHub", {
  getSession: () => ipcRenderer.invoke("hub:get-session"),
  setDemoRole: role => ipcRenderer.invoke("hub:set-demo-role", role),
  loadPage: page => ipcRenderer.invoke("hub:load-page", page),
  submitAction: action => ipcRenderer.invoke("hub:submit-action", action),
});
