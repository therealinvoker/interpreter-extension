/**
 * Wire / identity name prefixes for a coordinated rename.
 * Display brand lives in brand.ts; Chrome extension IDs stay hardcoded and are
 * not part of this module. Defaults match today's Bolt product wire names even
 * when this package barely consumes them yet.
 */
export type Wire = {
  routePrefix: string
  headerPrefix: string
  envPrefix: string
  urlScheme: string
  lanePrefix: string
}

export const wire: Wire = {
  routePrefix: 'bowline',
  headerPrefix: 'x-bolt-',
  envPrefix: 'BOLT_',
  urlScheme: 'bowline',
  lanePrefix: 'bolt',
}

/** `/bowline/...` path used by sibling services; kept here for a single flip. */
export function apiRoute(path: string, w: Wire = wire): string {
  const trimmed = path.replace(/^\/+/, '')
  return `/${w.routePrefix}${trimmed ? `/${trimmed}` : ''}`
}

/** `x-bolt-<suffix>` header name. */
export function headerName(suffix: string, w: Wire = wire): string {
  const clean = suffix.replace(/^x-bolt-/i, '').replace(/^-+/, '')
  return `${w.headerPrefix}${clean}`
}

/** `BOLT_<SUFFIX>` environment variable name. */
export function envName(suffix: string, w: Wire = wire): string {
  const clean = suffix.replace(/^BOLT_/i, '').replace(/^_+/, '')
  return `${w.envPrefix}${clean}`
}

/** `bolt://...` deep link. */
export function schemeUrl(path: string, w: Wire = wire): string {
  const trimmed = path.replace(/^\/+/, '')
  return `${w.urlScheme}://${trimmed}`
}

/** `bolt-auto` / `bolt-fast` style lane id. */
export function laneName(suffix: string, w: Wire = wire): string {
  const clean = suffix.replace(/^-+/, '')
  return `${w.lanePrefix}-${clean}`
}

/**
 * DOM id for the in-page "agent is working" pill. Default stays
 * `__bowline-agent-working-indicator`.
 */
export function agentWorkingIndicatorId(w: Wire = wire): string {
  return `__${w.routePrefix}-agent-working-indicator`
}

/** Snapshot of derived wire strings used by tests / build checks. */
export function defaultWireDerived(w: Wire = wire) {
  return {
    routePrefix: w.routePrefix,
    headerPrefix: w.headerPrefix,
    envPrefix: w.envPrefix,
    urlScheme: w.urlScheme,
    lanePrefix: w.lanePrefix,
    apiRouteRoot: apiRoute('', w),
    apiRouteExample: apiRoute('mcp/agent', w),
    headerExample: headerName('request-id', w),
    envExample: envName('PUBLIC_DOMAIN', w),
    schemeExample: schemeUrl('open', w),
    laneExample: laneName('auto', w),
    agentWorkingIndicatorId: agentWorkingIndicatorId(w),
  }
}
