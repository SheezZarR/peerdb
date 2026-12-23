import { GetFlowHttpAddressFromEnv } from '@/rpc/http'
import { conditionalPrependBasePath } from './fetch-utils'
import { fetcher } from './fetcher'

export async function fetcherFlowApi(...args: [any]) {
  console.log()
  let addr = conditionalPrependBasePath(GetFlowHttpAddressFromEnv())
  
  const [requestedUrl, ...rest] = args
  addr = addr + requestedUrl
  console.log('something here ', addr)
  return await fetcher(addr, ...rest)
}


