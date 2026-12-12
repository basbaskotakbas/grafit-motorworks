import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { company } from '../config/company'

function setMeta(selector: string, attr: string, key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Уникальные title, description, canonical и Open Graph для каждого маршрута */
export function useSeo(title: string, description: string, image?: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = `${title} — ${company.name}`
    document.title = full
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', full)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', company.siteUrl + pathname)
    if (image) setMeta('meta[property="og:image"]', 'property', 'og:image', image)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = company.siteUrl + pathname
  }, [title, description, image, pathname])
}
