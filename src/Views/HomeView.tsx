import '../App.css'
import { useState } from 'react'
import { PlusIcon, Cog8ToothIcon, MagnifyingGlassCircleIcon } from '@heroicons/react/24/outline'
import { McpCol } from '../components/mcpCol.tsx'
import type { McpServer } from '../types/mcp.ts'

interface Props {
    servers: McpServer[]
    onSettings: () => void
    onCreate: () => void
    onEdit: (server: McpServer) => void
    onDelete: (id: string) => void
}

function fuzzyMatch(query: string, target: string): { matches: boolean; score: number } {
    if (!query) return { matches: true, score: 0 }
    const q = query.toLowerCase()
    const t = target.toLowerCase()

    // exact substring → highest score
    if (t.includes(q)) return { matches: true, score: 2 }

    // fuzzy: all chars of q must appear in order in t
    let qi = 0
    for (let i = 0; i < t.length && qi < q.length; i++) {
        if (t[i] === q[qi]) qi++
    }
    return { matches: qi === q.length, score: 1 }
}

export function HomeView({ servers, onSettings, onCreate, onEdit, onDelete }: Props) {
    const [query, setQuery] = useState('')

    const filtered = servers
        .map(s => ({ server: s, ...fuzzyMatch(query, s.name) }))
        .filter(r => r.matches)
        .sort((a, b) => b.score - a.score)
        .map(r => r.server)

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <header style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <MagnifyingGlassCircleIcon style={{
                        width: '16px', height: '16px',
                        position: 'absolute', left: '10px', top: '50%',
                        transform: 'translateY(-50%)', pointerEvents: 'none'
                    }} />
                    <input
                        placeholder="Search MCPs..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        style={{ paddingLeft: '32px', width: '100%' }}
                    />
                </div>
                <button onClick={onCreate}>
                    <PlusIcon style={{ width: '20px', height: '20px' }} />
                </button>
                <button onClick={onSettings}>
                    <Cog8ToothIcon style={{ width: '20px', height: '20px' }} />
                </button>
            </header>

            <main style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filtered.map(server => (
                    <McpCol
                        key={server.id}
                        server={server}
                        onEdit={() => onEdit(server)}
                        onDelete={() => onDelete(server.id)}
                    />
                ))}
            </main>
        </div>
    )
}
