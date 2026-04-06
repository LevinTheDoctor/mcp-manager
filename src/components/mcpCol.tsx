import '../App.css'
import { PencilIcon } from '@heroicons/react/24/outline'
import type { McpServer } from '../types/mcp.ts'

interface Props {
    server: McpServer
    onEdit: () => void
}

export function McpCol({ server, onEdit }: Props) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h3>{server.name}</h3>
            <button onClick={onEdit}>
                <PencilIcon style={{ width: '20px', height: '20px' }} />
            </button>
        </div>
    )
}