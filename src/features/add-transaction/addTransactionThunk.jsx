import { createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../shared/api'

function getAuthHeaders(getState) {
  const token = getState().auth.accessToken
  return token ? { Authorization: `Bearer ${token}` } : {}
}

function getRequestError(error, fallback) {
  if (error.response?.status === 401) {
    return 'Сесія завершилась або відсутня. Увійдіть у застосунок знову.'
  }
  return error.response?.data?.error || error.message || fallback
}

export const fetchTransactions = createAsyncThunk(
  'transactions/fetch',
  async (type = 'expense', { rejectWithValue, getState }) => {
    try {
      const response = await api.get('/transactions', {
        params: { type },
        headers: getAuthHeaders(getState),
      })
      return response.data.items
    } catch (error) {
      return rejectWithValue(getRequestError(error, 'Не вдалося завантажити транзакції'))
    }
  },
)

export const addTransaction = createAsyncThunk(
  'transactions/add',
  async (transaction, { rejectWithValue, getState }) => {
    try {
      const response = await api.post('/transactions', transaction, {
        headers: getAuthHeaders(getState),
      })
      return response.data
    } catch (error) {
      return rejectWithValue(getRequestError(error, 'Не вдалося додати транзакцію'))
    }
  },
)
