import TopBar from './TopBar'
import Footer from './Footer'
import { useActiveSection } from './useActiveSection'

export default function Layout({ children }) {
  const active = useActiveSection()
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <TopBar active={active} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
