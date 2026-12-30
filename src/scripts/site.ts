// One set of delegated listeners, so they keep working across page transitions.
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s)

// Spotify is only loaded after the first click, so the site is silent until asked.
// The dock lives outside <body>, which page transitions replace, so playback carries on.
type Track = { uri: string; title: string; artist: string; art: string; note?: string }
let now: Track | null = null
let playing = false
let controller: any
let dock: HTMLElement | null = null

function sync() {
  dock?.classList.toggle('playing', playing)
  document.querySelectorAll<HTMLElement>('[data-uri]').forEach((el) => {
    el.classList.toggle('on', el.dataset.uri === now?.uri && playing)
  })
  const deck = $('#deck')
  if (!deck) return
  deck.classList.toggle('loaded', !!now)
  deck.classList.toggle('playing', playing)
  const art = $<HTMLImageElement>('#deck-art')!
  art.hidden = !now
  if (now) art.src = now.art
  $('#deck-label')!.textContent = now ? `${now.title} · ${now.artist}` : 'pick a record'
  $('#deck-note')!.textContent = now?.note ?? ''
}

function openDock() {
  if (!dock) {
    dock = document.createElement('div')
    dock.id = 'player'
    dock.className = 'player'
    dock.innerHTML = '<div class="disc"><img alt="" /></div><div class="frame"><div></div></div><button type="button" data-close aria-label="Close player">×</button>'
    document.documentElement.append(dock)
    ;(window as any).onSpotifyIframeApiReady = (api: any) => {
      api.createController($('.frame > div', dock!)!, { uri: now!.uri, width: '100%', height: 80 }, (c: any) => {
        controller = c
        c.addListener('ready', () => c.play())
        c.addListener('playback_update', (e: any) => {
          playing = !e.data.isPaused
          sync()
        })
      })
    }
    const script = document.createElement('script')
    script.src = 'https://open.spotify.com/embed/iframe-api/v1'
    document.body.append(script)
  }
  dock.hidden = false
}

function play(el: HTMLElement) {
  const next = el.dataset as unknown as Track
  if (now?.uri === next.uri && !dock?.hidden) return controller?.togglePlay()
  now = { uri: next.uri, title: next.title, artist: next.artist, art: next.art, note: next.note }
  openDock()
  $<HTMLImageElement>('.disc img', dock!)!.src = now.art
  if (controller) {
    controller.loadUri(now.uri)
    controller.play()
  }
  sync()
}

// The record leaves its sleeve and lands on the turntable.
function drop(record: HTMLElement) {
  const deck = $('#deck')
  const vinyl = $('.vinyl', record)
  if (!deck || !vinyl || matchMedia('(prefers-reduced-motion: reduce)').matches) return play(record)
  deck.scrollIntoView({ block: 'nearest' })
  const from = vinyl.getBoundingClientRect()
  const to = $('.lp', deck)!.getBoundingClientRect()
  const flyer = vinyl.cloneNode() as HTMLElement
  flyer.className = 'vinyl flyer'
  Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` })
  document.body.append(flyer)
  const move = `translate(${to.left - from.left + (to.width - from.width) / 2}px, ${to.top - from.top + (to.height - from.height) / 2}px)`
  flyer.animate(
    [{ transform: 'none' }, { transform: `${move} scale(${(to.width / from.width) * 1.15}) rotate(200deg)`, offset: 0.7 }, { transform: `${move} scale(${to.width / from.width}) rotate(360deg)` }],
    { duration: 800, easing: 'cubic-bezier(.3,.7,.2,1)' },
  ).onfinish = () => flyer.remove()
  play(record) // inside the click, so the browser allows sound
}

function flip(card: HTMLElement) {
  const flipped = card.classList.toggle('flipped')
  $('.front', card)!.toggleAttribute('inert', flipped)
  $('.back', card)!.toggleAttribute('inert', !flipped)
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement
  const hit = (s: string) => target.closest<HTMLElement>(s)
  let el: HTMLElement | null

  if ((el = hit('[data-uri]'))) el.classList.contains('record') ? drop(el) : play(el)
  else if ((el = hit('[data-tab]'))) {
    // Only this group's buttons and panels change, so tab groups can nest.
    const box = el.closest<HTMLElement>('[data-tabs]')!
    const root = box.classList.contains('chips') ? box.parentElement! : box
    const own = (n: Element) => (n.closest('[data-tabs]') ?? root) === box || (box !== root && n.parentElement === root)
    root.querySelectorAll('[data-tab]').forEach((b) => own(b) && b.setAttribute('aria-pressed', String(b === el)))
    root.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => {
      const mine = box === root ? p.parentElement!.closest('[data-tabs]') === box : p.parentElement === root
      if (mine) p.hidden = p.dataset.panel !== el!.dataset.tab
    })
  }
  else if (hit('[data-close]')) {
    controller?.pause()
    dock!.hidden = true
    now = null
    playing = false
    sync()
  } else if ((el = hit('[data-flip]'))) flip(el.closest<HTMLElement>('.flip')!)
  else if ((el = hit('[data-book]'))) {
    const shelf = el.closest('section')!
    shelf.querySelectorAll('[data-book]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)))
    shelf.querySelectorAll<HTMLElement>('[data-detail]').forEach((d) => (d.hidden = d.dataset.detail !== el!.dataset.book))
  } else if ((el = hit('[data-pour]'))) {
    const tea = el.closest<HTMLElement>('.tea')!
    tea.classList.remove('poured')
    void tea.offsetWidth // restart the animation
    tea.classList.add('poured')
  } else if ((el = hit('[data-food]'))) {
    document.querySelectorAll('[data-food]').forEach((f) => f.setAttribute('aria-pressed', String(f === el)))
    document.querySelectorAll<HTMLElement>('[data-plate]').forEach((p) => (p.hidden = p.dataset.plate !== el!.dataset.food))
  } else if ((el = hit('[data-theme-pick]'))) {
    document.documentElement.dataset.theme = el.dataset.themePick
    localStorage.setItem('theme-preview', el.dataset.themePick!)
  }
})

document.addEventListener('astro:before-swap', (e: any) => {
  e.newDocument.documentElement.dataset.theme = document.documentElement.dataset.theme
})
document.addEventListener('astro:page-load', sync)
