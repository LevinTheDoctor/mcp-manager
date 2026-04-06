import '../App.css'
import { useState } from 'react'
import { FolderIcon, HomeIcon } from "@heroicons/react/24/outline"

interface Props {
    onBack: () => void
}

export function SettingsView({ onBack }: Props) {
    const [configPath, setConfigPath] = useState('')

    async function handleBrowse() {
        const selected = await window.electron.openFile()
        if (selected) setConfigPath(selected)
    }

    return (
        <>
            <header>
                <button onClick={onBack}><HomeIcon style={{ width: '16px', height: '16px' }} /></button>
            </header>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
                <input
                    value={configPath}
                    onChange={e => setConfigPath(e.target.value)}
                    placeholder="Pfad zur claude_desktop_config.json..."
                    style={{ flex: 1 }}
                />
                <button onClick={handleBrowse}>
                    <FolderIcon style={{ width: '16px', height: '16px' }} />
                </button>
            </div>
        </>
    )
}
