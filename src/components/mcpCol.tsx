import '../App.css'
import React from 'react'
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import type { McpServer } from '../types/mcp.ts'

interface Props {
    server: McpServer
    onEdit: () => void
    onDelete: () => void
}

export function McpCol({ server, onEdit, onDelete }: Props) {
    const ghostBtn: React.CSSProperties = {
        background: 'transparent',
        border: 'none',
        color: '#a09080',
        padding: '4px 6px',
        borderRadius: '6px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    }

    return (
        <div style={{
            background: '#221c17',
            border: '1px solid #3a3028',
            borderRadius: '10px',
            padding: '12px 16px',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontWeight: 500, fontSize: '15px', color: '#e8e0d8' }}>{server.name}</h3>
                <div style={{ display: 'flex', gap: '4px' }}>
                    <button style={ghostBtn} onClick={onEdit}
                        onMouseEnter={e => (e.currentTarget.style.color = '#d97757')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#a09080')}>
                        <PencilIcon style={{ width: '15px', height: '15px' }} />
                    </button>
                    <button style={ghostBtn} onClick={onDelete}
                        onMouseEnter={e => (e.currentTarget.style.color = '#d97757')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#a09080')}>
                        <TrashIcon style={{ width: '15px', height: '15px' }} />
                    </button>
                </div>
            </div>
        </div>
    )
}