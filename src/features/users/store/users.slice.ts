import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as usersApi from '../services/fake-users-api'
import type { NewUserInput, User, UserRole } from '../types/user'

export interface UsersState {
  users: User[]
  loading: {
    fetch: boolean
    mutation: boolean
  }
  error: string | null
}

const initialState: UsersState = {
  users: [],
  loading: { fetch: false, mutation: false },
  error: null,
}

const UI_ERROR = {
  fetchList:
    'Kullanıcılar yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.',
  addUser:
    'Kullanıcı eklenemedi. Bilgileri kontrol edip yeniden deneyebilirsiniz.',
  updateRole: 'Rol güncellenemedi. Lütfen tekrar deneyin.',
  deleteUser: 'Kullanıcı silinemedi. Lütfen tekrar deneyin.',
  unexpected:
    'Beklenmeyen bir hata oluştu. Lütfen kısa bir süre sonra tekrar deneyin.',
} as const

function toErrorMessage(value: unknown): string {
  if (typeof value === 'string') return value
  if (value instanceof Error) return value.message
  return UI_ERROR.unexpected
}

export const fetchUsers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>('users/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await usersApi.getUsers()
  } catch (e) {
    return rejectWithValue(toErrorMessage(e))
  }
})

export const addUser = createAsyncThunk<
  User,
  NewUserInput,
  { rejectValue: string }
>('users/add', async (payload, { rejectWithValue }) => {
  try {
    return await usersApi.addUser(payload)
  } catch (e) {
    return rejectWithValue(toErrorMessage(e))
  }
})

export const updateUserRole = createAsyncThunk<
  User,
  { id: string; role: UserRole },
  { rejectValue: string }
>('users/updateRole', async ({ id, role }, { rejectWithValue }) => {
  try {
    return await usersApi.updateUserRole(id, role)
  } catch (e) {
    return rejectWithValue(toErrorMessage(e))
  }
})

export const deleteUser = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('users/delete', async (id, { rejectWithValue }) => {
  try {
    await usersApi.deleteUser(id)
    return id
  } catch (e) {
    return rejectWithValue(toErrorMessage(e))
  }
})

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUsersError(state) {
      state.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading.fetch = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading.fetch = false
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading.fetch = false
        state.error =
          action.payload ?? action.error.message ?? UI_ERROR.fetchList
      })

      .addCase(addUser.pending, (state) => {
        state.loading.mutation = true
        state.error = null
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading.mutation = false
        state.users.push(action.payload)
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading.mutation = false
        state.error = action.payload ?? action.error.message ?? UI_ERROR.addUser
      })

      .addCase(updateUserRole.pending, (state) => {
        state.loading.mutation = true
        state.error = null
      })
      .addCase(updateUserRole.fulfilled, (state, action) => {
        state.loading.mutation = false
        const i = state.users.findIndex((u) => u.id === action.payload.id)
        if (i !== -1) state.users[i] = action.payload
      })
      .addCase(updateUserRole.rejected, (state, action) => {
        state.loading.mutation = false
        state.error =
          action.payload ?? action.error.message ?? UI_ERROR.updateRole
      })

      .addCase(deleteUser.pending, (state) => {
        state.loading.mutation = true
        state.error = null
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading.mutation = false
        state.users = state.users.filter((u) => u.id !== action.payload)
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading.mutation = false
        state.error =
          action.payload ?? action.error.message ?? UI_ERROR.deleteUser
      })
  },
})

export const { clearUsersError } = usersSlice.actions
export const usersReducer = usersSlice.reducer
