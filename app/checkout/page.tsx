import type { Metadata } from 'next'
import { CheckoutForm } from '@/components/checkout-form'

export const metadata: Metadata = {
  title: 'Checkout | The Boderline',
  description: 'Choose Mobile Money or bank transfer and send your order on WhatsApp.',
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <CheckoutForm />
    </div>
  )
}
