import { createAsyncThunk } from '@reduxjs/toolkit'
import { api, setAuthToken } from '../../../../shared/api'

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      setAuthToken(response.data.accessToken)
      return response.data
    } catch (error) {
      const message = error.response?.data?.error || 'Login ERROR'
      return rejectWithValue(message)
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const name = email.split('@')[0].padEnd(2, '_')
      const response = await api.post('/auth/register', { email, password, name })
      setAuthToken(response.data.accessToken)
      return response.data
    } catch (error) {
      const message = error.response?.data?.error || 'Reg ERROR'
      return rejectWithValue(message)
    }
  }
)

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try {
    await api.post('/auth/logout')
  } catch {
    setAuthToken(null)
    return
  }
  setAuthToken(null)
})
