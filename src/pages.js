import { company, contacts, udemy, categories, courses, services } from './content.js'
import { projectCategories, projects } from './projects.js'
import { industryGuides } from './industries.js'
import { editorialAlt } from './editorial-art.js'
import { serviceDetails, courseDetails, projectValidation, industryExercises, catalogGuides } from './detail-content.js'
import { resourcePages } from './resource-pages.js'
import { navigationPages, solutionLinks, technologyLinks, resourceLinks, careersLinks } from './navigation-pages.js'

const shapes = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m6 12 6-6 6 6m-6-6v13"/>',
  cloud: '<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11.7 1A3.5 3.5 0 0 0 7 18Z"/>',
  shield: '<path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a11 11 0 0 1-6-6l2-2-2-5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  folder: '<path d="M3 6h7l2 2h9v11H3z"/><path d="M3 11h18"/>',
  plan: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6m-6 4h6m-6 4h4"/>',
  industry: '<path d="M3 20V9l6 3V6l6 3V4h5v16H3Zm4-4h2m3 0h2m3 0h1"/>',
  brand: '<path d="m12 3 8 5v8l-8 5-8-5V8l8-5Zm0 4 4 5-4 5-4-5 4-5Z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 1-1.8 1.2-1.8 2.8m0 3h.01"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18m-12 4 3 2-3 2m5 0h3"/>',
  model: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m6.5 6.5 3.4 3.4m4.2 0 3.4-3.4m-11 11 3.4-3.4m4.2 0 3.4 3.4"/>',
  consult: '<path d="M4 4h16v11H9l-5 4V4Zm4 5h8m-8 3h5"/>',
  mobile: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 6h4m-3 12h2"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  chart: '<path d="M4 4v16h16M8 16v-4m5 4V8m5 8V5"/>',
  health: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
  bank: '<path d="m3 8 9-5 9 5H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18"/>',
  book: '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  shop: '<path d="M4 9h16l-1 11H5L4 9Zm5 1V7a3 3 0 0 1 6 0v3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
}

export function icon(name) {
  return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes[name] + '</svg>'
}

export function link(path, text, style = 'text-link', glyph = 'arrow') {
  return `<a class="${style}" href="${path}">${text} ${icon(glyph)}</a>`
}

function contactCards(people = contacts, describe = false) {
  return `<div class="contact-cards">${people.map(contact => `<article class="contact-card">
    <h3>${contact.name}</h3>
    ${describe ? `<p>${contact.name === 'HR Department' ? 'Career and HR enquiries.' : 'Project and general business enquiries.'}</p>` : ''}
    <div class="contact-card-links">
      <a href="tel:${contact.telephone}">${icon('phone')}<span>${contact.mobile}</span></a>
      <a href="mailto:${contact.email}">${icon('mail')}<span>${contact.email}</span></a>
    </div>
  </article>`).join('')}</div>`
}

function brand(dark = false) {
  const image = dark ? 'logo-white.svg' : 'logo-header.svg'
  const label = dark ? company : 'Infibyte Systems'
  return `<a class="brand" href="/" aria-label="${label} home"><img src="/${image}" width="${dark ? 231 : 392}" height="64" alt=""></a>`
}

const industries = [
  { slug: 'healthcare', title: 'Healthcare', icon: 'health', description: 'Consider information security and data governance.',
    example: 'Teams responsible for sensitive information can use risk assessment and data governance scenarios to practice evaluating safeguards.', category: 'security-quality', resource: 'Security &amp; Quality courses' },
  { slug: 'banking-finance', title: 'Banking &amp; Finance', icon: 'bank', description: 'Explore security risk and control decisions.',
    example: 'Use security practice scenarios to work through how to identify information risks, choose controls and evaluate evidence.', category: 'security-quality', resource: 'Security &amp; Quality courses' },
  { slug: 'education', title: 'Education', icon: 'book', description: 'Discover independent certification practice resources.',
    example: 'Learners and educators can use the catalog to find scenario-based questions for cloud computing, security, data and project management.', category: '', resource: 'Certification practice courses' },
  { slug: 'retail-ecommerce', title: 'Retail &amp; E-commerce', icon: 'shop', description: 'Explore cloud application decisions.',
    example: 'Cloud practice scenarios cover application design and resilience, concepts that apply when considering how an online service handles changing demand.', category: 'cloud', resource: 'Cloud courses' },
  { slug: 'manufacturing', title: 'Manufacturing', icon: 'industry', description: 'Explore data pipelines and operational monitoring.',
    example: 'Data engineering practice covers batch and streaming pipelines, data quality and reliability. These are useful concepts when reasoning through operational reporting.', category: 'data-ai', resource: 'Data &amp; AI courses' },
  { slug: 'it-technology', title: 'IT &amp; Technology', icon: 'code', description: 'Explore software quality and technical certification topics.',
    example: 'Software testing scenarios cover test design, defect reporting and the evidence teams use to assess quality.', category: 'security-quality', resource: 'Security &amp; Quality courses' },
].map(industry => ({ ...industry, ...industryGuides[industry.slug], path: '/industries/' + industry.slug + '/' }))

