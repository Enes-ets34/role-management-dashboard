import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as usersApi from '../services/fake-users-api'
import type {
  ListUsersParams,
  NewUserInput,
  User,
  UserAccountStatus,
  UserDirectorySummary,
  UserGender,
  UserRole,
} from '../types/user.types'

export type UsersListState = {
  items: User[]
  total: number
  page: number
  pageSize: number
  appliedSearch: string
  appliedRoles: UserRole[]
  appliedStatuses: UserAccountStatus[]
  appliedGenders: UserGender[]
  appliedDepartment: string | 'all'
  appliedAgeMin?: number
  appliedAgeMax?: number
}

export interface UsersState {
  list: UsersListState
  summary: UserDirectorySummary | null
  loading: {
    fetch: boolean
    mutation: boolean
  }
  error: string | null
}

const emptyList = (): UsersListState => ({
  items: [],
  total: 0,
  page: 1,
  pageSize: 5,
  appliedSearch: '',
  appliedRoles: [],
  appliedStatuses: [],
  appliedGenders: [],
  appliedDepartment: 'all',
  appliedAgeMin: undefined,
  appliedAgeMax: undefined,
})

const initialState: UsersState = {
  list: emptyList(),
  summary: null,
  loading: { fetch: false, mutation: false },
  error: null,
}

const UI_ERROR = {
  fetchList:
    'Kullanıcılar yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.',
  fetchSummary: 'Özet verileri yüklenemedi. Lütfen tekrar deneyin.',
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
  {
    list: Awaited<ReturnType<typeof usersApi.listUsers>>
    summary: UserDirectorySummary
  },
  ListUsersParams,
  { rejectValue: string }
>('users/fetchList', async (params, { rejectWithValue }) => {
  try {
    const [list, summary] = await Promise.all([
      usersApi.listUsers(params),
      usersApi.getDirectorySummary(),
    ])
    return { list, summary }
  } catch (e) {
    return rejectWithValue(toErrorMessage(e))
  }
})

export const fetchUserDirectorySummary = createAsyncThunk<
  UserDirectorySummary,
  void,
  { rejectValue: string }
>('users/fetchSummary', async (_, { rejectWithValue }) => {
  try {
    return await usersApi.getDirectorySummary()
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
        const { list, summary } = action.payload
        const p = action.meta.arg
        state.list = {
          items: list.items,
          total: list.total,
          page: list.page,
          pageSize: list.pageSize,
          appliedSearch: p.search ?? '',
          appliedRoles: p.roles ? [...p.roles] : [],
          appliedStatuses: p.statuses ? [...p.statuses] : [],
          appliedGenders: p.genders ? [...p.genders] : [],
          appliedDepartment:
            p.department === undefined || p.department === ''
              ? 'all'
              : p.department,
          appliedAgeMin: p.ageMin,
          appliedAgeMax: p.ageMax,
        }
        state.summary = summary
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading.fetch = false
        state.error =
          action.payload ?? action.error.message ?? UI_ERROR.fetchList
      })

      .addCase(fetchUserDirectorySummary.pending, (state) => {
        state.loading.fetch = true
        state.error = null
      })
      .addCase(fetchUserDirectorySummary.fulfilled, (state, action) => {
        state.loading.fetch = false
        state.summary = action.payload
      })
      .addCase(fetchUserDirectorySummary.rejected, (state, action) => {
        state.loading.fetch = false
        state.error =
          action.payload ?? action.error.message ?? UI_ERROR.fetchSummary
      })

      .addCase(addUser.pending, (state) => {
        state.loading.mutation = true
        state.error = null
      })
      .addCase(addUser.fulfilled, (state) => {
        state.loading.mutation = false
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading.mutation = false
        state.error = action.payload ?? action.error.message ?? UI_ERROR.addUser
      })

      .addCase(updateUserRole.pending, (state) => {
        state.loading.mutation = true
        state.error = null
      })
      .addCase(updateUserRole.fulfilled, (state) => {
        state.loading.mutation = false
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
      .addCase(deleteUser.fulfilled, (state) => {
        state.loading.mutation = false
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
