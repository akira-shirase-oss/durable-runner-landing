// Where the product's own pages live. APP_URL defaults to "/app" (same-origin unified deploy behind
// Caddy or durable-server --landing-dir) and can be overridden at build time via PUBLIC_APP_URL
// (e.g. "https://durable.404human.dev/app") when the landing page and SaaS app run on separate hosts.
const rawAppUrl = (import.meta.env.PUBLIC_APP_URL ?? '/app').replace(/\/+$/, '')

export const APP_URL = rawAppUrl
export const SIGN_IN_URL = `${APP_URL}/#/sign-in`
export const SIGN_UP_URL = `${APP_URL}/#/sign-up`
export const DASHBOARD_URL = `${APP_URL}/#/overview`

// The documentation site (quick start, concepts, the API, self-hosting and the changelog).
export const DOCS_URL = 'https://docs.durable-runner.404human.dev'

// The product repository.
export const REPO = 'https://github.com/akira-shirase-oss/durable-runner'