const industryDirectory = [...industries, {
  ...industryGuides['logistics-supply-chain'],
  slug: 'logistics-supply-chain',
  title: 'Logistics &amp; Supply Chain',
  icon: 'folder',
  description: 'A practice concept for checking inventory data and reporting discrepancies.',
  category: 'data-ai',
  resource: 'Data &amp; AI courses',
  path: '/industries/logistics-supply-chain/',
  concept: true,
}]

const navigation = [
  { path: '/about/', label: 'About' },
  { label: 'Services', introduction: 'Find the right IT service for your project.', overview: ['/services/', 'View all services'],
    items: services.map(service => service.slug === 'ai-machine-learning-solutions' ? { ...service, title: 'AI &amp; Machine Learning' } : service) },
  { label: 'Solutions', introduction: 'Explore ways to scope your project.', overview: ['/solutions/', 'View all solutions'], items: solutionLinks },
  { label: 'Industries', introduction: 'See where these skills can apply.', overview: ['/industries/', 'View industries'],
    items: industryDirectory.map(industry => industry.slug === 'logistics-supply-chain' ? { ...industry, title: 'Logistics' } : industry) },
  { label: 'Projects', introduction: 'Explore the demo portfolio by category.', overview: ['/portfolio/', 'View portfolio'],
    items: projectCategories.map(category => ({ ...category, title: category.title + ' Projects' })) },
  { label: 'Technologies', introduction: 'Understand technology selection criteria.', overview: ['/technologies/', 'View all technologies'], items: technologyLinks },
  { label: 'Resources', introduction: 'Find guides, answers and practice resources.', overview: ['/resources/', 'View all resources'], items: resourceLinks },
  { label: 'Careers', introduction: 'Find career information and contact HR.', overview: ['/careers/', 'Visit Careers'], items: careersLinks },
  { path: '/contact/', label: 'Contact Us' },
]

function menu({ label, introduction, overview, items }) {
  return `<li class="has-menu">
    <div class="nav-pair"><button type="button" class="submenu-toggle label-toggle" aria-controls="menu-${label}" aria-expanded="false">${label}${icon('down')}</button></div>
    <div class="mega" id="menu-${label}" inert>
      <div class="mega-intro"><span class="eyebrow">${label}</span><strong>${introduction}</strong>${link(...overview)}</div>
      <div class="mega-links">${items.map(item => `<a href="${item.path}"><span class="tile-icon">${icon(item.icon)}</span><span><strong>${item.title}</strong><small>${item.description}</small></span></a>`).join('')}</div>
    </div>
  </li>`
}

export function layout({ path, title, description, body }) {
  const isHome = path === '/'
  const escapeMetadata = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const metadataTitle = escapeMetadata(isHome ? title : title + ' | Infibyte Systems')
  const documentTitle = isHome ? 'Infibyte Systems' : metadataTitle
  const metadataDescription = escapeMetadata(description)
  const homeUrl = 'https://infibyte.vercel.app/'
  const homeImage = homeUrl + 'visuals/editorial/cloud-network-1024.webp'
  const homeImageAlt = 'A glowing computing core connected to cloud and server modules'
  const current = target => path === target ? ' aria-current="page"' : path.startsWith(target) && target !== '/' ? ' aria-current="location"' : ''
  return `<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${documentTitle}</title><meta name="description" content="${metadataDescription}">
<meta name="theme-color" content="#23364A"><meta property="og:type" content="website"><meta property="og:title" content="${isHome ? 'INFIBYTE SYSTEMS' : documentTitle}"><meta property="og:description" content="${isHome ? '' : metadataDescription}">
${isHome ? `<link rel="canonical" href="${homeUrl}">
<meta property="og:url" content="${homeUrl}"><meta property="og:site_name" content="Infibyte Systems">
<meta property="og:image" content="${homeImage}"><meta property="og:image:alt" content="${homeImageAlt}">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${metadataTitle}"><meta name="twitter:description" content="${metadataDescription}">
<meta name="twitter:image" content="${homeImage}"><meta name="twitter:image:alt" content="${homeImageAlt}">` : ''}
${path === '/404.html' ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><script type="module" src="/client.js"></script>
</head><body>
<a class="skip" href="#content">Skip to content</a>
<header class="site-header"><div class="wrap header-inner">${brand()}
<button class="mobile-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="Open navigation">${icon('menu')}${icon('close')}</button>
<nav id="site-nav" aria-label="Main navigation"><ul>${navigation.map(item => item.items ? menu(item) : `<li><a href="${item.path}"${current(item.path)}${item.path === '/contact/' ? ' class="button header-cta"' : ''}>${item.label}</a></li>`).join('')}</ul></nav></div></header>
<main id="content" data-page="${path}">${body}</main>
<footer class="site-footer"><div class="wrap">
<div class="footer-grid"><div>${brand(true)}<p>Independent IT certification preparation for learners, professionals and teams.</p></div>
<div><h2>Company</h2><a href="/about/">About</a><a href="/services/">IT services</a><a href="/portfolio/">Portfolio</a><a href="/contact/">Contact Us</a></div>
<div><h2>Learning</h2><a href="/courses/">Course catalog</a><a href="${udemy}">Infibyte on Udemy</a></div>
<div><h2>Get in touch</h2>${contactCards()}</div></div>
<div class="footer-base">© ${new Date().getUTCFullYear()} ${company}.</div></div></footer>
<button class="to-top" aria-label="Back to top" hidden>${icon('up')}</button>
</body></html>`
}

