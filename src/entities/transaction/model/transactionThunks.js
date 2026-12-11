import { createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../../shared/api'

export const fetchTransactions = createAsyncThunk(
  'transactions/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/transactions', { params: { limit: 100, ...params } })
      return response.data.items
    } catch (error) {
      const message = error.response?.data?.error || 'Помилка завантаження транзакцій'
      return rejectWithValue(message)
    }
  }
)

export const addTransaction = createAsyncThunk(
  'transactions/add',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post('/transactions', payload)
      return response.data
    } catch (error) {
      const message = error.response?.data?.error || 'Помилка додавання транзакції'
      return rejectWithValue(message)
    }
  }
)

export const deleteTransaction = createAsyncThunk(
  'transactions/delete',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/transactions/${id}`)
      return response.data
    } catch (error) {
      const message = error.response?.data?.error || 'Помилка видалення транзакції'
      return rejectWithValue(message)
    }
  }
)

export const fetchStats = createAsyncThunk(
  'transactions/fetchStats',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/transactions/stats', { params })
      return response.data
    } catch (error) {
      const message = error.response?.data?.error || 'Помилка завантаження статистики'
      return rejectWithValue(message)
    }
  }
)
