import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User } from '@/features/users/types/user.types'

export type SessionState = {
  isAuthenticated: boolean
  currentUser: User | null
}

const initialState: SessionState = {
  isAuthenticated: false,
  currentUser: null,
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<User>) {
      state.isAuthenticated = true
      state.currentUser = action.payload
    },
    registerSuccess(state, action: PayloadAction<User>) {
      state.isAuthenticated = true
      state.currentUser = action.payload
    },
    logout(state) {
      state.isAuthenticated = false
      state.currentUser = null
    },
  },
})

export const { loginSuccess, registerSuccess, logout } = sessionSlice.actions
export const sessionReducer = sessionSlice.reducer