const halfPageSizes = '(max-width: 700px) 92vw, (max-width: 1300px) 43vw, 560px'
const courseCardSizes = '(max-width: 470px) 92vw, (max-width: 850px) 44vw, (max-width: 1300px) 28vw, 390px'
function picture({ name, small, large, height, sizes = halfPageSizes, alt = '', className = '' }) {
  return `<div class="visual-frame ${className}" data-image-reveal><img
    src="/visuals/${name}-${small}.webp"
    srcset="/visuals/${name}-${small}.webp ${small}w, /visuals/${name}-${large}.webp ${large}w"
    sizes="${sizes}" width="${large}" height="${height}" alt="${alt}" loading="lazy" decoding="async"></div>`
}

function editorialPicture(name, card = false) {
  return picture({
    name: 'editorial/' + name, small: 320, large: 412, height: 412,
    sizes: card ? courseCardSizes : '(max-width: 480px) 92vw, 412px',
    alt: editorialAlt[name],
    className: card ? 'topic-art' : 'editorial-art',
  })
}

const aboutPicture = (alt = '') => picture({
  name: 'about-architecture', small: 540, large: 1080, height: 720, alt,
  className: 'about-art',
})

const coursePicture = (course, detail = false) => picture({
  name: 'courses/' + course.slug, small: 360, large: 762, height: 508,
  sizes: detail ? halfPageSizes : courseCardSizes,
  alt: course.imageAlt,
  className: detail ? 'course-art detail-art' : 'course-art',
})

export const eyebrow = text => `<span class="eyebrow">${text}</span>`
export const intro = (label, title, description, actions = '', visual = '') => `<section class="page-intro"><div class="wrap${visual ? ' intro-with-art' : ''}"><div>${label ? eyebrow(label) : ''}<h1>${title}</h1><p>${description}</p>${actions}</div>${visual}</div></section>`
export const contactCta = (title = 'How can we help?', description = 'Tell us what you’re preparing for or ask about learning resources for your team.') => `<section class="section wrap"><div class="contact-cta" data-reveal><div><h2>${title}</h2><p>${description}</p></div>${link('/contact/', 'Contact Us', 'button light')}</div></section>`
function directoryCard({ title, description, path, icon: glyph, artwork, category, badge, action = 'Learn More', className, attributes = '' }) {
  return `<article class="course-card directory-card ${className}" ${attributes}>
    ${artwork}
    <div class="course-copy">
      <div class="directory-meta"><span class="tile-icon">${icon(glyph)}</span>
        ${category ? eyebrow(category) : ''}${badge ? `<span class="project-badge">${badge}</span>` : ''}</div>
      <h3>${title}</h3><p>${description}</p>
      ${link(path, action + ' <span class="sr-only">about ' + title + '</span>')}
    </div>
  </article>`
}

export const courseCard = course => directoryCard({
  ...course, icon: course.category.icon, category: course.category.name,
  artwork: coursePicture(course), className: 'catalog-course',
  attributes: `data-category="${course.category.slug}"`,
})

const serviceArt = {
  'web-development': 'Three layered browser windows with a chart and content panels',
  'software-development': 'Interlocking ceramic and slate-blue software modules on a shared rail',
  'ai-machine-learning-solutions': 'Grouped samples mapped through a lattice onto a curved separator',
  'data-analytics-business-intelligence': 'Analytics columns beside a segmented ring chart',
  'cloud-computing-devops': 'A frosted cloud connected to three deployment stages',
  'cybersecurity-solutions': 'A faceted shield protecting a sealed technology enclosure',
  'it-consulting-support': 'Glass discussion panes and a compass needle over drafting layers',
}

const featuredServices = services.filter(service => serviceArt[service.slug])
const mobileAppService = services.find(service => service.slug === 'mobile-app-development')

function serviceCard(service) {
  const artwork = picture({
    name: 'services/' + service.slug, small: 320, large: 412, height: 412,
    sizes: courseCardSizes, alt: serviceArt[service.slug],
  })
  return directoryCard({ ...service, artwork, className: 'service-card' })
}

export const checks = items => `<ul class="checks">${items.map(item => `<li>${icon('check')}${item}</li>`).join('')}</ul>`

