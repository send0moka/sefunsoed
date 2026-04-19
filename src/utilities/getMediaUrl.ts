import { getClientSideURL } from '@/utilities/getURL'

/**
 * Processes media resource URL to ensure proper formatting
 * @param url The original URL from the resource
 * @param cacheTag Optional cache tag to append to the URL
 * @returns Properly formatted URL with cache tag if provided
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  // Fix expired domain sefunsoed.site by redirecting to sefunsoed.vercel.app
  let processedUrl = url
  if (processedUrl.includes('sefunsoed.site')) {
    processedUrl = processedUrl.replace('sefunsoed.site', 'sefunsoed.vercel.app')
  }

  // Check if URL already has http/https protocol
  if (processedUrl.startsWith('http://') || processedUrl.startsWith('https://')) {
    return cacheTag ? `${processedUrl}?${cacheTag}` : processedUrl
  }

  // If URL starts with /media/, it's a relative path from our media route
  if (processedUrl.startsWith('/media/')) {
    const baseUrl = getClientSideURL()
    return cacheTag ? `${baseUrl}${processedUrl}?${cacheTag}` : `${baseUrl}${processedUrl}`
  }

  // Otherwise prepend client-side URL
  const baseUrl = getClientSideURL()
  return cacheTag ? `${baseUrl}${processedUrl}?${cacheTag}` : `${baseUrl}${processedUrl}`
}
