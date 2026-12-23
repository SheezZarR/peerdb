import { GetBasePathFromConfig } from '@/rpc/http-client'


export function conditionalPrependBasePath(url: string) {
  const basePath = GetBasePathFromConfig()
  console.log('Working with ', url)
  if (url.startsWith('/')) {
    return `${basePath}${url}`
  }

  return url
}