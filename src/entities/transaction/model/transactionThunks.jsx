import { createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../../shared/api/api'

export const addTransaction = createAsyncThunk(
  'addTransaction/create',
  async (transaction, { rejectWithValue }) => {
    try {
      const response = await api.post('/transactions', transaction)
      return response.data
    }
    catch (error) {
      return rejectWithValue(
        error.response?.data?.error || 'Не вдалося додати транзакцію'
      )
    }
  }
)
