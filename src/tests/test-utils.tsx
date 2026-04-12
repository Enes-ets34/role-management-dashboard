import type { ReactElement, ReactNode } from 'react'
import type { RootState } from '@/app/store'
import { configureStore } from '@reduxjs/toolkit'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { sessionReducer } from '@/features/session/session.slice'
import { usersReducer } from '@/features/users/store/users.slice'

export function createTestStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: {
      session: sessionReducer,
      users: usersReducer,
    },
    preloadedState: preloadedState as RootState | undefined,
  })
}

type RenderWithStoreOptions = {
  preloadedState?: Partial<RootState>
}

export function renderWithStore(
  ui: ReactElement,
  { preloadedState }: RenderWithStoreOptions = {}
) {
  const store = createTestStore(preloadedState)
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  )
  return { store, ...render(ui, { wrapper: Wrapper }) }
}
