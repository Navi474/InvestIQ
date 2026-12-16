
import { createSlice } from '@reduxjs/toolkit'
import { addTransaction } from './transactionThunks'

const initialState = {
  status: 'idle',
  error: null,
}

const transactionSlice = createSlice({
  name: 'addTransaction',
  initialState,
  reducers: {
    resetAddTransactionStatus: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTransaction.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(addTransaction.fulfilled, (state) => {
        state.status = 'succeeded'
      })
      .addCase(addTransaction.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  },
})

export const { resetAddTransactionStatus } = transactionSlice.actions

export const selectAddTransactionStatus = (state) =>
  state.addTransaction.status

export const selectAddTransactionError = (state) =>
  state.addTransaction.error

export const addTransactionReducer = transactionSlice.reducer
