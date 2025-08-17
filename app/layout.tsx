import './globals.css'

export const metadata = {
  title: 'Todo App',
  description: 'Simple Todo application with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}