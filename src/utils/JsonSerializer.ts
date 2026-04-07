import type {McpServer} from "../types/mcp.ts";

interface RawJson{
    mcpServers: {
        [key: string]: {
            command: string;
            args?: string[];
            env?: Record<string, string>;
        }
    }
}

export function DeserializeJson(jraw: string): McpServer[]{
    const json:RawJson = JSON.parse(jraw);

    return Object.entries(json.mcpServers).map(([name, value])=>(
        {
            id: name,
            name,
            command: value.command,
            args: value.args ?? [],
            env: value.env,
        }
    ))
}

export function serializeConfig(servers: McpServer[]): string {
    const raw: RawJson = {
        mcpServers: {}
    }


    servers.forEach(server => {
        raw.mcpServers[server.name] = {
            command: server.command,
            args: server.args,
            ...(server.env && Object.keys(server.env).length > 0 && { env: server.env }) //Spread Operator entpacken eines objekt
        }
    })


    return JSON.stringify(raw, null, 2)
}