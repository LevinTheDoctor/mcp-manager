import { useState, useEffect } from 'react'
import { HomeView } from './Views/HomeView.tsx'
import { SettingsView } from './Views/SettingsView.tsx'
import { EditView } from './Views/EditView.tsx'
import type { McpServer } from './types/mcp.ts'
import { DeserializeJson, serializeConfig } from './utils/JsonSerializer.ts'

type View = 'home' | 'settings' | 'edit'

async function loadServersFromDisk(): Promise<McpServer[]> {
    const result = await window.electron.readConfig()
    if (!result.ok) return []
    try {
        return DeserializeJson(result.content)
    } catch {
        return []
    }
}

function App() {
    const [currentView, setCurrentView] = useState<View>('home')
    const [editingServer, setEditingServer] = useState<McpServer | undefined>(undefined)
    const [servers, setServers] = useState<McpServer[]>([])

    useEffect(() => {
        void loadServersFromDisk().then(setServers)
    }, [])

    // ⌘, öffnet Settings von überall
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.metaKey && e.key === ',') {
                e.preventDefault()
                setCurrentView('settings')
            }
        }
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [])

    async function saveServers(updated: McpServer[]) {
        const content = serializeConfig(updated)
        await window.electron.writeConfig(content)
        setServers(updated)
    }

    function openEdit(server?: McpServer) {
        setEditingServer(server)
        setCurrentView('edit')
    }

    async function handleSave(server: McpServer) {
        const updated = servers.some(s => s.id === server.id)
            ? servers.map(s => s.id === server.id ? server : s)
            : [...servers, server]
        await saveServers(updated)
        setCurrentView('home')
    }

    async function handleDelete(id: string) {
        await saveServers(servers.filter(s => s.id !== id))
    }

    function handleSettingsBack() {
        void loadServersFromDisk().then(setServers)
        setCurrentView('home')
    }

    return (
        <>
            {currentView === 'home' && (
                <HomeView
                    servers={servers}
                    onSettings={() => setCurrentView('settings')}
                    onCreate={() => openEdit(undefined)}
                    onEdit={(server) => openEdit(server)}
                    onDelete={handleDelete}
                />
            )}
            {currentView === 'settings' && (
                <SettingsView onBack={handleSettingsBack} />
            )}
            {currentView === 'edit' && (
                <EditView
                    server={editingServer}
                    onBack={() => setCurrentView('home')}
                    onSave={handleSave}
                />
            )}
        </>
    )
}

export default App
