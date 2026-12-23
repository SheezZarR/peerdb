import { conditionalPrependBasePath } from './fetch-utils'


export async function fetcher(...args: [any]) {
  if (args.length < 1) {
    throw Error('Calling fetcher with no arguments is not allowed')
  }

  let [reqUrl, ...rest] = args
  console.log('Request url', reqUrl)
  const finalUrl = conditionalPrependBasePath(reqUrl)
  const res = await fetch(finalUrl, ...rest)

  return res.json()
}
