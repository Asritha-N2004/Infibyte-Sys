const steps = [
  ['Understand the requirements', 'Clarify who needs the solution, which problem it should solve and what a useful outcome would look like.'],
  ['Plan the scope', 'Agree on priorities, dependencies, milestones and how the finished work will be reviewed.'],
  ['Develop in stages', 'Build the agreed pieces in a sequence that allows early review and feedback.'],
  ['Test against the requirements', 'Check key workflows, document issues and resolve the problems that affect acceptance.'],
  ['Deliver and hand over', 'Review the deliverables together and share the documentation needed to use and maintain them.'],
  ['Agree on support', 'Confirm who owns follow-up, how issues should be reported and what any ongoing support would cover.'],
]

const innovationAreas = [
  ['AI and automation', 'Start with a defined task, establish how outputs will be evaluated and decide where human review is needed.', '/services/ai-machine-learning-solutions/', 'AI &amp; Machine Learning Solutions'],
  ['Data and business intelligence', 'Define what a metric means before building a dashboard, then verify the data supports the decisions people need to make.', '/services/data-analytics-business-intelligence/', 'Data Analytics &amp; Business Intelligence'],
  ['Cloud and release workflows', 'Identify where repeatable deployment checks, monitoring and recovery plans can make releases easier to operate.', '/services/cloud-computing-devops/', 'Cloud Computing &amp; DevOps'],
  ['Defensive security', 'Make access, risk ownership and remediation priorities part of the technology discussion from the beginning.', '/services/cybersecurity-solutions/', 'Cybersecurity Solutions'],
]

const faqGroups = [
  ['IT services and project enquiries', [
    ['What IT services can I enquire about?', 'The service directory covers web and mobile development, software, AI, analytics, cloud, defensive security and consulting.', '/services/', 'Browse IT services'],
    ['What should I include in a project enquiry?', 'Tell us about the problem, who is affected, the systems involved and any deadline or constraints. This helps us discuss a realistic scope.', '/contact/', 'Contact Infibyte'],
    ['How are delivery and support discussed?', 'Requirements, review milestones, handover and ongoing support can be agreed as part of the project scope.', '/how-we-work/', 'See the workflow'],
  ]],
  ['Courses and practice resources', [
    ['Which subjects do the courses cover?', 'The catalog includes cloud, security and software quality, data and AI, and project management.', '/courses/', 'Browse the course catalog'],
    ['How do I access a course?', 'Open a course detail page and select “View on Udemy” for current access and enrollment information.', '/courses/', 'Find a course'],
    ['Do practice tests award an official certification?', 'The catalog contains independent practice resources. Check the relevant certification provider for its exam and credential requirements.', '/courses/', 'Explore practice resources'],
  ]],
  ['Portfolio and industry guides', [
    ['Are the demo projects client case studies?', 'Every entry currently shown as a Demo Project is a proposed concept. The descriptions explain how it could work.', '/portfolio/', 'Explore the demo projects'],
    ['What do the industry guides show?', 'The guides use hypothetical scenarios to illustrate how the practice topics can apply in different sectors.', '/industries/', 'Read the industry guides'],
  ]],
]

