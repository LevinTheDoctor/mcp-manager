import '../App.css'
import {PencilIcon} from '@heroicons/react/24/outline'
import {McpServer} from "../types/mcp.ts";

function mcpCol(McpServer : McpServer) {

    return (
        <>
            <button><PencilIcon style={{ width: '20px', height: '20px' }}/></button>
        </>
        )
}
