import { configureStore } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/es/storage'
import { authReducer } from '../../features/auth-by-email'
import { balanceReducer } from '../../entities/balance'
import { categoryReducer } from '../../entities/category'
import { transactionReducer } from '../../entities/transaction'

const persistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user', 'accessToken'],
}

const balancePersistConfig = {
  key: 'balance',
  storage,
}

const persistedAuth = persistReducer(persistConfig, authReducer)

export const store = configureStore({
  reducer: {
    auth: persistedAuth,
    balance: persistReducer(balancePersistConfig, balanceReducer),
    categories: categoryReducer,
    transactions: transactionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export const persistor = persistStore(store)
