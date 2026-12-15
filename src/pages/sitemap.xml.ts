import type { APIRoute } from 'astro'
import { tarotCards } from '../data/cards.ts'

export const GET: APIRoute = ({ site }) => {
  const paths = ['', 'draw/', 'natal-chart/', 'guide/', 'cards/', ...tarotCards.map(card => 'cards/' + card.id + '/')]
  const urls = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`)
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, '</urlset>', ''
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
