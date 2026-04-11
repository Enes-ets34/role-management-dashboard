import type { RootState } from '@/app/store'

export const selectCurrentNavRole = (state: RootState) =>
  state.session.currentNavRole
