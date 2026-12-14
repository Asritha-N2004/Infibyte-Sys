const header = document.querySelector('.site-header')
const nav = document.querySelector('#site-nav')
const mobileToggle = document.querySelector('.mobile-toggle')
const mobile = matchMedia('(max-width: 1150px)')
const menus = [...document.querySelectorAll('.has-menu')]
let openMenu
let openedByHover = false

function setMenu(item, hover = false) {
  openMenu = item
  openedByHover = hover
  for (const menu of menus) {
    const expanded = menu === item
    menu.querySelector('button').setAttribute('aria-expanded', String(expanded))
    menu.querySelector('.mega').inert = !expanded
  }
}

function setMobile(open) {
  nav.toggleAttribute('data-open', open)
  mobileToggle.setAttribute('aria-expanded', String(open))
  mobileToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  if (!open) setMenu()
}

mobileToggle.addEventListener('click', () => setMobile(!nav.hasAttribute('data-open')))
mobile.addEventListener('change', () => setMobile(false))
nav.addEventListener('click', event => {
  if (event.target.closest('a[href]')) setMobile(false)
})

for (const menu of menus) {
  const toggle = menu.querySelector('.submenu-toggle')
  const trigger = menu.querySelector('.nav-pair')

  toggle.addEventListener('click', () => {
    if (openMenu === menu && !openedByHover) setMenu()
    else setMenu(menu)
  })

  trigger.addEventListener('pointerenter', event => {
    if (mobile.matches || event.pointerType !== 'mouse') return
    if (!openMenu || (openedByHover && !openMenu.querySelector('.mega').contains(document.activeElement))) {
      setMenu(menu, true)
    }
  })

  menu.addEventListener('pointerleave', () => {
    if (openMenu === menu && openedByHover && !menu.contains(document.activeElement)) setMenu()
  })
}

document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMobile(false)
  else if (openMenu && !openMenu.contains(event.target)) setMenu()
})

document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) {
    setMobile(false)
  } else if (event.target.matches(':focus-visible') && openMenu && !openMenu.contains(event.target)) {
    // Pointer focus precedes click. Collapsing a mobile panel here can move the target before click.
    setMenu()
  }
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (openMenu) {
    const toggle = openMenu.querySelector('button')
    setMenu()
    toggle.focus()
  } else if (nav.hasAttribute('data-open')) {
    setMobile(false)
    mobileToggle.focus()
  }
})

const topButton = document.querySelector('.to-top')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let pending = false

function updateScroll() {
  header.classList.toggle('scrolled', scrollY > 12)
  topButton.hidden = scrollY < 600
  pending = false
}

addEventListener('scroll', () => {
  if (!pending) requestAnimationFrame(updateScroll)
  pending = true
}, { passive: true })
reduceMotion.addEventListener('change', updateScroll)
updateScroll()
topButton.addEventListener('click', () => {
  const heading = document.querySelector('h1')
  heading.tabIndex = -1
  heading.focus({ preventScroll: true })
  scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' })
})

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('revealed')
      observer.unobserve(entry.target)
    }
  }, { threshold: .18 })
  document.querySelectorAll('[data-reveal], [data-image-reveal]').forEach(element => observer.observe(element))
}

const filters = document.querySelector('#course-filters')
if (filters) {
  const buttons = [...filters.querySelectorAll('button')]
  const cards = [...document.querySelectorAll('[data-category]')]
  const status = document.querySelector('#course-count')
  const guide = document.querySelector('[data-filter-guide="courses"]')
  filters.hidden = false

  function applyFilter(category) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === category))
    for (const card of cards) card.hidden = category !== 'all' && card.dataset.category !== category
    status.textContent = cards.filter(card => !card.hidden).length + ' courses shown.'
    if (guide) guide.hidden = category === 'all'
  }

  function applyLocation() {
    const category = new URLSearchParams(location.search).get('category')
    applyFilter(buttons.some(button => button.dataset.filter === category) ? category : 'all')
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const url = new URL(location.href)
      const category = button.dataset.filter
      if (category === 'all') url.searchParams.delete('category')
      else url.searchParams.set('category', category)
      if (url.href !== location.href) history.pushState(null, '', url)
      applyFilter(category)
    })
  }
  addEventListener('popstate', applyLocation)
  applyLocation()
}

const projectGallery = document.querySelector('.project-gallery')
if (projectGallery) {
  const filterNav = projectGallery.querySelector('.portfolio-filters')
  const filters = [...filterNav.querySelectorAll('[data-project-filter]')]
  const search = projectGallery.querySelector('#project-search')
  const cards = [...projectGallery.querySelectorAll('[data-project-category]')]
  const status = projectGallery.querySelector('.project-results')
  const empty = projectGallery.querySelector('.project-empty')
  const guide = document.querySelector('[data-filter-guide="projects"]')
  let category = 'all'

  filterNav.hidden = false
  search.closest('.project-search').hidden = false

  function renderProjects() {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    let matches = 0
    for (const card of cards) {
      const inCategory = category === 'all' || card.dataset.projectCategory === category
      const searchable = card.dataset.projectSearch.toLowerCase()
      card.hidden = !inCategory || !words.every(word => searchable.includes(word))
      if (!card.hidden) matches++
    }

    for (const filter of filters) {
      if (filter.dataset.projectFilter === category) filter.setAttribute('aria-current', 'true')
      else filter.removeAttribute('aria-current')
    }
    status.textContent = matches === 1 ? 'Showing 1 demo project' : 'Showing ' + matches + ' demo projects'
    empty.hidden = matches !== 0
    if (guide) guide.hidden = category === 'all' && words.length === 0
  }

  function readProjectLocation() {
    const params = new URLSearchParams(location.search)
    const selected = params.get('category')
    category = filters.some(filter => filter.dataset.projectFilter === selected) ? selected : 'all'
    search.value = params.get('q') ?? ''
    renderProjects()
  }

  function updateProjectLocation(historyMethod) {
    const url = new URL(location.href)
    if (category === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', category)
    const query = search.value.trim()
    if (query) url.searchParams.set('q', query)
    else url.searchParams.delete('q')
    if (url.href !== location.href) history[historyMethod](null, '', url)
    renderProjects()
  }

  for (const filter of filters) {
    filter.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      category = filter.dataset.projectFilter
      updateProjectLocation('pushState')
    })
  }
  search.addEventListener('input', () => updateProjectLocation('replaceState'))
  empty.querySelector('[data-reset-projects]').addEventListener('click', () => {
    category = 'all'
    search.value = ''
    updateProjectLocation('pushState')
    search.focus()
  })
  addEventListener('popstate', readProjectLocation)
  readProjectLocation()
}

const form = document.querySelector('.message-form')
if (form) {
  const status = document.querySelector('#form-status')
  const submit = form.querySelector('button')
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (submit.disabled) return
    submit.disabled = true
    status.textContent = 'Sending your message…'
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      status.textContent = result.message
      if (response.ok && result.accepted === true) form.reset()
    } catch {
      status.textContent = 'We couldn’t confirm receipt. Please try again or use one of the email links on this page.'
    } finally {
      submit.disabled = false
    }
  })
}
