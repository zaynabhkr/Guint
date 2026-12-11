import { Outlet } from 'react-router'
import { TabBar } from '../components/TabBar/TabBar'
import styles from './AppLayout.module.css'

/** Every page renders inside <Outlet />, above the fixed bottom tab bar. */
export function AppLayout() {
  return (
    <>
      <main className={styles.main}>
        <Outlet />
      </main>
      <TabBar />
    </>
  )
}
