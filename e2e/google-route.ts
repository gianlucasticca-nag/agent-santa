import type { Page } from '@playwright/test'
import { GOOGLE_ROUTE_URL } from '../src/data/google-route'
import { sampleGoogleResponse } from '../src/data/google-route.sample'

const isGoogleRoute = (url: URL) => url.href === GOOGLE_ROUTE_URL

/** Serves the synthetic Google-shaped response so browser tests never use the network. */
export const serveSampleRoute = (page: Page) =>
  page.route(isGoogleRoute, route => route.fulfill({ json: sampleGoogleResponse }))

/** Simulates the Google route being unreachable. */
export const failGoogleRoute = (page: Page) =>
  page.route(isGoogleRoute, route => route.abort('internetdisconnected'))

export const isMockedRequest = (url: string) => url === GOOGLE_ROUTE_URL
