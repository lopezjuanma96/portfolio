import { switchingLogo } from './chest/logo.js'

const stage = document.querySelector('.stage')
const show = switchingLogo(document.getElementById('logo'))
const narrow = matchMedia('(max-width: 760px)')
let watcher

/** The app that crosses the middle of the free space is the one the logo shows. */
function watch() {
  watcher?.disconnect()
  const line = narrow.matches ? 68 : 50
  watcher = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue
      stage.dataset.app = target.dataset.app
      show(target.dataset.app)
    }
  }, { rootMargin: `-${line}% 0px -${99 - line}% 0px` })
  document.querySelectorAll('.apps article').forEach((a) => watcher.observe(a))
}
narrow.addEventListener('change', watch)
watch()
