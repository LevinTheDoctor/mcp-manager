import { app, BrowserWindow } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const isDev = !app.isPackaged

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            // Sicherheit: Renderer-Prozess hat keinen direkten Node-Zugriff
            nodeIntegration: false,
            contextIsolation: true,
        }
    })

    if (isDev) {
        // Im Dev-Modus laden wir den Vite-Dev-Server
        win.loadURL('http://localhost:5173')
    } else {
        // Im Production-Modus laden wir den Build
        win.loadFile(path.join(__dirname, '../../dist/index.html'))
    }
}

app.whenReady().then(createWindow)

// macOS: App nicht beenden wenn letztes Fenster geschlossen wird
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
})
