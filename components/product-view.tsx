'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Minus, Plus } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/lib/products'

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter()
  const { addItem, closeCart } = useCart()
  const [colorName, setColorName] = useState(product.colors[0]?.name ?? '')
  const [size, setSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')

  const needsSize = product.sizes.length > 0
  const color = product.colors.find((entry) => entry.name === colorName)

  function buildItem() {
    if (needsSize && !size) {
      setError('Please choose a size.')
      return null
    }
    setError('')
    return {
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      color: colorName,
      tone: color?.hex ?? '#d3d8dc',
      image: product.image,
    }
  }

  function handleAdd() {
    const item = buildItem()
    if (item) addItem(item, quantity)
  }

  function handleBuyNow() {
    const item = buildItem()
    if (!item) return
    addItem(item, quantity)
    closeCart()
    router.push('/checkout')
  }

  return (
    <div className="flex flex-col gap-6">
      {product.colors.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold uppercase tracking-wide">
            Color: <span className="font-normal normal-case">{colorName}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((entry) => (
              <label key={entry.name} className="cursor-pointer">
                <input
                  type="radio"
                  name="color"
                  value={entry.name}
                  checked={colorName === entry.name}
                  onChange={() => setColorName(entry.name)}
                  className="peer sr-only"
                />
                <span
                  className="block size-11 border border-foreground/30 outline-offset-2 peer-checked:outline peer-checked:outline-2 peer-checked:outline-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-primary"
                  style={{ backgroundColor: entry.hex }}
                  title={entry.name}
                >
                  <span className="sr-only">{entry.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {needsSize && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold uppercase tracking-wide">
            Size
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((entry) => (
              <label key={entry} className="cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={entry}
                  checked={size === entry}
                  onChange={() => {
                    setSize(entry)
                    setError('')
                  }}
                  className="peer sr-only"
                />
                <span className="flex h-11 min-w-12 items-center justify-center border border-border bg-card px-3 font-mono text-sm peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary hover:border-foreground">
                  {entry}
                </span>
              </label>
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-2 text-sm font-semibold text-primary">
              {error}
            </p>
          )}
        </fieldset>
      )}

      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide">
          Quantity
        </p>
        <div className="inline-flex items-center border border-foreground">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex size-11 items-center justify-center hover:bg-muted"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="w-10 text-center font-mono" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            aria-label="Increase quantity"
            className="flex size-11 items-center justify-center hover:bg-muted"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      {product.inStock ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleAdd}
            className="h-12 sm:flex-1 border border-foreground text-sm font-semibold uppercase tracking-wide hover:bg-foreground hover:text-background"
          >
            Add to cart - {formatPrice(product.price * quantity)}
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="h-12 sm:flex-1 bg-primary text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-foreground"
          >
            Order now
          </button>
        </div>
      ) : (
        <p className="border border-foreground p-4 text-sm font-semibold uppercase tracking-wide">
          Sold out
        </p>
      )}
    </div>
  )
}