export function resourcePages({ intro, link, icon, picture, editorialPicture, contactCta, company }) {
  const innovationArt = picture({
    name: 'innovation', small: 540, large: 1080, height: 608,
    alt: 'A slate-blue track leads from modular blocks through glass to an open platform',
    className: 'resource-art',
  })

  return [
    {
      path: '/how-we-work/', title: 'How We Work',
      description: 'A proposed Infibyte project workflow from understanding requirements through delivery and support.',
      body: intro('', 'How We Work', 'A six-step workflow for discussing requirements, reviewing progress and planning handover and support.', '', editorialPicture('workflow')) +
        `<section class="section wrap" aria-labelledby="work-steps"><h2 id="work-steps">From requirements to support</h2>
          <ol class="resource-timeline">${steps.map(([title, description], index) => `<li data-reveal>
            <span aria-hidden="true" class="timeline-step">${index + 1}</span>
            <div><h3>${title}</h3><p>${description}</p></div></li>`).join('')}</ol>
        </section>` + contactCta('Where should we start?', 'Tell us what you need, what is already in place and what you would like to improve.'),
    },
    {
      path: '/innovation/', title: 'Innovation',
      description: 'Explore Infibyte’s practical technology ideas across AI, data, cloud and defensive security.',
      body: intro('', 'Innovation', 'Good technology decisions start with a specific problem, practical constraints and a way to evaluate the result.', '', innovationArt) +
        `<section class="section wrap innovation-areas" aria-labelledby="innovation-areas"><h2 id="innovation-areas">Technology areas</h2>
          <div class="resource-topics">${innovationAreas.map(([title, description, path, label]) => `<article data-reveal>
            <h3>${title}</h3><p>${description}</p>${link(path, label)}</article>`).join('')}</div>
        </section>
        <section class="section muted"><div class="wrap editorial"><div><h2>Example: document search</h2><p>The AI-Powered Document Assistant is a demo concept. It explores how search results and source passages could help readers validate answers from their documents.</p></div>
          <div><h3>What to evaluate</h3><p>Try a set of representative questions. Check whether the relevant passage is returned, whether the answer follows it and whether uncertainty is clear when the source gives no answer.</p>
            ${link('/portfolio/ai-powered-document-assistant/', 'View the demo concept')}</div></div></section>` +
        contactCta('Have a technology idea?', 'Share the problem, the information available and how you would decide whether a solution is useful.'),
    },
    {
      path: '/faqs/', title: 'Frequently Asked Questions',
      description: 'Answers to common questions about Infibyte’s IT services, courses, demo projects and industry guides.',
      body: intro('', 'Frequently Asked Questions', 'Find answers by topic, from what to include in a project enquiry to where to access a course.', '', editorialPicture('faqs')) +
        `<div class="section wrap faq-directory">${faqGroups.map(([title, questions], index) => `
          <section class="faq-group" aria-labelledby="faq-group-${index}"><h2 id="faq-group-${index}">${title}</h2>
            <div class="faq-list">${questions.map(([question, answer, path, label]) => `
              <details name="faqs-${index}"><summary>${question}<span class="faq-toggle">${icon('down')}</span></summary>
                <p>${answer} ${link(path, label)}</p></details>`).join('')}</div>
          </section>`).join('')}</div>` +
        contactCta('Still have a question?', 'Send a note about the service, course or project you want to discuss.'),
    },
    {
      path: '/brand/', title: 'Our Logo & Brand',
      description: 'Learn about Infibyte’s infinity mark, wordmarks, Slate Blue and White palette and typography.',
      body: intro('', 'Our Logo &amp; Brand', 'The Infibyte identity combines a woven infinity mark with an uppercase wordmark.') +
        `<section class="section wrap editorial"><div><h2>The logo concept</h2><p>The modular loop represents digital building blocks. The continuous loop represents growth, and the crossing brings the two together to express collaboration.</p></div>
          <div class="brand-illustrations">
            <div class="brand-story"><img src="/mark.svg" width="68" height="56" alt="Infibyte infinity symbol with digital modules at one end"></div>
            <figure class="visual-frame"><img src="/hero-small.webp" srcset="/hero-small.webp 600w, /hero.webp 1024w" sizes="(max-width: 700px) 92vw, 460px" width="1024" height="1024" alt="Interlocking layers of brushed slate metal and white glass" loading="lazy" decoding="async"></figure>
          </div></section>
        <section class="section muted"><div class="wrap"><h2>Logo versions</h2><div class="brand-variants">
          <figure><div class="brand-story"><img src="/logo-header.svg" width="392" height="64" alt="Infibyte Systems horizontal header wordmark"></div><figcaption>Horizontal wordmark for light backgrounds</figcaption></figure>
          <figure><div class="brand-story brand-dark"><img src="/logo-white.svg" width="231" height="64" alt="White Infibyte Systems Private Limited wordmark"></div><figcaption>White legal lockup for dark backgrounds</figcaption></figure>
        </div></div></section>
        <section class="section wrap editorial"><div><h2>Color palette</h2><p>Deep Navy sets the primary contrast. Slate Blue supports accents and White gives the mark room to read clearly.</p></div>
          <ul class="brand-swatches"><li><span class="swatch swatch-navy"></span><strong>Deep Navy</strong><code>#23364A</code></li>
            <li><span class="swatch swatch-slate"></span><strong>Slate Blue</strong><code>#52677F</code></li>
            <li><span class="swatch swatch-white"></span><strong>White</strong><code>#FFFFFF</code></li></ul></section>
        <section class="section muted"><div class="wrap editorial"><div><h2>Typography</h2><p>The header uses an outlined uppercase wordmark with both words on one line. The legal lockup pairs the larger Infibyte lettering with the smaller company designation.</p></div>
          <div class="brand-story"><img src="/logo.svg" width="231" height="64" alt="Infibyte Systems Private Limited legal wordmark on a light background"></div></div></section>
        <section class="section wrap editorial"><div><h2>Using the mark</h2><p>Use the horizontal wordmark where space allows and the standalone symbol for compact placements. Keep the original proportions and choose the version with clear contrast against the background.</p></div>
          <div><h3>Company name</h3><p>Infibyte Systems is the site header name. ${company} is the legal company name used in company information.</p></div></section>` +
        contactCta('Questions about the brand?', 'Tell us where you plan to use the logo or what company information you need.'),
    },
  ]
}
