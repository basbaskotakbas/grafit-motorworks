import { useI18n } from '../i18n'
import { photos, src, srcSet, type PhotoKey } from '../data/photos'

type Props = {
  k: PhotoKey
  sizes?: string
  className?: string
  eager?: boolean
  style?: React.CSSProperties
}

/** Адаптивная фотография с srcset и переведённым alt */
export function Img({ k, sizes = '(max-width: 768px) 100vw, 50vw', className, eager, style }: Props) {
  const { t } = useI18n()
  const ph = photos[k]
  const largest = ph.sizes[ph.sizes.length - 1]
  return (
    <img
      src={src(ph, ph.sizes.includes(960) ? 960 : largest)}
      srcSet={srcSet(ph)}
      sizes={sizes}
      alt={t(ph.alt)}
      width={ph.w * 100}
      height={ph.h * 100}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      className={className}
      style={style}
    />
  )
}
