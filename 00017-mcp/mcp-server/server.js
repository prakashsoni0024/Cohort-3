import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod";


const EVENTS = []

// ── MCP server ───────────────────────────────────────────────
const server = new McpServer({ name: "calendar-server", version: "1.0.0" });


server.registerTool(
    "create_event",
    {
        description: "Create a new event in the calendar",
        inputSchema: z.object({
            title: z.string().describe("The title of the event"),
            start: z.string().describe("The start time of the event in ISO 8601 format"),
            end: z.string().describe("The end time of the event in ISO 8601 format"),
        })
    },
     async ({ title, start, end }) => {

        const event = { title, start, end };
        EVENTS.push(event);
        return {
            content: [
                {
                    type: "text",
                    text: `Event created: ${title} from ${start} to ${end}`
                }
            ]
        }
    }
)

const transport = new StdioServerTransport();
await server.connect(transport);