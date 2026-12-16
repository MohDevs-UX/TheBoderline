import { z } from 'zod'
import {
  defaultSchema,
  defineCollection,
  defineConfig,
  fields,
} from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      schema: defaultSchema.extend({
        price: z.number().positive(),
        category: z.enum(['Tops', 'Bottoms', 'Outerwear', 'Accessories']),
        sizes: z.array(z.string()).default([]),
        colors: z
          .array(
            z.object({
              name: z.string().min(1),
              hex: fields.color(),
            }),
          )
          .default([]),
        inStock: z.boolean().default(true),
      }),
    }),
  },
})
