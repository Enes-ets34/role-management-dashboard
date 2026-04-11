import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User, UserRole } from '@/features/users/types/user.types'

export type SessionState = {
  currentNavRole: UserRole
  isAuthenticated: boolean
  currentUser: User | null
}

const initialState: SessionState = {
  currentNavRole: 'Admin',
  isAuthenticated: false,
  currentUser: null,
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setCurrentNavRole(state, action: PayloadAction<UserRole>) {
      state.currentNavRole = action.payload
    },
    login(state, action: PayloadAction<User>) {
      state.isAuthenticated = true
      state.currentUser = action.payload
    },
    logout(state) {
      state.isAuthenticated = false
      state.currentUser = null
    },
  },
})

export const { setCurrentNavRole, login, logout } = sessionSlice.actions
export const sessionReducer = sessionSlice.reducer
