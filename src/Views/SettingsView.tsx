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
            <div style={{ position: 'relative', flex: 1 }}>
                <input placeholder="Pfad zur claude_desktop_config.json..." style={{ paddingLeft: '32px', width: '100%' }} />
            </div>
            <button><FolderIcon style={{ width: '16px', height: '16px' }} /></button>
        </>
    )
}