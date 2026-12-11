import { createSlice } from '@reduxjs/toolkit'
import { addTransaction, deleteTransaction } from '../../transaction'

const initialState = {
  amount: 0,
}

const balanceSlice = createSlice({
  name: 'balance',
  initialState,
  reducers: {
    setBalance(state, action) {
      state.amount = Number(action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTransaction.fulfilled, (state, action) => {
        const { type, amount } = action.payload
        if (type === 'income') {
          state.amount = Math.round((state.amount + amount) * 100) / 100
        } else {
          state.amount = Math.round((state.amount - amount) * 100) / 100
        }
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        const { type, amount } = action.payload
        if (type === 'income') {
          state.amount = Math.round((state.amount - amount) * 100) / 100
        } else {
          state.amount = Math.round((state.amount + amount) * 100) / 100
        }
      })
  },
})

export const { setBalance } = balanceSlice.actions
export const balanceReducer = balanceSlice.reducer
