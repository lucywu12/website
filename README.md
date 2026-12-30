# Lucy's site

Astro, static. `pnpm install`, then `pnpm dev`.

## Editing in the browser

Sign in at https://app.pagescms.org with GitHub, open this repo and pick the branch. Each save is a commit. Only people with write access to the repo (and anyone you invite there) can edit. New data fields must be added to `.pages.yml`, or saving in the editor removes them.

## Filling the shelves

Everything you edit lives in `src/data/`.

| File | One entry looks like |
|---|---|
| `books.json` | `{ "title": "", "author": "", "shelf": "personal" or "club", "rating": 4, "thoughts": "", "pairing": "", "cover": "" }` |
| `favorites.json` | `"artists": ["Name"]`, `"albums"` and `"classical"`: `[{ "title", "artist", "art", "uri": "spotify:album:…" }]`, `"wrapped": { "year", "songs": [{ "title", "artist", "art", "uri" }] }` |
| `shows.json` | `{ "date": "YYYY-MM-DD", "artist": "", "venue": "", "city": "", "upcoming": true }` |
| `eats.json` | `{ "id": "croissant", "name": "", "place": "", "note": "", "pairing": "" }` (`id` picks the drawing) |
| `crochet.json` | `{ "name": "", "photo": "/crochet/scarf.jpg", "yarn": "", "pattern": "", "madeFor": "", "note": "" }` |
| `projects.json` | Titles, blurbs, icons, links and photos |
| `text.json` | Music and eats intros, book club blurb, Portola polaroids |
| `places.json` | `{ "name": "", "city": "", "date": "YYYY-MM-DD", "note": "" }` |
| `writing.json` | `{ "title": "", "where": "", "text": "", "href": "" }` |
| `site.ts` | design choice, Goodreads and footer links |

Entries are wrapped in a list: `[ {...}, {...} ]`. Photos go in `public/`.
Shows marked `upcoming` tell visitors where you will be. Move them by removing that flag once they pass.
Music plays through Spotify embeds. Book covers load from Open Library and Apple.

## Books from Notion (optional)

1. Make a Notion database with these properties: Title (title), Author (text), Shelf (select: personal, club), Rating (number), Thoughts (text), Pairing (text), Cover (files and media, using a link).
2. Create an internal integration at notion.so, then add it to the database under ••• → Add connections.
3. Put the token and the database's data source ID in `.env` (see `.env.example`) and in your host's environment variables.

The site reads Notion when it builds, so redeploy after editing. This has not been run against a real database yet.
