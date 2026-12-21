import nextConfig from '../next.config';

export function GetBasePathFromConfig() {
  return nextConfig.basePath || ''
}