import '../App.css'
import { useState } from 'react'
import { PlusIcon, Cog8ToothIcon, MagnifyingGlassCircleIcon } from '@heroicons/react/24/outline'
import { McpCol } from '../components/mcpCol.tsx'
import type { McpServer } from '../types/mcp.ts'

interface Props {
    onSettings: () => void
    onCreate: () => void
    onEdit: (server: McpServer) => void
}

export function HomeView({ onSettings, onCreate, onEdit }: Props) {
    const [servers] = useState<McpServer[]>([
        { id: '1', name: 'zotero', command: 'node', args: [] },
        { id: '2', name: 'github', command: 'npx', args: [] },
    ])

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <header style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <MagnifyingGlassCircleIcon style={{
                        width: '16px', height: '16px',
                        position: 'absolute', left: '10px', top: '50%',
                        transform: 'translateY(-50%)', pointerEvents: 'none'
                    }} />
                    <input placeholder="MCPs Durchsuchen... " style={{ paddingLeft: '32px', width: '100%' }} />
                </div>
                <button onClick={onCreate}>
                    <PlusIcon style={{ width: '20px', height: '20px' }} />
                </button>
                <button onClick={onSettings}>
                    <Cog8ToothIcon style={{ width: '20px', height: '20px' }} />
                </button>
            </header>

            <main style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {servers.map(server => (
                    <McpCol
                        key={server.id}
                        server={server}
                        onEdit={() => onEdit(server)}
                    />
                ))}
            </main>
        </div>
    )
}
