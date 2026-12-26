'use client';

import { useEffect } from 'react';
import { tools } from '@/lib/mcp/tools';

type ModelContext = {
  registerTool: (
    tool: (typeof tools)[number] & {
      execute: (
        input: Record<string, unknown>,
        options?: { signal?: AbortSignal },
      ) => Promise<string>;
    },
    options: { signal: AbortSignal },
  ) => unknown;
};
type WithModelContext = { modelContext?: ModelContext };

async function callTool(
  name: string,
  input: Record<string, unknown>,
  signal?: AbortSignal,
) {
  const response = await fetch('/mcp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name, arguments: input },
    }),
    signal,
  });
  const { result, error } = await response.json();
  const text = result?.content[0].text ?? error.message;
  if (error || result.isError) throw new Error(text);
  return text as string;
}

/** WebMCP: gives the tools of our MCP server to the assistant of the browser.
 * Browsers without WebMCP, nearly all of them today, do nothing here. */
export function WebMcpTools() {
  useEffect(() => {
    // Chrome moved it from `navigator` to `document`.
    const context =
      (document as WithModelContext).modelContext ??
      (navigator as WithModelContext).modelContext;
    if (!context) return;
    const controller = new AbortController();
    for (const tool of tools)
      // An experimental API must never break the page.
      Promise.resolve()
        .then(() => {
          if (controller.signal.aborted) return;
          return context.registerTool(
            {
              ...tool,
              execute: (input, options) =>
                callTool(tool.name, input, options?.signal),
            },
            { signal: controller.signal },
          );
        })
        .catch(() => {});
    return () => controller.abort();
  }, []);
  return null;
}
