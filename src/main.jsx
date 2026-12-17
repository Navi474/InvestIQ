import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { store, persistor } from './app/store'
import { setupAuthInterceptor } from './shared/api'
import { clearSession, setSession } from './features/auth-by-email'
import App from './App.jsx'

setupAuthInterceptor(
  (data) => store.dispatch(setSession(data)),
  () => store.dispatch(clearSession())
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>
)
