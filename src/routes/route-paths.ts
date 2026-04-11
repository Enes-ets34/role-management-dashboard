export const ROUTES = {
  ROOT: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  PERMISSIONS: '/permissions',
  ACTIVITY: '/activity',
} as const

export const ROUTE_SEGMENTS = {
  DASHBOARD: 'dashboard',
  USERS: 'users',
  PERMISSIONS: 'permissions',
  ACTIVITY: 'activity',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]

export type RouteSegment = (typeof ROUTE_SEGMENTS)[keyof typeof ROUTE_SEGMENTS]
