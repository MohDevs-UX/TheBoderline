import { cms } from '@/lib/cms'

export type ProductColor = { name: string; hex: string }

export type Product = {
  slug: string
  name: string
  description: string
  details: string
  price: number
  category: string
  sizes: string[]
  colors: ProductColor[]
  image?: string
  inStock: boolean
}

export const CATEGORIES = ['Tops', 'Bottoms', 'Outerwear', 'Accessories']

export async function getProducts(): Promise<Product[]> {
  const entries = await cms.getEntries('products')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      slug: entry.slug,
      name: entry.data.title,
      description: entry.data.description ?? '',
      details: entry.body,
      price: entry.data.price,
      category: entry.data.category,
      sizes: entry.data.sizes,
      colors: entry.data.colors,
      image: entry.data.image,
      inStock: entry.data.inStock,
    }))
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const products = await getProducts()
  return products.find((product) => product.slug === slug)
}
