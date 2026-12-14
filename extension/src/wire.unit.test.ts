import { describe, expect, test } from 'vitest'
import {
  wire,
  apiRoute,
  headerName,
  envName,
  schemeUrl,
  laneName,
  agentWorkingIndicatorId,
  defaultWireDerived,
  type Wire,
} from './wire'

describe('wire defaults', () => {
  test('should keep today\'s Bolt wire prefixes', () => {
    expect(wire).toEqual({
      routePrefix: 'bowline',
      headerPrefix: 'x-bowline-',
      envPrefix: 'BOWLINE_',
      urlScheme: 'bowline',
      lanePrefix: 'bowline',
    })
    expect(defaultWireDerived()).toEqual({
      routePrefix: 'bowline',
      headerPrefix: 'x-bowline-',
      envPrefix: 'BOWLINE_',
      urlScheme: 'bowline',
      lanePrefix: 'bowline',
      apiRouteRoot: '/bowline',
      apiRouteExample: '/bowline/mcp/agent',
      headerExample: 'x-bowline-request-id',
      envExample: 'BOWLINE_PUBLIC_DOMAIN',
      schemeExample: 'bowline://open',
      laneExample: 'bowline-auto',
      agentWorkingIndicatorId: '__bowline-agent-working-indicator',
    })
  })

  test('should flow changed wire values through every helper', () => {
    const next: Wire = {
      routePrefix: 'acme',
      headerPrefix: 'x-acme-',
      envPrefix: 'ACME_',
      urlScheme: 'acme',
      lanePrefix: 'acme',
    }
    expect(apiRoute('mcp/agent', next)).toBe('/acme/mcp/agent')
    expect(headerName('request-id', next)).toBe('x-acme-request-id')
    expect(envName('PUBLIC_DOMAIN', next)).toBe('ACME_PUBLIC_DOMAIN')
    expect(schemeUrl('open', next)).toBe('acme://open')
    expect(laneName('auto', next)).toBe('acme-auto')
    expect(agentWorkingIndicatorId(next)).toBe('__acme-agent-working-indicator')
    expect(defaultWireDerived(next)).toMatchObject({
      apiRouteExample: '/acme/mcp/agent',
      headerExample: 'x-acme-request-id',
      envExample: 'ACME_PUBLIC_DOMAIN',
      schemeExample: 'acme://open',
      laneExample: 'acme-auto',
      agentWorkingIndicatorId: '__acme-agent-working-indicator',
    })
  })
})
