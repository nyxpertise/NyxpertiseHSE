import { vi } from 'vitest';

// Server-only modules are exercised in Vitest's Node environment.
vi.mock('server-only', () => ({}));
process.env.SITE_URL = 'https://example.com';
process.env.SITE_INDEXABLE = 'true';
