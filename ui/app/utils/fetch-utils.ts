import { GetBasePathFromConfig } from '@/rpc/base-path'


export function conditionalPrependBasePath(url: string) {
  const basePath = GetBasePathFromConfig()
  if (url.startsWith('/')) {
    return `${basePath}${url}`
  }

  return url
}