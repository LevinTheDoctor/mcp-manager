export {}

declare global {
    interface Window {
        electron: {
            openFile: (startPath?: string) => Promise<string | null>
            openExecutable: (startPath?: string) => Promise<string | null>
            getConfigPath: () => Promise<string>
            setConfigPath: (path: string) => Promise<void>
        }
    }
}
