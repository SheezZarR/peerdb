import { conditionalPrependBasePath } from './fetch-utils'


export async function fetcher(...args: [any]) {
  if (args.length < 1) {
    throw Error('Calling fetcher with no arguments is not allowed')
  }

  let [reqUrl, ...rest] = args
  console.log('Requesting with url', reqUrl)
  const res = await fetch(conditionalPrependBasePath(reqUrl), ...rest)
  return res.json()
}