function homeOverview() {
  const featuredProjects = ['business-management-dashboard', 'ai-powered-document-assistant']
    .map(slug => projects.find(project => project.slug === slug))
  const featured = [courses[0], courses[2], courses[4]]
  return `<div class="muted"><div class="section wrap home-overview">
    <section aria-labelledby="home-services">
      <h2 id="home-services">Services</h2><p>Find a starting point for building software, improving a workflow or making better use of data.</p>
      <ul class="home-links">${services.slice(0, 4).map(service => `<li><a href="${service.path}">
        <span class="tile-icon">${icon(service.icon)}</span><strong>${service.title}</strong>${icon('arrow')}
      </a></li>`).join('')}</ul>
      ${link('/services/', 'View all services')}
    </section>
    <section aria-labelledby="home-courses">
      <h2 id="home-courses">Courses</h2><p>Choose independent practice tests based on the technical decisions you want to review.</p>
      <ul class="home-links">${featured.map(course => `<li><a href="${course.path}">
        <span class="tile-icon">${icon(course.category.icon)}</span><span><strong>${course.title}</strong><small>${course.category.name}</small></span>${icon('arrow')}
      </a></li>`).join('')}</ul>
      ${link('/courses/', 'View all courses')}
    </section>
  </div></div>
  <section class="section wrap home-featured" aria-labelledby="home-projects">
    <div class="section-heading"><div><h2 id="home-projects">Featured Projects</h2><p>Demo concepts that show how a solution could work.</p></div>
      ${link('/portfolio/', 'View all demo projects')}</div>
    <div class="directory-grid home-featured-grid">${featuredProjects.map(projectDirectoryCard).join('')}</div>
  </section>
  <div class="section wrap home-overview home-overview-secondary">
    <section aria-labelledby="home-industries">
      <h2 id="home-industries">Industries</h2>
      <p>Explore how the skills covered by our practice resources apply across sectors.</p>
      <ul class="home-industry-links">${industries.map(industry => `<li>${link(industry.path, industry.title)}</li>`).join('')}</ul>
    </section>
    <section aria-labelledby="home-strengths">
      <h2 id="home-strengths">Why Choose Us</h2>
      <dl class="home-strengths">
        <div><dt>Practice real decisions</dt><dd>Work through realistic scenarios that ask you to apply technical concepts.</dd></div>
        <div><dt>Understand your results</dt><dd>Use answer explanations to see where your reasoning went off track and decide what to revisit.</dd></div>
      </dl>
      <ul class="home-guide-links">
        <li id="workflow-title">${link('/how-we-work/', 'How we work')}</li>
        <li id="innovation-title">${link('/innovation/', 'Innovation')}</li>
        <li id="faq-title">${link('/faqs/', 'FAQs')}</li>
      </ul>
    </section>
  </div>`
}

function homeExplore() {
  const destinations = [
    { title: 'Solutions', description: 'Explore ways to scope automation, modernization and custom software projects.', glyph: 'layers', path: '/solutions/' },
    { title: 'Technologies', description: 'Compare technology choices for applications, data, cloud and release workflows.', glyph: 'code', path: '/technologies/' },
    { title: 'Resources', description: 'Find articles, practice guides, FAQs and project documentation guidance.', glyph: 'book', path: '/resources/' },
    { title: 'Careers', description: 'Check the published vacancy status and find the right HR contact.', glyph: 'target', path: '/careers/' },
  ]
  return `<section class="section muted home-explore" aria-labelledby="home-explore"><div class="wrap">
    <h2 id="home-explore">Explore Infibyte</h2>
    <div class="home-explore-grid">${destinations.map(item => `<article class="detail-card">
      <span class="tile-icon">${icon(item.glyph)}</span><h3>${item.title}</h3><p>${item.description}</p>
      ${link(item.path, 'Explore <span class="sr-only">' + item.title + '</span>')}
    </article>`).join('')}</div>
  </div></section>`
}

function homeContact() {
  return `  <section class="section wrap" aria-labelledby="connect-title"><div class="contact-cta home-connect">
    <div class="home-connect-heading"><div><h2 id="connect-title">Contact Infibyte</h2><p>Ask about certification practice, team learning or a project enquiry.</p></div>
      ${link('/contact/', 'Contact Us', 'button light')}
    </div>
    ${contactCards()}
  </div></section>`
}

function projectPicture(project, detail = false) {
  const [small, large] = project.imageWidths ?? [360, 508]
  return picture({
    name: 'projects/' + project.slug, small, large, height: large,
    sizes: detail ? halfPageSizes : courseCardSizes,
    alt: project.alt,
    className: detail ? 'project-art project-detail-art' : 'project-art',
  })
}

function projectCard(project) {
  const description = [project.title, project.category.title, project.description, ...project.features].join(' ')
  return `<article class="course-card project-card" data-project-category="${project.category.slug}" data-project-search="${description}">
    ${projectPicture(project)}
    <div class="course-copy">
      <div class="project-card-meta">${eyebrow(project.category.title)}<span class="project-badge">Demo concept</span></div>
      <h3>${project.title}</h3><p>${project.description}</p>
      ${link(project.path, 'View Details <span class="sr-only">for ' + project.title + '</span>')}
    </div>
  </article>`
}

function projectDirectoryCard(project) {
  const searchable = [project.title, project.category.title, project.description, ...project.features].join(' ')
  return directoryCard({
    ...project, icon: project.category.icon, category: project.category.title, badge: 'Demo concept',
    artwork: projectPicture(project), action: 'View Details', className: 'project-card',
    attributes: `data-project-category="${project.category.slug}" data-project-search="${searchable}"`,
  })
}

function relatedProjects(project) {
  return project.related.map(slug => projects.find(candidate => candidate.slug === slug))
}

function industryBreadcrumb(industry) {
  return `<nav class="wrap industry-breadcrumb" aria-label="Breadcrumb"><ol>
    <li><a href="/">Home</a></li>
    ${industry ? `<li><a href="/industries/">Industries</a></li><li aria-current="page">${industry.title}</li>`
      : '<li aria-current="page">Industries</li>'}
  </ol></nav>`
}

