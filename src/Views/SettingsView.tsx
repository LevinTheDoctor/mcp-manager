import '../App.css'
import { FolderIcon, HomeIcon } from "@heroicons/react/24/outline"

interface Props {
    onBack: () => void
}

export function SettingsView({ onBack }: Props) {
    return (
        <>
            <header>
                <button onClick={onBack}><HomeIcon style={{ width: '16px', height: '16px' }} /></button>
            </header>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px' }}>
                <input placeholder="Pfad zur claude_desktop_config.json..." style={{ flex: 1 }} />
                <button><FolderIcon style={{ width: '16px', height: '16px' }} /></button>
            </div>

        </>
    )
}