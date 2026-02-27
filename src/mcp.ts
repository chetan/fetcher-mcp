import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { toolHandlers, tools } from "./tools/index.js";

export function createMcpServer() {
  const server = new McpServer(
    {
      name: "fetcher-mcp",
      version: "1.0.0",
      icons: [],
      websiteUrl: "https://github.com/modelcontextprotocol/typescript-sdk",
    },
    {
      capabilities: {
        logging: {},
        tools: {},
      },
    }
  );

  tools.forEach((tool) => {
    server.registerTool(tool.name, tool, toolHandlers[tool.name]);
  });

  return server;
}
