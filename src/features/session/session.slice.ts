import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { UserRole } from '@/features/users/types/user'

export type SessionState = {
  currentNavRole: UserRole
}

const initialState: SessionState = {
  currentNavRole: 'Admin',
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setCurrentNavRole(state, action: PayloadAction<UserRole>) {
      state.currentNavRole = action.payload
    },
  },
})

export const { setCurrentNavRole } = sessionSlice.actions
export const sessionReducer = sessionSlice.reducer
