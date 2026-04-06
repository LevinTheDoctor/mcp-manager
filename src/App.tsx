import { useState, useEffect } from 'react'
import { HomeView } from './Views/HomeView.tsx'
import { SettingsView } from './Views/SettingsView.tsx'

// Alle möglichen Ansichten als eigener Typ — erweiterbar für später
type View = 'home' | 'settings'

function App() {
    const [currentView, setCurrentView] = useState<View>('home')

    // ⌘, öffnet Settings von überall — egal auf welchem View man gerade ist
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.metaKey && e.key === ',') {
                e.preventDefault()
                setCurrentView('settings')
            }
        }
        window.addEventListener('keydown', handler)
        // Cleanup: Event Listener wieder entfernen wenn App unmounted
        return () => window.removeEventListener('keydown', handler)
    }, []) // leeres Array = nur einmal beim ersten Render registrieren

    return (
        <>
            {currentView === 'home' && (
                <HomeView onSettings={() => setCurrentView('settings')} />
            )}
            {currentView === 'settings' && (
                <SettingsView onBack={() => setCurrentView('home')} />
            )}
        </>
    )
}

export default App