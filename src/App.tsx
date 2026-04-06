import { useState, useEffect } from 'react'
import { HomeView } from './Views/HomeView.tsx'
import { SettingsView } from './Views/SettingsView.tsx'
import { EditView } from './Views/EditView.tsx'
import type { McpServer } from './types/mcp.ts'

type View = 'home' | 'settings' | 'edit'

function App() {
    const [currentView, setCurrentView] = useState<View>('home')
    const [editingServer, setEditingServer] = useState<McpServer | undefined>(undefined)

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

    function openEdit(server?: McpServer) {
        setEditingServer(server)
        setCurrentView('edit')
    }

    function handleSave(server: McpServer) {
        // TODO: Server-Liste persistieren
        console.log('saved:', server)
        setCurrentView('home')
    }

    return (
        <>
            {currentView === 'home' && (
                <HomeView
                    onSettings={() => setCurrentView('settings')}
                    onCreate={() => openEdit(undefined)}
                    onEdit={(server) => openEdit(server)}
                />
            )}
            {currentView === 'settings' && (
                <SettingsView onBack={() => setCurrentView('home')} />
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
