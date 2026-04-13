export {}

declare global {
    interface Window {
        electron: {
            openFile: (startPath?: string) => Promise<string | null>
            openExecutable: (startPath?: string) => Promise<string | null>
            getConfigPath: () => Promise<string>
            setConfigPath: (path: string) => Promise<void>
            readConfig: () => Promise<{ ok: true; content: string } | { ok: false; error: string }>
            writeConfig: (content: string) => Promise<{ ok: true } | { ok: false; error: string }>
        }
    }
}
