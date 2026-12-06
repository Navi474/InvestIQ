import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    amount:0
}

const balanceSlice = createSlice({
    name: 'balance',
    initialState,
    reducers:{
        setBalance(state, action) {
            state.amount = Number(action.payload)
        }
    }
})
export const {setBalance} = balanceSlice.actions
export const balanceReducer = balanceSlice.reducer