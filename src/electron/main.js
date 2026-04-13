import { app, BrowserWindow, ipcMain, dialog } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'
import os from 'os'
import fs from 'fs/promises'
import Store from 'electron-store'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const isDev = !app.isPackaged

const store = new Store({
    schema: {
        configPath: {
            type: 'string',
            default: path.join(os.homedir(), 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json')
        }
    }
})

ipcMain.handle('store:getConfigPath', () => {
    return store.get('configPath')
})

ipcMain.handle('store:setConfigPath', (_, newPath) => {
    store.set('configPath', newPath)
})

ipcMain.handle('config:read', async () => {
    const configPath = store.get('configPath')
    try {
        const content = await fs.readFile(configPath, 'utf-8')
        return { ok: true, content }
    } catch (err) {
        return { ok: false, error: err.message }
    }
})

ipcMain.handle('config:write', async (_, content) => {
    const configPath = store.get('configPath')
    try {
        await fs.writeFile(configPath, content, 'utf-8')
        return { ok: true }
    } catch (err) {
        return { ok: false, error: err.message }
    }
})

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.cjs'),
        }
    })

    if (isDev) {
        win.loadURL('http://localhost:5173')
    } else {
        win.loadFile(path.join(__dirname, '../../dist/index.html'))
    }
}

// IPC: JSON-Datei wählen (für Config-Pfad)
ipcMain.handle('dialog:openFile', async (_, startPath) => {
    const defaultPath = startPath ? path.dirname(startPath) : app.getPath('appData')
    const { canceled, filePaths } = await dialog.showOpenDialog({
        properties: ['openFile'],
        filters: [{ name: 'JSON', extensions: ['json'] }],
        defaultPath,
    })
    return canceled ? null : filePaths[0]
})

// IPC: Beliebige Datei/Executable wählen (für MCP-Command)
ipcMain.handle('dialog:openExecutable', async (_, startPath) => {
    const options = { properties: ['openFile'] }
    if (startPath) options.defaultPath = path.dirname(startPath)
    const { canceled, filePaths } = await dialog.showOpenDialog(options)
    return canceled ? null : filePaths[0]
})

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
