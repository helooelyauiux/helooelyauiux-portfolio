/**
 * Typewriter effect for the big headings (the hero title and every section title).
 *
 * Each heading is split into letters that appear one by one with a little blinking caret,
 * every time the heading scrolls into view (down OR up). Colors, italics and line breaks
 * are kept because only the text itself is split, never the tags around it.
 *
 * Safe by default: headings stay fully visible. A heading is only hidden (armed) when it is
 * about to scroll into view, then typed, and made visible again once it is far off screen.
 * Letters are revealed from the clock, not from per-letter CSS animations: if the browser
 * is busy and drops frames, the next frame reveals every letter that is due, so none can
 * ever be skipped. Skipped for people who prefer reduced motion. Returns a cleanup function
 * that puts the original text back.
 */
const SELECTOR = 'h1.hero-title, h2.big'
const SPEED = 34 // ms per letter
const MAX_TOTAL = 2200 // a long heading never takes longer than this to type (ms)
const START_DELAY = 220 // ms to wait after the heading appears

type State = { letters: HTMLElement[]; step: number; phase: 'idle' | 'wait' | 'typing' | 'done'; timer?: number; raf?: number }

export function initTyping() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const undo: Array<() => void> = []
  const states = new Map<HTMLElement, State>()

  for (const head of Array.from(document.querySelectorAll<HTMLElement>(SELECTOR))) {
    // Collect the text pieces first (so we don't edit the tree while walking it)
    const walker = document.createTreeWalker(head, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    while (walker.nextNode()) {
      const n = walker.currentNode as Text
      if (n.data.trim()) nodes.push(n)
    }
    if (!nodes.length) continue

    const letters: HTMLElement[] = []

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
          continue
        }
        // Each word stays in one piece so lines only ever break between words
        const word = document.createElement('span')
        word.className = 'tw-w'
        for (const ch of Array.from(part)) {
          const letter = document.createElement('span')
          letter.className = 'tw-c'
          letter.textContent = ch
          word.append(letter)
          letters.push(letter)
        }
        visual.append(word)
      }

      wrap.append(sr, visual)
      node.replaceWith(wrap)
      undo.push(() => wrap.replaceWith(node))
    }

    states.set(head, { letters, step: Math.max(12, Math.min(SPEED, MAX_TOTAL / letters.length)), phase: 'idle' })
  }

  /** Back to the normal, fully visible heading. */
  const disarm = (head: HTMLElement, st: State) => {
    window.clearTimeout(st.timer)
    cancelAnimationFrame(st.raf ?? 0)
    st.timer = st.raf = undefined
    st.phase = 'idle'
    for (const l of st.letters) l.classList.remove('tw-v', 'tw-cur', 'tw-end')
    head.classList.remove('tw-armed')
  }

  /** Hide the letters, ready to be typed. */
  const arm = (head: HTMLElement, st: State) => {
    if (st.phase === 'idle') head.classList.add('tw-armed')
  }

  const play = (head: HTMLElement, st: State) => {
    if (st.phase !== 'idle') return
    head.classList.add('tw-armed')
    st.phase = 'wait'
    st.timer = window.setTimeout(() => {
      st.phase = 'typing'
      const t0 = performance.now()
      let shown = 0
      const tick = () => {
        // How many letters are due by now. Catches up after a slow frame instead of skipping.
        const due = Math.min(st.letters.length, Math.floor((performance.now() - t0) / st.step) + 1)
        while (shown < due) {
          if (shown > 0) st.letters[shown - 1].classList.remove('tw-cur')
          st.letters[shown].classList.add('tw-v', 'tw-cur')
          shown++
        }
        if (shown < st.letters.length) {
          st.raf = requestAnimationFrame(tick)
        } else {
          const last = st.letters[st.letters.length - 1]
          last.classList.remove('tw-cur')
          last.classList.add('tw-end') // caret blinks a few times, then goes away
          st.phase = 'done'
        }
      }
      tick()
    }, START_DELAY)
  }

  // 1. Just before a heading scrolls into view (above OR below), hide it so it can be typed.
  //    Once it is far away again it becomes a normal visible heading.
  const zone = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const head = e.target as HTMLElement
        const st = states.get(head)
        if (!st) continue
        if (e.isIntersecting) arm(head, st)
        else disarm(head, st)
      }
    },
    { rootMargin: '30% 0px 30% 0px', threshold: 0 },
  )

  // 2. When enough of it is on screen, type it.
  const view = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const head = e.target as HTMLElement
        const st = states.get(head)
        if (st && e.intersectionRatio >= 0.35) play(head, st)
      }
    },
    { threshold: [0.35] },
  )

  states.forEach((_, head) => { zone.observe(head); view.observe(head) })

  return () => {
    zone.disconnect()
    view.disconnect()
    states.forEach((st, head) => disarm(head, st))
    undo.reverse().forEach((f) => f())
  }
}
