import { Outlet } from 'react-router-dom'
import { Header } from '../../widgets/header'
import { BalanceBar } from '../../widgets/balance-bar'

export default function MainLayout() {
  return (
    <div>
      <Header />
      <main style={{ backgroundColor: 'var(--bg-gray)', minHeight: 'calc(100vh - 56px)' }}>
        <BalanceBar />
        <Outlet />
      </main>
    </div>
  )
}
