import { GetBasePathFromConfig } from '@/rpc/http-client'


export function conditionalPrependBasePath(url: string) {
  const basePath = GetBasePathFromConfig()
  if (url.startsWith('/')) {
    return `${basePath}${url}`
  }

  return url
}