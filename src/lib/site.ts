/** Fallback public origin when the request host is missing. */
export const SITE_ORIGIN = 'https://guangdao.apps.grok.bot'

/** Absolute origin of the request, so Vercel and grok.bot each preview their own hero. */
export function originFromHost(hostHeader: string | null, protoHeader: string | null): string {
  const host = (hostHeader || '').split(',')[0]?.trim() ?? ''
  if (!/^[A-Za-z0-9.-]+(?::\d+)?$/.test(host)) return SITE_ORIGIN
  const proto = (protoHeader || '').split(',')[0]?.trim() === 'http' ? 'http' : 'https'
  return `${proto}://${host}`
}
