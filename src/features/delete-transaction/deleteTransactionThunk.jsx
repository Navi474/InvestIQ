import { createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../shared/api'

export const deleteTransaction = createAsyncThunk(
  'transactions/delete',
  async (id, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.accessToken
      const response = await api.delete(`/transactions/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      return response.data
    } catch (error) {
      const message = error.response?.status === 401
        ? 'Сесія завершилась або відсутня. Увійдіть у застосунок знову.'
        : error.response?.data?.error || error.message || 'Не вдалося видалити транзакцію'
      return rejectWithValue(message)
    }
  },
)
