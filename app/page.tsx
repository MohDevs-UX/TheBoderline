import { Landmark, MessageCircle, Smartphone } from 'lucide-react'
import { ProductGrid } from '@/components/product-grid'
import { CATEGORIES, getProducts } from '@/lib/products'
import { BANK_TRANSFER_ENABLED, PAYMENT_NUMBER } from '@/lib/store-config'

const steps = [
  {
    Icon: MessageCircle,
    title: 'Order on WhatsApp',
    text: 'Add to cart, check out, and your order opens as a ready message.',
  },
  {
    Icon: Smartphone,
    title: 'Mobile Money',
    text: `Send the total to ${PAYMENT_NUMBER}.`,
  },
  ...(BANK_TRANSFER_ENABLED
    ? [
        {
          Icon: Landmark,
          title: 'Bank transfer',
          text: 'Prefer the bank? Choose it at checkout and get the details.',
        },
      ]
    : []),
]

export default async function HomePage() {
  const products = await getProducts()

  return (
    <>
      <section className="border-b border-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 md:pb-16 md:pt-24">
          <p className="animate-rise font-mono text-sm uppercase tracking-widest text-muted-foreground">
            Clothing / Ready to wear
          </p>
          <h1 className="animate-rise mt-4 text-[clamp(3.25rem,13vw,10rem)] font-extrabold uppercase leading-[0.82] tracking-tighter">
            The
            <br />
            Boderline
          </h1>
          <div
            aria-hidden
            className="mt-8 h-1.5 w-full bg-primary md:mt-10"
          />
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-pretty text-lg leading-relaxed">
              Pieces for people who live on the edge of the usual. Pick your
              size, add to cart, and order straight on WhatsApp.
            </p>
            <a
              href="#shop"
              className="flex h-14 items-center justify-center bg-foreground px-8 text-sm font-semibold uppercase tracking-wide text-background hover:bg-primary md:w-fit"
            >
              Shop the collection
            </a>
          </div>
        </div>
      </section>

      <section
        id="shop"
        aria-labelledby="shop-heading"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 md:py-16"
      >
        <h2
          id="shop-heading"
          className="mb-8 text-3xl font-extrabold uppercase tracking-tight md:text-4xl"
        >
          The collection
        </h2>
        <ProductGrid products={products} categories={CATEGORIES} />
      </section>

      <section
        id="payment"
        aria-labelledby="payment-heading"
        className="scroll-mt-20 border-t border-foreground bg-card"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2
            id="payment-heading"
            className="mb-8 text-3xl font-extrabold uppercase tracking-tight md:text-4xl"
          >
            How ordering works
          </h2>
          <ul
            className={`grid gap-px border border-foreground bg-foreground ${steps.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
          >
            {steps.map(({ Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-3 bg-card p-6">
                <Icon className="size-7 text-primary" aria-hidden />
                <h3 className="font-semibold uppercase tracking-wide">
                  {title}
                </h3>
                <p className="text-pretty text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
