import type { Metadata, Viewport } from 'next'
import { Archivo, Space_Mono } from 'next/font/google'
import { CartProvider } from '@/components/cart-provider'
import { CartDrawer } from '@/components/cart-drawer'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['400', '500', '600', '800'],
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'The Boderline | Clothing store',
  description:
    'Shop The Boderline clothing collection. Add to cart, pay by Mobile Money or bank transfer, and confirm your order on WhatsApp.',
}

export const viewport: Viewport = {
  themeColor: '#e8eaec',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceMono.variable} bg-background antialiased`}
    >
      <body className="flex min-h-screen flex-col font-sans text-foreground">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  )
}
