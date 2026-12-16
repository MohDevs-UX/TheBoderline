'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react'

export type CartItem = {
  key: string
  slug: string
  name: string
  price: number
  size: string
  color: string
  tone: string
  image?: string
  quantity: number
}

type NewCartItem = Omit<CartItem, 'key' | 'quantity'>

type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: NewCartItem, quantity?: number) => void
  setQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clear: () => void
}

const STORAGE_KEY = 'boderline-cart'
const EMPTY = '[]'
const listeners = new Set<() => void>()

function subscribe(callback: () => void) {
  listeners.add(callback)
  window.addEventListener('storage', callback)
  return () => {
    listeners.delete(callback)
    window.removeEventListener('storage', callback)
  }
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY
}

function getServerSnapshot() {
  return EMPTY
}

function persist(items: CartItem[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  listeners.forEach((listener) => listener())
}

function parse(raw: string): CartItem[] {
  try {
    const value = JSON.parse(raw)
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const items = useMemo(() => parse(raw), [raw])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = useCallback((item: NewCartItem, quantity = 1) => {
    const current = parse(getSnapshot())
    const key = `${item.slug}|${item.size}|${item.color}`
    const existing = current.find((entry) => entry.key === key)
    const next = existing
      ? current.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: Math.min(entry.quantity + quantity, 20) }
            : entry,
        )
      : [...current, { ...item, key, quantity: Math.min(quantity, 20) }]
    persist(next)
    setIsOpen(true)
  }, [])

  const setQuantity = useCallback((key: string, quantity: number) => {
    const current = parse(getSnapshot())
    persist(
      quantity <= 0
        ? current.filter((entry) => entry.key !== key)
        : current.map((entry) =>
            entry.key === key
              ? { ...entry, quantity: Math.min(quantity, 20) }
              : entry,
          ),
    )
  }, [])

  const removeItem = useCallback((key: string) => {
    persist(parse(getSnapshot()).filter((entry) => entry.key !== key))
  }, [])

  const clear = useCallback(() => persist([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      isOpen,
      openCart,
      closeCart,
      addItem,
      setQuantity,
      removeItem,
      clear,
    }),
    [items, isOpen, openCart, closeCart, addItem, setQuantity, removeItem, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
