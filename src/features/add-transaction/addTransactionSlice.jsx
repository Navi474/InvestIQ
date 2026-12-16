import { createSlice } from '@reduxjs/toolkit'
import { addTransaction, fetchTransactions } from './addTransactionThunk.jsx'
import { deleteTransaction } from '../delete-transaction/deleteTransactionThunk.jsx'

const addTransactionSlice = createSlice({
  name: 'transactions',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(fetchTransactions.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchTransactions.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload || action.error.message })
      .addCase(addTransaction.pending, (state) => { state.error = null })
      .addCase(addTransaction.fulfilled, (state, action) => { state.items.unshift(action.payload); state.error = null })
      .addCase(addTransaction.rejected, (state, action) => { state.error = action.payload || action.error.message })
      .addCase(deleteTransaction.fulfilled, (state, action) => { state.items = state.items.filter((item) => item.id !== action.payload.id) })
  },
})

export const transactionReducer = addTransactionSlice.reducer
export const selectTransactions = (state) => state.transactions.items
export const selectTransactionsStatus = (state) => state.transactions.status
export const selectTransactionsError = (state) => state.transactions.error