function industryPicture(industry, detail = false) {
  const [small, large] = industry.imageWidths ?? [360, 508]
  return picture({
    name: 'industries/' + industry.slug, small, large, height: large,
    sizes: detail ? halfPageSizes : courseCardSizes,
    alt: industry.alt,
    className: detail ? 'industry-cover industry-cover-detail' : 'industry-cover',
  })
}

function industryCard(industry) {
  return directoryCard({
    ...industry, artwork: industryPicture(industry), className: 'industry-card',
    action: 'View Details', badge: industry.concept ? 'Concept guide' : '',
  })
}

function contentCards(cards) {
  return `<div class="detail-card-grid">${cards.map(({ title, description, glyph, path, label, note }) => `
    <article class="detail-card">
      <span class="tile-icon">${icon(glyph ?? 'plan')}</span>
      <h3>${title}</h3><p>${description}</p>
      ${note ? `<p class="detail-note">${note}</p>` : ''}
      ${path ? link(path, label, 'text-link') : ''}
    </article>`).join('')}</div>`
}

function filteredCatalogGuide(catalog) {
  return `<section class="section wrap filter-guide" data-filter-guide="${catalog}" hidden>
    <h2>${catalog === 'courses' ? 'Choosing and using practice tests' : 'Working with demo projects'}</h2>
    ${contentCards(catalogGuides[catalog].map(([title, description, path]) => ({
      title, description, path, label: 'Explore <span class="sr-only">' + title + '</span>',
    })))}
  </section>`
}

function industryDetails(industry) {
  const resourcePath = '/courses/' + (industry.category ? '?category=' + industry.category : '')
  const exercises = industryExercises[industry.slug].map(([title, description], index) => ({
    title, description, note: industry.focus[index], glyph: ['target', 'layers', 'check'][index],
  }))
  const related = services.filter(service => industry.services.includes(service.slug))
  return industryBreadcrumb(industry) +
    intro(industry.concept ? 'Concept guide' : '', industry.title, industry.introduction,
      `<div class="page-actions">${link(resourcePath, industry.resource, 'button')}</div>`, industryPicture(industry, true)) +
    `<section class="section wrap industry-scenario" aria-labelledby="industry-scenario">
      <h2 id="industry-scenario">Practice scenario</h2><p>${industry.scenario}</p>
    </section>
    <section class="section muted" aria-labelledby="industry-practice"><div class="wrap">
      <h2 id="industry-practice">What to practice</h2>${contentCards(exercises)}
    </div></section>
    <section class="section wrap" aria-labelledby="industry-services">
      <h2 id="industry-services">Related services</h2>
      ${contentCards(related.map(service => ({
        ...service, glyph: service.icon, label: 'Learn More <span class="sr-only">about ' + service.title + '</span>',
      })))}
    </section>`
}

function courseDetailPage(course) {
  const detail = courseDetails[course.slug]
  return intro(course.category.name, course.title, course.description,
    `<div class="page-actions">${link(course.url, 'View on Udemy', 'button', 'external')}${link('/courses/?category=' + course.category.slug, 'Browse related courses')}</div>`, coursePicture(course, true)) +
    `<section class="section wrap editorial" aria-labelledby="course-audience"><h2 id="course-audience">Who this course is for</h2><p>${detail.audience}</p></section>
    <section class="section muted" aria-labelledby="course-practice"><div class="wrap">
      <h2 id="course-practice">What you’ll practice</h2>
      ${contentCards(course.outcomes.map((description, index) => ({ title: detail.outcomes[index], description, glyph: ['target', 'layers'][index] })))}
    </div></section>
    <section class="section wrap editorial" aria-labelledby="course-exercise"><h2 id="course-exercise">Try a practice exercise</h2><p>${detail.exercise}</p></section>
    <section class="section muted" aria-labelledby="course-access"><div class="wrap editorial">
      <h2 id="course-access">Course access</h2><div><p>Infibyte provides independent certification practice. Check Udemy for current course access and enrollment, and confirm exam requirements with the certification provider.</p>
      ${link(course.url, 'Check access on Udemy', 'text-link', 'external')}</div>
    </div></section>` +
    contactCta('Questions about this course?', 'Get in touch for help finding the right learning resource.')
}

function serviceDetailVisual(service) {
  const mobile = service.slug === mobileAppService.slug
  const artwork = picture({
    name: 'services/' + service.slug, small: mobile ? 480 : 320, large: mobile ? 900 : 412,
    height: mobile ? 600 : 412,
    sizes: '(max-width: 480px) 92vw, 475px',
    alt: mobile ? 'Two mobile device frames with abstract interface layers in slate blue and white' : serviceArt[service.slug],
    className: 'service-cover-art',
  })

  return `<div class="service-cover">${artwork}
    <span class="tile-icon service-cover-icon">${icon(service.icon)}</span>
  </div>`
}

