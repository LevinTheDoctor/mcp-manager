const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electron', {
    getConfigPath: () => ipcRenderer.invoke('store:getConfigPath'),
    setConfigPath: (path) => ipcRenderer.invoke('store:setConfigPath', path),
    openFile: (startPath) => ipcRenderer.invoke('dialog:openFile', startPath),
    openExecutable: (startPath) => ipcRenderer.invoke('dialog:openExecutable', startPath),
    readConfig: () => ipcRenderer.invoke('config:read'),
    writeConfig: (content) => ipcRenderer.invoke('config:write', content),
})
