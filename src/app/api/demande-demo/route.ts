import type { NextRequest } from 'next/server';
import { handleInquiry } from '@/features/inquiries/services/handle-inquiry';
export const runtime = 'nodejs';
export function POST(request: NextRequest) {
  return handleInquiry(request, 'demande-demo');
}