function serviceDetailPage(service) {
  const content = serviceDetails[service.slug]
  const focus = content.slice(0, 3).map(([title, description], index) => ({
    title, description, glyph: ['plan', service.icon, 'check'][index],
  }))
  return intro('IT Services', service.title, service.description,
    `<div class="page-actions">${link('/contact/', 'Discuss your project', 'button')}${link('/services/', 'All IT services')}</div>`,
    serviceDetailVisual(service)) +
    `<section class="section wrap editorial" aria-labelledby="service-focus"><h2 id="service-focus">${service.scope}</h2><p>${service.details}</p></section>
    <section class="section muted" aria-labelledby="service-scope"><div class="wrap">
      <h2 id="service-scope">Scope to discuss</h2>${contentCards(focus)}
    </div></section>
    <section class="section wrap editorial" aria-labelledby="service-brief"><h2 id="service-brief">${content[3][0]}</h2><p>${content[3][1]}</p></section>` +
    contactCta('Discuss your requirements', 'Tell us what you want to improve and what constraints we should account for.')
}

function projectDetailPage(project) {
  return intro('Demo Project · ' + project.category.title, project.title, project.description,
    `<div class="page-actions">${link('/portfolio/', 'All Projects', 'button')}${link(project.category.path, 'Explore this category')}</div>`,
    `<figure class="project-figure">${projectPicture(project, true)}<figcaption>Concept illustration</figcaption></figure>`) +
    `<div class="section wrap project-detail-layout">
      <section class="project-context"><h2>Project overview</h2><p>${project.overview}</p><p class="project-disclosure">Demonstration concept. No client delivery or production deployment is claimed.</p></section>
      <section class="project-context"><h2>Problem statement</h2><p>${project.problem}</p></section>
      <section class="project-context"><h2>Proposed solution</h2><p>${project.solution}</p></section>
      <section class="project-context"><h2>Key features</h2><p>These features define the proposed demo scope.</p>${checks(project.features)}</section>
    </div>
    <section class="section muted"><div class="wrap editorial"><h2>What to validate</h2><p>${projectValidation[project.slug]}</p></div></section>
    <section class="section wrap"><h2>Related demo projects</h2><div class="course-grid project-related">${relatedProjects(project).map(projectCard).join('')}</div></section>`
}

