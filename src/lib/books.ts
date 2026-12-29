// Books come from src/data/books.json, or from Notion when both variables are set at build time.
import local from '../data/books.json'

export type Book = { title: string; author: string; shelf: string; rating: number | null; thoughts: string; pairing: string; cover: string }

export async function getBooks(): Promise<Book[]> {
  const token = import.meta.env.NOTION_TOKEN
  const source = import.meta.env.NOTION_BOOKS_DATA_SOURCE
  if (!token || !source) return local as Book[]

  const rows: any[] = []
  let cursor: string | undefined
  do {
    const res = await fetch(`https://api.notion.com/v1/data_sources/${source}/query`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Notion-Version': '2025-09-03', 'Content-Type': 'application/json' },
      body: JSON.stringify(cursor ? { start_cursor: cursor } : {}),
    })
    if (!res.ok) throw new Error(`Notion returned ${res.status}: ${await res.text()}`)
    const page = await res.json()
    rows.push(...page.results)
    cursor = page.has_more ? page.next_cursor : undefined
  } while (cursor)

  const text = (p: any) => (p?.title ?? p?.rich_text ?? []).map((t: any) => t.plain_text).join('')
  return rows.map(({ properties: p }) => {
    const title = text(p.Title)
    const known = (local as Book[]).find((b) => b.title === title)
    return {
      title,
      author: text(p.Author),
      shelf: p.Shelf?.select?.name?.toLowerCase() === 'club' ? 'club' : 'personal',
      rating: p.Rating?.number ?? null,
      thoughts: text(p.Thoughts),
      pairing: text(p.Pairing),
      // Notion's uploaded-file links expire, so only external links are used.
      cover: p.Cover?.files?.[0]?.external?.url ?? known?.cover ?? '',
    }
  }).filter((b) => b.title)
}
