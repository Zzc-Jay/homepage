const root = document.documentElement
const theme = document.querySelector('#theme')
const random = document.querySelector('#random')
const projects = Array.from(document.querySelectorAll('.project'))
const egg = document.querySelector('#egg')

document.querySelector('#year').textContent = new Date().getFullYear()

function updateSwitch() {
  const label = root.dataset.theme === 'night' ? '切换日间模式' : '切换夜间模式'
  theme.title = label
  theme.setAttribute('aria-label', label)
}

theme.hidden = false
updateSwitch()
let requestedTheme = root.dataset.theme || 'day'
theme.addEventListener('click', async () => {
  const next = requestedTheme = requestedTheme === 'night' ? 'day' : 'night'
  const image = new Image()
  image.src = bannerUrl(next)
  try { await image.decode() } catch { /* Allow CSS to retry. */ }
  if (next !== requestedTheme) return
  root.dataset.theme = next
  try { localStorage.setItem('zzc.theme', root.dataset.theme) } catch {}
  updateSwitch()
})

// Draw without replacement so every project gets a turn.
let deck = []
random.hidden = false
random.addEventListener('click', () => {
  if (!deck.length) deck = [...projects]
  const index = Math.floor(Math.random() * deck.length)
  const [project] = deck.splice(index, 1)
  project.click()
})

// Retain the old ten-tap easter egg without loading its image on every visit.
let clicks = 0
let reset
document.querySelector('.beian-icon').addEventListener('click', () => {
  clearTimeout(reset)
  if (++clicks >= 10) {
    clicks = 0
    egg.querySelector('img').src = '/keaizp.png'
    egg.showModal()
  } else {
    reset = setTimeout(() => { clicks = 0 }, 10000)
  }
})