export const pages = [
  {
    path: '/', title: 'Infibyte Systems | IT Solutions & Technology Services',
    description: 'Explore IT solutions from Infibyte Systems, including web and software development, AI and machine learning, data analytics, cloud and DevOps, and IT consulting.',
    body: `<section class="hero home-hero"><div class="wrap hero-inner">
      <div class="hero-copy"><span class="home-brand-label">Infibyte Systems</span><h1>IT services and practical tech learning.</h1><p>Explore Infibyte’s IT service areas and independent certification practice resources for students, professionals and teams.</p>
      <div class="hero-actions">${link('/courses/', 'Explore Courses', 'button light')}${link('/services/', 'Explore Services', 'button outline')}</div></div>
      <div class="hero-stage"><div class="hero-art visual-frame">
        <img src="/visuals/editorial/cloud-network-1024.webp" srcset="/visuals/editorial/cloud-network-600.webp 600w, /visuals/editorial/cloud-network-1024.webp 1024w" sizes="(max-width: 700px) 92vw, (max-width: 1300px) 46vw, 580px" width="1024" height="1024" alt="Frosted-glass data paths connect a glowing computing core to cloud and server modules" fetchpriority="high" decoding="async">
      </div></div>
    </div></section>
    <section class="section wrap about-grid home-about" aria-labelledby="home-about-heading">${aboutPicture('Abstract architectural pavilion of nested slate-blue metal, white ceramic and frosted glass')}<div><h2 id="home-about-heading">About Infibyte</h2><p>Infibyte Systems Private Limited publishes independent IT certification practice resources and welcomes enquiries about technology projects.</p>${link('/about/', 'About the company')}</div></section>
    ${homeOverview()}
    ${homeExplore()}
    ${homeContact()}`,
  },
  {
    path: '/courses/', title: 'Courses',
    description: 'Browse published Infibyte practice tests across cloud, security, software testing, data, AI and project management.',
    body: intro('Courses', 'Find the right practice test.', 'Browse selected certification practice tests published by Infibyte Systems. Explore the topics covered and continue to Udemy for course access.') +
      `<section class="section wrap"><h2>Course catalog</h2>
       <div class="filters" id="course-filters" aria-label="Filter courses" hidden><button type="button" data-filter="all" aria-pressed="true">All courses</button>${categories.map(category => `<button type="button" data-filter="${category.slug}" aria-pressed="false">${category.name}</button>`).join('')}</div>
       <p class="sr-only" id="course-count" role="status"></p><div class="directory-grid">${courses.map(courseCard).join('')}</div>
       <p class="catalog-link">${link(udemy, 'Infibyte on Udemy', 'text-link', 'external')}</p></section>${filteredCatalogGuide('courses')}${contactCta('Questions about a course?', 'Ask us about choosing a practice test or finding resources for your team.')}`,
  },
  {
    path: '/services/', title: 'IT Services',
    description: 'Explore Infibyte’s eight IT service areas, including web and mobile development, software, AI, data, cloud, security and consulting.',
    body: intro('Services', 'IT services for your next project', 'Explore the service areas below and tell us what you need to build, improve or support.') +
      `<section class="section wrap" aria-labelledby="service-directory">
        <h2 id="service-directory">Explore IT services</h2>
        <div class="directory-grid">${featuredServices.map(serviceCard).join('')}</div>
      </section>
      <section class="section muted"><div class="wrap about-grid mobile-service-feature">
        ${picture({ name: 'services/mobile-app-development', small: 480, large: 900, height: 600,
          alt: 'Two mobile device frames with abstract interface layers in slate blue and white', className: 'resource-art' })}
        <div><h2>${mobileAppService.title}</h2><p>${mobileAppService.description}</p>
          <p>${mobileAppService.details}</p>${link(mobileAppService.path, 'Learn More <span class="sr-only">about Mobile App Development</span>')}</div>
      </div></section>` +
      contactCta('Have an IT project in mind?', 'Share your requirements, current systems and any timeline constraints so we can discuss the scope.'),
  },
  {
    path: '/about/', title: 'About',
    description: 'Learn about Infibyte Systems Private Limited, its IT services, certification practice resources and company information.',
    body: intro('Company overview', 'Infibyte Systems Private Limited', 'Infibyte Systems lists IT service areas for project enquiries and publishes independent IT certification practice resources.') +
      `<section class="section wrap about-grid" aria-labelledby="about-who">
        ${editorialPicture('workspace')}
        <div data-reveal><h2 id="about-who">Who we are</h2><p>Infibyte publishes practice resources for students, working professionals and teams. The course listings explain what learners review and link to Udemy for access.</p>
        ${link(udemy, 'View the Infibyte publisher profile', 'text-link', 'external')}</div>
      </section>
      <section class="section muted"><div class="wrap editorial" aria-labelledby="about-what">
        <div><h2 id="about-what">What we do</h2><p>Explore project services and learning resources from their respective directories.</p></div>
        <ul class="about-link-list">
          <li>${link('/services/', 'IT services')}<p>Find service descriptions and topics to cover when discussing project scope.</p></li>
          <li>${link('/courses/', 'Certification practice courses')}<p>Browse available practice tests and their learning outcomes.</p></li>
        </ul>
      </div></section>
      <section class="section wrap editorial" aria-labelledby="industries">
        <div><h2 id="industries" tabindex="-1">Technology focus</h2><p>Our learning resources cover cloud computing, security and testing, data and AI, and project management. The industry guides explore these topics through practice scenarios.</p>${link('/industries/', 'Explore all industry guides')}</div>
        <ul class="about-sector-list">${industries.map(industry => `<li><a id="industry-${industry.slug}" href="${industry.path}">${industry.title}</a></li>`).join('')}</ul>
      </section>
      <section class="section muted"><div class="wrap editorial" aria-labelledby="about-approach">
        <div><h2 id="about-approach">Our approach</h2><p>Start with the decision or problem, define the constraints, and agree on what a useful result looks like.</p></div>
        <ul class="about-link-list">
          <li>${link('/how-we-work/', 'Project workflow')}<p>See how requirements, review, handover and support can be discussed.</p></li>
          <li>${link('/innovation/', 'Innovation and technology ideas')}<p>Explore examples of trade-offs in AI, cloud, data and defensive security.</p></li>
        </ul>
      </div></section>
      <section class="section wrap editorial" aria-labelledby="about-company-info">
        <div><h2 id="about-company-info">Company information</h2></div>
        <dl class="company-info"><dt>Legal name</dt><dd>${company}</dd><dt>Incorporated</dt><dd><time datetime="2025-03-27">27 March 2025</time></dd><dt>Learning publisher</dt><dd>${link(udemy, 'Infibyte on Udemy', 'text-link', 'external')}</dd></dl>
      </section>
      <section class="section muted" aria-labelledby="our-logo-and-brand"><div class="wrap editorial">
        <div><h2 id="our-logo-and-brand" tabindex="-1">Our Logo &amp; Brand</h2><p>The infinity mark pairs digital modules with a continuous loop.</p>${link('/brand/', 'Explore the brand identity')}</div>
        <div class="brand-story"><img src="/logo-header.svg" width="392" height="64" alt="Infibyte Systems wordmark with its modular infinity symbol" loading="lazy"></div>
      </div></section>` + contactCta('Contact Infibyte', 'Ask about an IT project, course access, team learning or careers.'),
  },
  ...resourcePages({ intro, link, icon, picture, editorialPicture, contactCta, company }),
  ...navigationPages({ intro, link, editorialPicture, contactCta, contacts, contactCards }),
  {
    path: '/industries/', title: 'Industries',
    description: 'Explore Infibyte’s sector guides for applying IT certification practice in healthcare, finance, education, retail, manufacturing, technology and logistics.',
    body: industryBreadcrumb() +
      intro('', 'Industries', 'See how the skills covered in Infibyte’s IT certification practice resources apply across sectors.') +
      `<section class="section wrap" aria-labelledby="industry-directory">
        <h2 id="industry-directory">Explore industry guides</h2>
        <div class="directory-grid industry-directory-grid">${industryDirectory.map(industryCard).join('')}</div>
      </section>`,
  },
  ...industryDirectory.map(industry => ({
    path: industry.path, title: industry.title, description: industry.introduction,
    body: industryDetails(industry),
  })),
  {
    path: '/portfolio/', title: 'Demo Projects',
    description: 'Explore Infibyte’s project concepts across web development, software, AI, data analytics and cloud automation.',
    body: intro('Projects', 'Demo Projects', 'Explore proposed solutions across web development, software, AI, analytics and cloud. These concepts illustrate what each solution could do. No client delivery or production deployment is claimed.') +
      `<section class="section wrap project-gallery" aria-labelledby="project-portfolio">
        <div class="project-gallery-heading">
          <h2 id="project-portfolio" tabindex="-1">Explore the concepts</h2>
          <div class="project-search" hidden><label for="project-search">Search projects</label><input id="project-search" type="search" placeholder="Search titles or features"></div>
        </div>
        <nav class="filters portfolio-filters" aria-label="Project categories" hidden>
          <a href="/portfolio/#project-portfolio" data-project-filter="all" aria-current="true">All Projects</a>
          ${projectCategories.map(category => `<a href="${category.path}" data-project-filter="${category.slug}">${category.title}</a>`).join('')}
        </nav>
        <p class="project-results" role="status" aria-live="polite">Showing ${projects.length} demo projects</p>
        <div class="directory-grid">${projects.map(projectDirectoryCard).join('')}</div>
        <div class="empty-state project-empty" hidden><span class="tile-icon">${icon('folder')}</span><h3>No matching projects</h3><p>Try a different search or category.</p><button type="button" class="button" data-reset-projects>Clear filters</button></div>
      </section>${filteredCatalogGuide('projects')}`,
  },
  ...projects.map(project => ({
    path: project.path, title: project.title + ' — Demo Project', description: project.description,
    body: projectDetailPage(project),
  })),
  {
    path: '/contact/', title: 'Contact Us',
    description: 'Contact Infibyte Systems about courses, learning resources or career enquiries.',
    body: intro('Contact', 'Let’s talk.', 'Ask about certification preparation, learning resources for your team or career enquiries.', '', editorialPicture('contact')) +
      `<section class="section wrap contact-grid"><div class="contact-directory"><h2>Phone and email</h2>
      ${contactCards(contacts, true)}</div>
      <form class="message-form" action="/api/contact" method="post"><h2>Send a message</h2>
        <div class="form-pair"><label>Name<input type="text" autocomplete="name" name="name" required minlength="2" maxlength="100"></label>
        <label>Email<input type="email" autocomplete="email" name="email" required maxlength="254"></label></div>
        <label>Subject<input type="text" name="subject" required minlength="3" maxlength="120"></label>
        <label>Message<textarea name="message" rows="6" required minlength="10" maxlength="3000"></textarea></label>
        <div hidden><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
        <p class="form-note">We use the details you provide to respond to your enquiry.</p>
        <button class="button" type="submit">Send message ${icon('arrow')}</button>
        <p id="form-status" class="form-status" role="status"></p>
      </form></section>
      <section class="section muted" aria-labelledby="contact-enquiry-guide"><div class="wrap">
        <h2 id="contact-enquiry-guide">Prepare your enquiry</h2>${contentCards([
          { title: 'Project requirements', description: 'Share the goal, the systems involved and any timing or integration constraints.', glyph: 'plan', path: '/services/', label: 'Explore IT services' },
          { title: 'Course and enrollment questions', description: 'Include the course title and the topic you want to practice. Current access and enrollment details are available on Udemy.', glyph: 'book', path: '/courses/', label: 'Browse courses' },
          { title: 'Career enquiries', description: 'For a general enquiry, identify the kind of work you are interested in and include a short summary of your experience.', glyph: 'consult', path: '/careers/#apply-now', label: 'Contact HR' },
        ])}</div></section>`,
  },
  ...courses.map(course => ({
    path: course.path, title: course.title, description: course.description,
    body: courseDetailPage(course),
  })),
  ...services.map(service => ({
    path: service.path, title: service.title, description: service.description,
    body: serviceDetailPage(service),
  })),
  {
    path: '/404.html', title: 'Page not found', description: 'This page could not be found.',
    body: intro('Page not found', 'This page has moved or is unavailable.', 'Choose a directory below or return to the homepage.',
      `<div class="page-actions">${link('/', 'Go to homepage', 'button')}${link('/courses/', 'Browse courses')}</div>`) +
      `<section class="section wrap" aria-labelledby="help-find-page"><h2 id="help-find-page">Find the right page</h2>${contentCards([
        { title: 'Company information', description: 'Find the legal company name, background and brand information.', path: '/about/', label: 'About Infibyte', glyph: 'brand' },
        { title: 'IT services', description: 'Find development, data, cloud, cybersecurity and consulting service pages.', path: '/services/', label: 'Explore services', glyph: 'layers' },
        { title: 'Practice courses', description: 'Browse certification practice tests by subject.', path: '/courses/', label: 'Browse courses', glyph: 'book' },
        { title: 'Demo projects', description: 'Find illustrative project concepts and use category filters to narrow the gallery.', path: '/portfolio/', label: 'Visit the portfolio', glyph: 'folder' },
        { title: 'Frequently asked questions', description: 'Find information about course access, project enquiries and what the demos represent.', path: '/faqs/', label: 'Read the FAQs', glyph: 'help' },
        { title: 'Contact Infibyte', description: 'Reach the general enquiries or HR team if you need help finding a resource.', path: '/contact/', label: 'Contact Us', glyph: 'mail' },
      ])}</section>`,
  },
]
