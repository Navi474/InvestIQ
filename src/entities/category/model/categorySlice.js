import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { api } from '../../../shared/api'

export const fetchCategories = createAsyncThunk(
  'categories/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/categories')
      return response.data
    } catch (error) {
      const message = error.response?.data?.error || 'Помилка завантаження категорій'
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  items: [],
  isLoading: false,
  error: null,
}

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const selectAllCategories = (state) => state.categories.items

export const selectCategoriesByType = createSelector(
  [selectAllCategories, (_, type) => type],
  (items, type) => items.filter((item) => item.type === type)
)

export const categoryReducer = categorySlice.reducer
