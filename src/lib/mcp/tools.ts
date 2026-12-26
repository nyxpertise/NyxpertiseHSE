/** What assistants can do, through the MCP server and in the browser. */
const annotations = { readOnlyHint: true, openWorldHint: false };
export const tools = [
  {
    name: 'search_pages',
    title: 'Search the site',
    description:
      'Find pages of NYXPERTISE HSE (consulting, audit, training, ISO certification support and HSE compliance in Morocco). Returns titles, addresses and descriptions.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          minLength: 2,
          maxLength: 200,
          description: 'Words to look for, for example "ISO 45001 audit".',
        },
        language: {
          type: 'string',
          enum: ['fr', 'en'],
          description: 'Language of the pages. French by default.',
        },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations,
  },
  {
    name: 'get_contact',
    title: 'Contact details',
    description:
      'Phone, e-mail, address and quote request page of NYXPERTISE HSE.',
    inputSchema: { type: 'object', additionalProperties: false },
    annotations,
  },
];
