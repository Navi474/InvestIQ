import { createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit'
import {
  addTransaction,
  deleteTransaction,
  fetchStats,
  fetchTransactions,
} from './transactionThunks'

const transactionsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.date.localeCompare(a.date),
})

const initialState = transactionsAdapter.getInitialState({
  stats: {
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    categoryBreakdown: {},
    monthlyBreakdown: {},
  },
  isLoading: false,
  error: null,
})

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.isLoading = false
        transactionsAdapter.setAll(state, action.payload)
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        transactionsAdapter.addOne(state, action.payload)
      })
      .addCase(addTransaction.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        transactionsAdapter.removeOne(state, action.payload.id)
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.stats = action.payload
      })
  },
})

const adapterSelectors = transactionsAdapter.getSelectors((state) => state.transactions)

export const selectAllTransactions = adapterSelectors.selectAll

export const selectTransactionsByType = createSelector(
  [selectAllTransactions, (_, type) => type],
  (items, type) => items.filter((item) => item.type === type)
)

export const selectMonthlySummaryByType = createSelector(
  [(state) => state.transactions.stats.monthlyBreakdown, (_, type) => type],
  (monthlyBreakdown, type) => {
    const entries = Object.entries(monthlyBreakdown || {})
      .filter(([, totals]) => totals[type] > 0)
      .sort(([monthA], [monthB]) => monthB.localeCompare(monthA))
      .slice(0, 6)
    return entries.map(([month, totals]) => ({ month, amount: totals[type] }))
  }
)

export const transactionReducer = transactionSlice.reducer
