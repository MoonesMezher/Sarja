import { chromium } from 'file:///C:/Users/97150/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })

const info = await page.evaluate(() => {
  const footer = document.querySelector('footer')
  if (!footer) return { error: 'no footer' }
  const img = footer.querySelector('img[src*="logo"]')
  const wrap = img?.parentElement
  const col = wrap?.parentElement
  const measure = (el, label) => {
    if (!el) return { label, missing: true }
    const cs = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    return {
      label,
      tag: el.tagName,
      className: el.className,
      marginTop: cs.marginTop,
      marginRight: cs.marginRight,
      marginBottom: cs.marginBottom,
      marginLeft: cs.marginLeft,
      marginInlineStart: cs.marginInlineStart,
      marginInlineEnd: cs.marginInlineEnd,
      paddingRight: cs.paddingRight,
      paddingLeft: cs.paddingLeft,
      width: r.width,
      left: r.left,
      right: r.right,
    }
  }
  const colRect = col?.getBoundingClientRect()
  const wrapRect = wrap?.getBoundingClientRect()
  return {
    img: measure(img, 'img'),
    wrap: measure(wrap, 'wrap'),
    col: measure(col, 'col'),
    gapToColRight: colRect && wrapRect ? colRect.right - wrapRect.right : null,
    gapToColLeft: colRect && wrapRect ? wrapRect.left - colRect.left : null,
  }
})

console.log(JSON.stringify(info, null, 2))
await browser.close()
