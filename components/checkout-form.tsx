'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Landmark, MessageCircle, Smartphone } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { ProductImage } from '@/components/product-image'
import { formatPrice } from '@/lib/format'
import {
  BANK_DETAILS,
  BANK_TRANSFER_ENABLED,
  PAYMENT_NUMBER,
  hasBankDetails,
} from '@/lib/store-config'
import {
  buildOrderMessage,
  whatsappUrl,
  type OrderDetails,
  type PaymentMethod,
} from '@/lib/whatsapp'

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="inline-flex h-9 items-center gap-1.5 border border-foreground px-3 text-xs font-semibold uppercase tracking-wide hover:bg-foreground hover:text-background"
    >
      {copied ? (
        <Check className="size-3.5" aria-hidden />
      ) : (
        <Copy className="size-3.5" aria-hidden />
      )}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function PaymentInstructions({
  method,
  total,
}: {
  method: PaymentMethod
  total: number
}) {
  if (method === 'momo') {
    return (
      <div className="flex flex-col gap-3 border border-foreground bg-card p-4">
        <p className="text-sm">
          Send <strong>{formatPrice(total)}</strong> by Mobile Money to:
        </p>
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-2xl font-bold">{PAYMENT_NUMBER}</p>
          <CopyButton value={PAYMENT_NUMBER} label="Mobile Money number" />
        </div>
        <p className="text-sm text-muted-foreground">
          Then share the payment screenshot or reference on WhatsApp so we can
          confirm your order.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 border border-foreground bg-card p-4">
      <p className="text-sm">
        Transfer <strong>{formatPrice(total)}</strong> to our bank account.
      </p>
      {hasBankDetails ? (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted-foreground">Bank</dt>
          <dd className="font-semibold">{BANK_DETAILS.bankName}</dd>
          <dt className="text-muted-foreground">Account name</dt>
          <dd className="font-semibold">{BANK_DETAILS.accountName}</dd>
          <dt className="text-muted-foreground">Account number</dt>
          <dd className="flex items-center gap-3 font-mono font-bold">
            {BANK_DETAILS.accountNumber}
            <CopyButton
              value={BANK_DETAILS.accountNumber}
              label="account number"
            />
          </dd>
        </dl>
      ) : (
        <p className="text-sm text-muted-foreground">
          We will send you the bank account details on WhatsApp right after you
          place your order. Share your transfer receipt there to confirm.
        </p>
      )}
    </div>
  )
}

const paymentOptions: {
  id: PaymentMethod
  title: string
  hint: string
  Icon: typeof Smartphone
}[] = [
  {
    id: 'momo',
    title: 'Mobile Money',
    hint: `Pay to ${PAYMENT_NUMBER}`,
    Icon: Smartphone,
  },
  ...(BANK_TRANSFER_ENABLED
    ? [
        {
          id: 'bank' as const,
          title: 'Bank transfer',
          hint: 'Transfer to our account',
          Icon: Landmark,
        },
      ]
    : []),
]

const inputClass =
  'h-12 w-full border border-border bg-card px-3 text-base outline-offset-2 focus-visible:border-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary'

export function CheckoutForm() {
  const { items, total, clear } = useCart()
  const [payment, setPayment] = useState<PaymentMethod>('momo')
  const [placed, setPlaced] = useState<{
    url: string
    message: string
    opened: boolean
    reference: string
    payment: PaymentMethod
    total: number
  } | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (items.length === 0) return
    const data = new FormData(event.currentTarget)

    const order: OrderDetails = {
      reference: `BDL-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      address: String(data.get('address') ?? '').trim(),
      notes: String(data.get('notes') ?? '').trim(),
      payment,
      items,
      total,
    }

    const message = buildOrderMessage(order)
    const url = whatsappUrl(message)
    const popup = window.open(url, '_blank')
    if (popup) popup.opener = null
    setPlaced({
      url,
      message,
      reference: order.reference,
      payment,
      total,
      opened: Boolean(popup),
    })
    if (popup) clear()
  }

  if (placed) {
    return (
      <div className="mx-auto flex max-w-xl flex-col gap-6">
        <div>
          <p className="font-mono text-sm uppercase text-primary">
            Order {placed.reference}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold uppercase leading-none tracking-tight text-balance">
            One last step: send it on WhatsApp
          </h1>
          <p className="mt-4 text-muted-foreground text-pretty">
            {placed.opened
              ? 'Your order message is ready. If WhatsApp did not open, use the button below.'
              : 'Your browser blocked WhatsApp from opening on its own. Tap the button below to send your order.'}{' '}
            Your order is only placed once the message is sent.
          </p>
        </div>
        <a
          href={placed.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={clear}
          className="flex h-14 items-center justify-center gap-2 bg-primary text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-foreground"
        >
          <MessageCircle className="size-5" aria-hidden />
          Open WhatsApp
        </a>
        <div className="flex flex-col gap-2 border border-border bg-card p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">
              WhatsApp not working? Send it manually
            </p>
            <CopyButton value={placed.message} label="order message" />
          </div>
          <p className="text-sm text-muted-foreground">
            Copy the message and paste it into a chat with {PAYMENT_NUMBER}.
          </p>
        </div>
        <section aria-labelledby="pay-heading" className="flex flex-col gap-3">
          <h2
            id="pay-heading"
            className="text-sm font-semibold uppercase tracking-wide"
          >
            Payment
          </h2>
          <PaymentInstructions method={placed.payment} total={placed.total} />
        </section>
        <Link
          href="/"
          onClick={clear}
          className="text-sm underline underline-offset-4 hover:text-primary"
        >
          Continue shopping
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
        <h1 className="text-3xl font-extrabold uppercase tracking-tight">
          Your cart is empty
        </h1>
        <p className="text-muted-foreground">
          Pick something from the collection and it will show up here.
        </p>
        <Link
          href="/#shop"
          className="bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wide text-background hover:bg-primary"
        >
          Shop now
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-extrabold uppercase leading-none tracking-tight">
            Checkout
          </h1>
          <p className="mt-3 text-muted-foreground">
            Fill in your details, choose how you will pay, and we will open
            WhatsApp with your order ready to send.
          </p>
        </div>

        <fieldset className="flex flex-col gap-4">
          <legend className="mb-1 text-sm font-semibold uppercase tracking-wide">
            Your details
          </legend>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Full name
            <input
              name="name"
              required
              autoComplete="name"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Phone number
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              minLength={9}
              placeholder="e.g. 0241234567"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Delivery address
            <textarea
              name="address"
              required
              rows={3}
              autoComplete="street-address"
              placeholder="Area, landmark, city"
              className={`${inputClass} h-auto py-3`}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Notes (optional)
            <input
              name="notes"
              placeholder="Anything we should know"
              className={inputClass}
            />
          </label>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-1 text-sm font-semibold uppercase tracking-wide">
            Payment method
          </legend>
          <div
            className={`grid gap-3 ${paymentOptions.length > 1 ? 'sm:grid-cols-2' : ''}`}
          >
            {paymentOptions.map(({ id, title, hint, Icon }) => (
              <label key={id} className="cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value={id}
                  checked={payment === id}
                  onChange={() => setPayment(id)}
                  className="peer sr-only"
                />
                <span className="flex items-center gap-3 border border-border bg-card p-4 peer-checked:border-primary peer-checked:outline peer-checked:outline-2 peer-checked:outline-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                  <Icon className="size-6 shrink-0" aria-hidden />
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="block text-sm text-muted-foreground">
                      {hint}
                    </span>
                  </span>
                </span>
              </label>
            ))}
          </div>
          <PaymentInstructions method={payment} total={total} />
        </fieldset>

        <button
          type="submit"
          className="flex h-14 items-center justify-center gap-2 bg-primary text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:bg-foreground"
        >
          <MessageCircle className="size-5" aria-hidden />
          Place order on WhatsApp
        </button>
      </form>

      <aside
        aria-label="Order summary"
        className="h-fit border border-foreground bg-card lg:sticky lg:top-24"
      >
        <h2 className="border-b border-foreground p-4 text-sm font-semibold uppercase tracking-wide">
          Order summary
        </h2>
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.key} className="flex gap-3 p-4">
              <div className="w-14 shrink-0 self-start">
                <ProductImage
                  name={item.name}
                  image={item.image}
                  tone={item.tone}
                  size="thumb"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-tight">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {[item.color, item.size].filter(Boolean).join(' / ')} x
                  {item.quantity}
                </p>
              </div>
              <p className="font-mono text-sm font-bold">
                {formatPrice(item.price * item.quantity)}
              </p>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-foreground p-4">
          <span className="text-sm font-semibold uppercase tracking-wide">
            Total
          </span>
          <span className="font-mono text-xl font-bold">
            {formatPrice(total)}
          </span>
        </div>
        <p className="px-4 pb-4 text-sm text-muted-foreground">
          Delivery fee is confirmed on WhatsApp.
        </p>
      </aside>
    </div>
  )
}
