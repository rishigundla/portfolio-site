import TopBar from './TopBar'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-page">
      <TopBar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-5 sm:px-8 py-8 sm:py-10">{children}</main>
      <Footer />
    </div>
  )
}
