import '../App.css'
import { useState } from 'react'
import { FolderIcon } from '@heroicons/react/24/outline'
import type { McpEditorProps, McpServer } from '../types/mcp.ts'

export function McpEdit({ server, onSave, onClose }: McpEditorProps) {
    const [draft, setDraft] = useState<Omit<McpServer, 'id'>>({
        name: server?.name ?? '',
        command: server?.command ?? '',
        args: server?.args ?? [],
        env: server?.env ?? {},
    })

    async function handleBrowseArgs() {
        const current = draft.args[0]
        const selected = await window.electron.openExecutable(current)
        if (selected) setDraft(d => ({ ...d, args: [selected] }))
    }

    function handleSave() {
        onSave({
            id: server?.id ?? crypto.randomUUID(),
            ...draft,
        })
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px', flex: 1 }}>
                <input
                    placeholder="Name"
                    value={draft.name}
                    onChange={e => setDraft(d => ({ ...d, name: e.target.value }))}
                />
                <input
                    placeholder="Command (z.B. node, npx)"
                    value={draft.command}
                    onChange={e => setDraft(d => ({ ...d, command: e.target.value }))}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                        placeholder="Args (kommagetrennt)"
                        value={draft.args.join(', ')}
                        onChange={e => setDraft(d => ({ ...d, args: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))}
                    />
                    <button onClick={handleBrowseArgs}>
                        <FolderIcon style={{ width: '16px', height: '16px' }} />
                    </button>
                </div>
            </div>
            <footer style={{ display: 'flex', gap: '12px' }}>
                <button onClick={onClose}>Abbrechen</button>
                <button onClick={handleSave}>Speichern</button>
            </footer>
        </div>
    )
}
