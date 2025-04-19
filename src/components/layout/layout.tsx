import Footer from './footer/footer'
import Header from './header/header'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full">
      <Header />
      <main className={`flex-[1_1_auto]`}>{children}</main>
      <Footer />
    </div>
  )
}
