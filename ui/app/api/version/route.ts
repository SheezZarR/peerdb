import { fetcherFlowApi } from '@/app/utils/swr'

export const dynamic = 'force-dynamic';

// this should actually cache since it is a constant
export async function GET() {
  return fetcherFlowApi(`/v1/version`, {
    cache: 'force-cache',
  });
}
