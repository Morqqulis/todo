import Layout from '@/components/layout/layout'
import { primaryFont, secondaryFont } from '@/shared/assets/fonts'
import TodoContextProvider from '@/shared/providers/TodoContext'
import { Toaster } from '@/shared/ui/shadcn/sonner'
import '@styles/index.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Todo App',
  description: 'My Todo App',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html className={`dark h-full`} lang="en">
      <body className={`${primaryFont.variable} ${secondaryFont.variable} h-full overflow-x-clip antialiased`}>
        <TodoContextProvider>
          <Layout>{children}</Layout>
        </TodoContextProvider>
        <Toaster />
      </body>
    </html>
  )
}
