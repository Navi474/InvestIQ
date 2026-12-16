import { createSlice } from '@reduxjs/toolkit'
import { deleteTransaction } from './deleteTransactionThunk.jsx'

const deleteTransactionSlice = createSlice({
  name: 'deleteTransaction',
  initialState: { status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deleteTransaction.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(deleteTransaction.fulfilled, (state) => { state.status = 'succeeded' })
      .addCase(deleteTransaction.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload || action.error.message })
  },
})

export const deleteTransactionReducer = deleteTransactionSlice.reducer
export const selectDeleteTransactionStatus = (state) => state.deleteTransaction.status
export const selectDeleteTransactionError = (state) => state.deleteTransaction.error
