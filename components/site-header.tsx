'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/components/cart-provider'

export function SiteHeader() {
  const { count, openCart } = useCart()

  return (
    <header className="sticky top-0 z-30 border-b border-foreground bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="text-lg font-extrabold uppercase tracking-tight"
        >
          The Boderline
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/#shop"
            className="hidden px-3 py-2 text-sm font-semibold uppercase tracking-wide hover:text-primary sm:block"
          >
            Shop
          </Link>
          <Link
            href="/#payment"
            className="hidden px-3 py-2 text-sm font-semibold uppercase tracking-wide hover:text-primary sm:block"
          >
            How to pay
          </Link>
          <button
            type="button"
            onClick={openCart}
            className="flex h-11 items-center gap-2 border border-foreground bg-foreground px-4 text-sm font-semibold uppercase tracking-wide text-background transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag className="size-4" aria-hidden />
            <span>Cart</span>
            <span className="font-mono text-xs">{count}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
