import '../App.css'
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import type { McpServer } from '../types/mcp.ts'

interface Props {
    server: McpServer
    onEdit: () => void
    onDelete: () => void
}

export function McpCol({ server, onEdit, onDelete }: Props) {
    return (
        <div style={{
            background: '#1e2030',
            border: '1px solid #2a2a2a',
            borderRadius: '12px',
            padding: '12px 16px',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontWeight: 500, fontSize: '15px' }}>{server.name}</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={onEdit}>
                        <PencilIcon style={{ width: '16px', height: '16px' }} />
                    </button>
                    <button onClick={onDelete}>
                        <TrashIcon style={{ width: '16px', height: '16px' }} />
                    </button>
                </div>
            </div>
        </div>
    )
}