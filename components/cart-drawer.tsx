'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { ProductImage } from '@/components/product-image'
import { formatPrice } from '@/lib/format'

export function CartDrawer() {
  const { items, total, count, isOpen, closeCart, setQuantity, removeItem } =
    useCart()
  const closeRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    closeCart()
  }, [pathname, closeCart])

  useEffect(() => {
    if (!isOpen) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        tabIndex={-1}
        onClick={closeCart}
        className="absolute inset-0 cursor-default bg-foreground/50"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="animate-slide-in relative flex h-full w-full max-w-md flex-col border-l border-foreground bg-background"
      >
        <div className="flex h-16 items-center justify-between border-b border-foreground px-4">
          <h2 className="text-lg font-extrabold uppercase tracking-tight">
            Your cart <span className="font-mono text-sm">({count})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex size-11 items-center justify-center hover:text-primary"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" aria-hidden />
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link
              href="/#shop"
              onClick={closeCart}
              className="border border-foreground px-5 py-3 text-sm font-semibold uppercase tracking-wide hover:bg-foreground hover:text-background"
            >
              Browse the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3 p-4">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    aria-hidden
                    tabIndex={-1}
                    className="block w-20 shrink-0 self-start"
                  >
                    <ProductImage
                      name={item.name}
                      image={item.image}
                      tone={item.tone}
                      size="thumb"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="font-semibold leading-tight hover:text-primary"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {[item.color, item.size].filter(Boolean).join(' / ')}
                        </p>
                      </div>
                      <p className="font-mono text-sm font-bold">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-foreground">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex size-9 items-center justify-center hover:bg-muted"
                        >
                          <Minus className="size-4" aria-hidden />
                        </button>
                        <span className="w-8 text-center font-mono text-sm">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex size-9 items-center justify-center hover:bg-muted"
                        >
                          <Plus className="size-4" aria-hidden />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 border-t border-foreground p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-wide">
                  Subtotal
                </span>
                <span className="font-mono text-lg font-bold">
                  {formatPrice(total)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Delivery fee is confirmed with you on WhatsApp.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="flex h-12 items-center justify-center bg-primary text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-foreground"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
