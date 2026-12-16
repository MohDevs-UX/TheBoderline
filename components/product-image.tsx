import { readableTextOn } from '@/lib/format'

type ProductImageProps = {
  name: string
  image?: string
  tone: string
  category?: string
  size?: 'card' | 'large' | 'thumb'
}

export function ProductImage({
  name,
  image,
  tone,
  category,
  size = 'card',
}: ProductImageProps) {
  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className="aspect-[4/5] h-full w-full object-cover"
      />
    )
  }

  const ink = readableTextOn(tone)

  if (size === 'thumb') {
    return (
      <div
        role="img"
        aria-label={name}
        className="flex aspect-[4/5] h-full w-full items-end p-1.5"
        style={{ backgroundColor: tone, color: ink }}
      >
        <span className="font-mono text-[9px] font-bold uppercase leading-none">
          TB
        </span>
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={name}
      className="relative flex aspect-[4/5] h-full w-full flex-col justify-between overflow-hidden p-4"
      style={{ backgroundColor: tone, color: ink }}
    >
      <span className="font-mono text-xs font-bold uppercase tracking-widest">
        {category}
      </span>
      <span
        className={`font-extrabold uppercase leading-[0.9] tracking-tight text-balance break-words ${
          size === 'large'
            ? 'text-5xl sm:text-6xl md:text-7xl'
            : 'text-xl sm:text-3xl'
        }`}
      >
        {name}
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-px opacity-40"
        style={{ backgroundColor: ink }}
      />
    </div>
  )
}
