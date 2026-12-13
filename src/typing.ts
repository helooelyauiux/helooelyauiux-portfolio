/**
 * Typewriter effect for the big headings (the hero title and every section title).
 *
 * Each heading is split into letters that appear one by one with a little blinking caret,
 * every time the heading scrolls into view (down OR up). Colors, italics and line breaks
 * are kept because only the text itself is split, never the tags around it.
 *
 * Skipped for people who prefer reduced motion. Returns a cleanup function that puts the
 * original text back.
 */
const SELECTOR = 'h1.hero-title, h2.big'
const SPEED = 34 // ms per letter
const MAX_TOTAL = 2200 // a long heading never takes longer than this to type (ms)

export function initTyping() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const undo: Array<() => void> = []
  const heads = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR))

  for (const head of heads) {
    // Collect the text pieces first (so we don't edit the tree while walking it)
    const walker = document.createTreeWalker(head, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    while (walker.nextNode()) {
      const n = walker.currentNode as Text
      if (n.data.trim()) nodes.push(n)
    }
    if (!nodes.length) continue

    const total = nodes.reduce((sum, n) => sum + n.data.length, 0)
    head.style.setProperty('--s', `${Math.max(12, Math.min(SPEED, MAX_TOTAL / total))}ms`)

    let i = 0
    let lastLetter: HTMLElement | null = null

    for (const node of nodes) {
      const wrap = document.createElement('span')

      // Screen readers read the real text once; the letter spans are hidden from them
      const sr = document.createElement('span')
      sr.className = 'tw-sr'
      sr.textContent = node.data

      const visual = document.createElement('span')
      visual.setAttribute('aria-hidden', 'true')

      for (const part of node.data.split(/(\s+)/)) {
        if (!part) continue
        if (/^\s+$/.test(part)) {
          visual.append(document.createTextNode(part))
          i += part.length
          continue
        }
        // Each word stays in one piece so lines only ever break between words
        const word = document.createElement('span')
        word.className = 'tw-w'
        for (const ch of Array.from(part)) {
          const letter = document.createElement('span')
          letter.className = 'tw-c'
          letter.textContent = ch
          letter.style.setProperty('--i', String(i++))
          word.append(letter)
          lastLetter = letter
        }
        visual.append(word)
      }

      wrap.append(sr, visual)
      node.replaceWith(wrap)
      undo.push(() => wrap.replaceWith(node))
    }

    lastLetter?.classList.add('tw-last')
    undo.push(() => {
      head.classList.remove('tw-on')
      head.style.removeProperty('--s')
    })
  }

  // Start typing when a heading is on screen, reset it when it has fully left
  const timers = new Map<Element, number>()
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement
        if (e.intersectionRatio >= 0.35) {
          if (!el.classList.contains('tw-on') && !timers.has(el)) {
            timers.set(el, window.setTimeout(() => { el.classList.add('tw-on'); timers.delete(el) }, 220))
          }
        } else if (e.intersectionRatio === 0) {
          window.clearTimeout(timers.get(el))
          timers.delete(el)
          el.classList.remove('tw-on')
        }
      }
    },
    { threshold: [0, 0.35] },
  )
  heads.forEach((h) => io.observe(h))

  return () => {
    io.disconnect()
    timers.forEach((t) => window.clearTimeout(t))
    undo.reverse().forEach((f) => f())
  }
}
