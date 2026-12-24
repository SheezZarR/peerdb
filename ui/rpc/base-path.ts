import nextConfig from '../next.config';

export function GetBasePathFromConfig(): string {
    return nextConfig.basePath || '';
}