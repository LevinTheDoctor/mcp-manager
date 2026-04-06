// Grundlegendes Interface
export interface McpServer {
    id: string;
    name: string;
    command: string;
    args: string[];
    env?: Record<string, string>;
}

// Für den Editor: neuer Eintrag hat noch keine id
export type McpServerDraft = Omit<McpServer, 'id'>

// Was der Editor als Props bekommt
export interface McpEditorProps {
    server?: McpServer
    onSave: (server: McpServer) => void
    onClose: () => void
}