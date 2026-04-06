import '../App.css'
import { useState } from 'react'
import type { McpEditorProps, McpServer } from '../types/mcp.ts'

export function McpEdit({ server, onSave, onClose }: McpEditorProps) {
    const [draft, setDraft] = useState<Omit<McpServer, 'id'>>({
        name: server?.name ?? '',
        command: server?.command ?? '',
        args: server?.args ?? [],
        env: server?.env ?? {},
    })

    function handleSave() {
        onSave({
            id: server?.id ?? crypto.randomUUID(),
            ...draft,
        })
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px' }}>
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
            <input
                placeholder="Args (kommagetrennt)"
                value={draft.args.join(', ')}
                onChange={e => setDraft(d => ({ ...d, args: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={handleSave}>Speichern</button>
                <button onClick={onClose}>Abbrechen</button>
            </div>
        </div>
    )
}
