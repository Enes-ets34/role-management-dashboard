import { configureStore } from '@reduxjs/toolkit'
import { sessionReducer } from '@/features/session/session.slice'
import { usersReducer } from '../features/users/store/users.slice'

export const store = configureStore({
  reducer: {
    session: sessionReducer,
    users: usersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
