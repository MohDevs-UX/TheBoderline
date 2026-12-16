import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { ProductImage } from '@/components/product-image'
import { ProductPurchase } from '@/components/product-view'
import { formatPrice } from '@/lib/format'
import { getProduct, getProducts } from '@/lib/products'

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const product = await getProduct((await params).slug)
  if (!product) return {}
  return {
    title: `${product.name} | The Boderline`,
    description: product.description,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const product = await getProduct((await params).slug)
  if (!product) notFound()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <Link
        href="/#shop"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All products
      </Link>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="border border-border">
          <ProductImage
            name={product.name}
            image={product.image}
            tone={product.colors[0]?.hex ?? '#d3d8dc'}
            category={product.category}
            size="large"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="font-mono text-sm uppercase text-muted-foreground">
              {product.category}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold uppercase leading-none tracking-tight text-balance md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-mono text-2xl font-bold">
              {formatPrice(product.price)}
            </p>
          </div>

          {product.description && (
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          )}

          <ProductPurchase product={product} />

          {product.details.trim() && (
            <section className="border-t border-foreground pt-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide">
                Details
              </h2>
              <Content
                markdown={product.details}
                className="leading-relaxed text-muted-foreground [&_li]:mb-1 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5"
              />
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
