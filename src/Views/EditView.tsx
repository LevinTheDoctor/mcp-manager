import '../App.css'
import { HomeIcon } from '@heroicons/react/24/outline'
import { McpEdit } from '../components/mcpEdit.tsx'
import type { McpServer } from '../types/mcp.ts'

interface Props {
    server?: McpServer
    onBack: () => void
    onSave: (server: McpServer) => void
}

export function EditView({ server, onBack, onSave }: Props) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <header style={{ display: 'flex', alignItems: 'center', padding: '12px 16px' }}>
                <button onClick={onBack}>
                    <HomeIcon style={{ width: '16px', height: '16px' }} />
                </button>
            </header>
            <McpEdit server={server} onSave={onSave} onClose={onBack} />
        </div>
    )
}
