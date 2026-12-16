'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ProductImage } from '@/components/product-image'
import { formatPrice } from '@/lib/format'
import type { Product } from '@/lib/products'

export function ProductGrid({
  products,
  categories,
}: {
  products: Product[]
  categories: string[]
}) {
  const [active, setActive] = useState('All')
  const visible =
    active === 'All'
      ? products
      : products.filter((product) => product.category === active)

  return (
    <div className="flex flex-col gap-8">
      <div
        role="group"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2"
      >
        {['All', ...categories].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`h-11 border px-5 text-sm font-semibold uppercase tracking-wide transition-colors ${
              active === category
                ? 'border-foreground bg-foreground text-background'
                : 'border-border bg-card hover:border-foreground'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-muted-foreground">Nothing here yet. Check back soon.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((product, index) => (
            <li
              key={product.slug}
              className="animate-rise"
              style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
            >
              <Link href={`/product/${product.slug}`} className="group block">
                <div className="relative overflow-hidden border border-border">
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProductImage
                      name={product.name}
                      image={product.image}
                      tone={product.colors[0]?.hex ?? '#d3d8dc'}
                      category={product.category}
                    />
                  </div>
                  {!product.inStock && (
                    <span className="absolute left-0 top-0 bg-foreground px-2 py-1 font-mono text-xs uppercase text-background">
                      Sold out
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-tight group-hover:text-primary">
                      {product.name}
                    </h3>
                    {product.colors.length > 0 && (
                      <ul
                        className="mt-2 flex gap-1"
                        aria-label={`Available colors: ${product.colors
                          .map((color) => color.name)
                          .join(', ')}`}
                      >
                        {product.colors.map((color) => (
                          <li
                            key={color.name}
                            className="size-3.5 border border-foreground/40"
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                      </ul>
                    )}
                  </div>
                  <p className="font-mono text-sm font-bold">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
