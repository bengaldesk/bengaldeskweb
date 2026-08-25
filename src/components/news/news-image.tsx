import Image from 'next/image'

const FALLBACK = '/placeholder.svg'

interface NewsImageProps {
  src: string
  alt: string
  sizes?: string
  className?: string
  priority?: boolean
}

export function NewsImage({ src, alt, sizes, className, priority }: NewsImageProps) {
  return (
    <Image
      src={src || FALLBACK}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      priority={priority}
    />
  )
}
