import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '../../widgets/header'
import { BalanceBar } from '../../widgets/balance-bar'

export default function MainLayout() {
  const location = useLocation()
  const isReports = location.pathname === '/reports'

  return (
    <div>
      <Header />
      <main style={{ backgroundColor: 'var(--bg-gray)', minHeight: 'calc(100vh - 56px)' }}>
        {!isReports && <BalanceBar />}
        <Outlet />
      </main>
    </div>
  )
}
