import { fetcherFlowApi } from '@/app/utils/swr'
import { GetFlowHttpAddressFromEnv } from '@/rpc/http';
import { NextRequest } from 'next/server';


export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string[] }> }
) {
  const params = await context.params;
  let url = `/v1/${params.slug
    .map((x) => encodeURIComponent(x))
    .join('/')}`;
  if (request.nextUrl.searchParams?.size) {
    url += `?${request.nextUrl.searchParams}`;
  }
  return fetcherFlowApi(url, {
    cache: 'no-store',
  });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string[] }> }
) {
  const params = await context.params;
  return fetcherFlowApi(
    `/v1/${params.slug
      .map((x) => encodeURIComponent(x))
      .join('/')}`,
    {
      method: 'POST',
      cache: 'no-store',
      body: request.body,
      duplex: 'half',
    } as any
  );
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ slug: string[] }> }
) {
  const params = await context.params;
  let url = `/v1/${params.slug
    .map((x) => encodeURIComponent(x))
    .join('/')}`;
  if (request.nextUrl.searchParams?.size) {
    url += `?${request.nextUrl.searchParams}`;
  }
  return fetcherFlowApi(url, {
    method: 'DELETE',
    cache: 'no-store',
  });
}
