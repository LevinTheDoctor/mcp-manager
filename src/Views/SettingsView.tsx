import '../App.css'
import { useState, useEffect } from 'react'
import { FolderIcon, HomeIcon } from "@heroicons/react/24/outline"

interface Props {
    onBack: () => void
}

export function SettingsView({ onBack }: Props) {
    const [configPath, setConfigPath] = useState('')

    useEffect(() => {
        window.electron.getConfigPath().then(setConfigPath)
    }, [])

    async function handleBrowse() {
        const selected = await window.electron.openFile(configPath)
        if (selected) {
            setConfigPath(selected)
            window.electron.setConfigPath(selected)
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setConfigPath(e.target.value)
        window.electron.setConfigPath(e.target.value)
    }

    return (
        <>
            <header>
                <button onClick={onBack}><HomeIcon style={{ width: '16px', height: '16px' }} /></button>
            </header>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
                <input
                    value={configPath}
                    onChange={handleChange}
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
