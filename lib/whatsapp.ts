import { formatPrice } from '@/lib/format'
import { PAYMENT_NUMBER, STORE_NAME, WHATSAPP_NUMBER } from '@/lib/store-config'
import type { CartItem } from '@/components/cart-provider'

export type PaymentMethod = 'momo' | 'bank'

export type OrderDetails = {
  reference: string
  name: string
  phone: string
  address: string
  notes: string
  payment: PaymentMethod
  items: CartItem[]
  total: number
}

export function buildOrderMessage(order: OrderDetails) {
  const lines = order.items.map((item, index) => {
    const variant = [item.color, item.size].filter(Boolean).join(' / ')
    return `${index + 1}. ${item.name}${variant ? ` (${variant})` : ''} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`
  })

  const payment =
    order.payment === 'momo'
      ? `Mobile Money (${PAYMENT_NUMBER})`
      : 'Bank transfer (please send me the bank details)'

  return [
    `*New order - ${STORE_NAME}*`,
    `Ref: ${order.reference}`,
    '',
    '*Items*',
    ...lines,
    '',
    `*Total:* ${formatPrice(order.total)}`,
    `*Payment:* ${payment}`,
    '',
    '*Customer*',
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Delivery address: ${order.address}`,
    order.notes ? `Notes: ${order.notes}` : '',
  ]
    .filter((line, index, all) => line !== '' || all[index - 1] !== '')
    .join('\n')
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
