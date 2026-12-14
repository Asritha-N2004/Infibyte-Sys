function sectionLinks(base, entries) {
  return entries.map(entry => ({ ...entry, path: base + '#' + entry.id }))
}

export const solutionLinks = sectionLinks('/solutions/', [
  {
    id: 'business-automation', title: 'Business Automation', icon: 'layers',
    description: 'Identify repetitive work and review points.',
    detail: 'Map recurring tasks, approvals and exceptions. Decide which steps can be automated and where staff should review unusual or consequential cases.',
    related: ['/services/software-development/', 'Discuss software development'],
  },
  {
    id: 'enterprise-solutions', title: 'Enterprise Solutions', icon: 'industry',
    description: 'Plan shared workflows across teams and systems.',
    detail: 'Start with the systems teams already use. Document shared records, permissions, handoffs and integration requirements before choosing how to connect them.',
    related: ['/services/it-consulting-support/', 'Discuss IT consulting'],
  },
  {
    id: 'digital-transformation', title: 'Digital Transformation', icon: 'plan',
    description: 'Define priorities for modernizing a workflow.',
    detail: 'Identify the operational problem and agree on the outcome first. Prioritize changes by their impact, dependencies and how easily teams can adopt them.',
    related: ['/how-we-work/', 'See the project workflow'],
  },
  {
    id: 'ai-powered-solutions', title: 'AI-Powered Solutions', icon: 'model',
    description: 'Scope an AI use case and its evaluation.',
    detail: 'Define the task, examples and quality criteria. Plan how people will review uncertain outputs and decide what evidence would justify continuing.',
    related: ['/services/ai-machine-learning-solutions/', 'Explore AI services'],
  },
  {
    id: 'custom-software-solutions', title: 'Custom Software Solutions', icon: 'code',
    description: 'Translate a specific requirement into software scope.',
    detail: 'Describe the user roles, key actions and systems involved. Use a small set of concrete scenarios to define what the application should do and how to review it.',
    related: ['/services/software-development/', 'Explore custom software development'],
  },
])

export const technologyLinks = sectionLinks('/technologies/', [
  {
    id: 'programming-languages', title: 'Programming Languages', icon: 'code',
    description: 'Compare languages against project requirements.',
    detail: 'Evaluate options against the application requirements, team familiarity, available libraries and long-term maintenance needs.',
    related: ['/services/software-development/', 'Explore software development'],
  },
  {
    id: 'frontend', title: 'Frontend Technologies', icon: 'web',
    description: 'Plan accessible, responsive interfaces.',
    detail: 'Start with user journeys, accessibility and browser or device requirements. Evaluate frontend choices against interaction complexity and publishing needs.',
    related: ['/services/web-development/', 'Explore web development'],
  },
  {
    id: 'backend', title: 'Backend Technologies', icon: 'layers',
    description: 'Scope application logic, APIs and integrations.',
    detail: 'Document business rules, authentication needs, upstream systems and how a failed operation should be handled before choosing a backend approach.',
    related: ['/services/software-development/', 'Explore application development'],
  },
  {
    id: 'databases', title: 'Databases', icon: 'chart',
    description: 'Consider data models, access and reporting needs.',
    detail: 'Compare storage options using the relationships between records, the queries teams need, and expectations for backups, retention and reporting.',
    related: ['/services/data-analytics-business-intelligence/', 'Explore data and reporting services'],
  },
  {
    id: 'cloud-platforms', title: 'Cloud Platforms', icon: 'cloud',
    description: 'Explore cloud architecture and development topics.',
    detail: 'Compare compute, identity, deployment and recovery requirements. Infibyte’s practice catalog includes Google Cloud architecture and AWS developer topics.',
    related: ['/courses/?category=cloud', 'Browse cloud practice courses'],
  },
  {
    id: 'ai-machine-learning-tools', title: 'AI &amp; Machine Learning Tools', icon: 'model',
    description: 'Consider data readiness and model evaluation.',
    detail: 'Choose tools based on the task, available data, evaluation method and review needs. The learning catalog includes data engineering and machine learning practice tests.',
    related: ['/courses/?category=data-ai', 'Browse Data &amp; AI courses'],
  },
  {
    id: 'devops-tools', title: 'DevOps Tools', icon: 'target',
    description: 'Plan release checks, automation and recovery.',
    detail: 'Compare options for building, testing, deploying and monitoring software. Define rollback and ownership requirements before selecting tooling.',
    related: ['/services/cloud-computing-devops/', 'Explore Cloud &amp; DevOps'],
  },
])

export const resourceLinks = [
  { title: 'Blog &amp; Articles', icon: 'book', description: 'Read practical guides and technology ideas.', path: '/resources/#articles' },
  { title: 'Case Studies', icon: 'folder', description: 'Check what is published and browse demo concepts.', path: '/resources/#case-studies' },
  { title: 'FAQs', icon: 'help', description: 'Find answers about projects, courses and enquiries.', path: '/faqs/' },
  { title: 'Tutorials', icon: 'target', description: 'Follow examples for using the practice resources.', path: '/resources/#tutorials' },
  { title: 'Documentation', icon: 'plan', description: 'Find project enquiry and handover guidance.', path: '/resources/#documentation' },
]

export const careersLinks = sectionLinks('/careers/', [
  { id: 'current-openings', title: 'Current Openings', icon: 'folder', description: 'Check the status of published vacancies.' },
  { id: 'internship-opportunities', title: 'Internship Opportunities', icon: 'book', description: 'Find out how to make an internship enquiry.' },
  { id: 'freshers', title: 'Freshers', icon: 'target', description: 'Prepare an enquiry for an early-career role.' },
  { id: 'experienced-professionals', title: 'Experienced Professionals', icon: 'consult', description: 'Share your experience and the work that interests you.' },
  { id: 'career-development', title: 'Career Development', icon: 'chart', description: 'Explore independent IT practice resources.' },
  { id: 'apply-now', title: 'Apply Now', icon: 'mail', description: 'Contact the HR team about career opportunities.' },
])

function careersSections({ link, hr, contactCards }) {
  const sectionCopy = [
    '<h3>No Current Openings</h3><p>Infibyte Systems has no vacancies published on this website.</p>',
    '<p>There are no internship listings currently published. If you’re enquiring about future opportunities, share your area of study, interests and availability.</p>',
    '<p>If you’re just starting your career, tell HR about the role you’re interested in and include relevant coursework, personal projects or practical skills.</p>',
    '<p>For a general enquiry, share your area of expertise, a short summary of relevant work and the type of role you’re looking for.</p>',
    `<p>Explore independent IT certification practice in cloud, security, software testing, data and project management.</p>${link('/courses/', 'Browse the course catalog')}`,
    `<p id="careers-enquiries">For future opportunities, email HR with the area of work you’re interested in and a brief summary of your experience. When a vacancy is published, follow the application instructions in the listing.</p>${contactCards([hr])}`,
  ]
  return `<div class="section wrap navigation-topics careers-topics">${careersLinks.map((item, index) => `
    <section class="navigation-topic" aria-labelledby="${item.id}">
      <h2 id="${item.id}" tabindex="-1">${item.title}</h2>
      <div>${sectionCopy[index]}</div>
    </section>`).join('')}</div>`
}

function topicDirectory(items, link, editorialPicture) {
  return `<div class="section wrap navigation-topics illustrated-topics">${items.map(item => `
    <section class="navigation-topic" aria-labelledby="${item.id}">
      ${editorialPicture(item.id, true)}
      <div class="topic-copy"><h2 id="${item.id}" tabindex="-1">${item.title}</h2>
        <p>${item.detail}</p>${link(...item.related)}</div>
    </section>`).join('')}</div>`
}

export function navigationPages({ intro, link, editorialPicture, contactCta, contacts, contactCards }) {
  const hr = contacts.find(contact => contact.name === 'HR Department')

  return [
    {
      path: '/solutions/', title: 'Solutions',
      description: 'Explore ways to scope automation, enterprise workflows, digital transformation, AI and custom software projects.',
      body: intro('', 'Solutions', 'Start with the problem, who it affects and what a useful outcome would look like. These guides outline what to discuss for each type of project.') +
        topicDirectory(solutionLinks, link, editorialPicture) +
        contactCta('Discuss a solution', 'Share the workflow, systems and constraints you need us to consider.'),
    },
    {
      path: '/technologies/', title: 'Technologies',
      description: 'Explore technology selection topics for applications, data, cloud, AI and DevOps.',
      body: intro('', 'Technologies', 'Explore the criteria that help teams choose technologies for a project, with links to related service areas and available practice courses.') +
        topicDirectory(technologyLinks, link, editorialPicture),
    },
    {
      path: '/resources/', title: 'Resources',
      description: 'Find Infibyte’s technology articles, practice guides, demo project context, FAQs and project documentation guidance.',
      body: intro('', 'Resources', 'Find guidance for evaluating a technology idea, using the course catalog or preparing a project enquiry.', '', editorialPicture('resources')) +
        `<div class="section wrap navigation-topics">
          <section class="navigation-topic" aria-labelledby="articles">
            <h2 id="articles" tabindex="-1">Blog &amp; Articles</h2>
            <div><h3>Start with the decision</h3><p>Before choosing a tool, write down the decision it needs to support, who will make that decision and what information they need. Testing one representative scenario can expose gaps early.</p>
              ${link('/innovation/', 'Read more technology ideas')}${link('/industries/', 'Browse industry practice guides')}</div>
          </section>
          <section class="navigation-topic" aria-labelledby="case-studies">
            <h2 id="case-studies" tabindex="-1">Case Studies</h2>
            <div><p>There are no published client case studies on this site. The portfolio contains clearly labeled demo projects with problem statements, proposed solutions and features.</p>
              ${link('/portfolio/', 'Browse demo projects')}</div>
          </section>
          <section class="navigation-topic" aria-labelledby="tutorials">
            <h2 id="tutorials" tabindex="-1">Tutorials</h2>
            <div><h3>Use a practice test to plan your revision</h3><p>Turn one practice attempt into a shortlist of topics to review.</p><ol><li>Pick a course that matches the topics you want to review.</li><li>Complete a practice set and mark the answers you were unsure about.</li><li>Read the explanations, group mistakes by topic and choose what to practice next.</li></ol>
              ${link('/courses/', 'Browse available practice courses')}</div>
          </section>
          <section class="navigation-topic" aria-labelledby="documentation">
            <h2 id="documentation" tabindex="-1">Documentation</h2>
            <div><h3>Prepare a project brief</h3><p>Include the current workflow, the outcome you want, the systems involved, scope constraints and how you would judge success. Before handover, agree on what documentation and support are needed.</p>
              ${link('/how-we-work/', 'See the project workflow')}${link('/brand/', 'About the Infibyte logo and brand')}</div>
          </section>
          <section class="navigation-topic" aria-labelledby="resource-catalog">
            <h2 id="resource-catalog">Course catalog</h2>
            <div><p>Browse independent practice tests in cloud, security and software quality, data and AI, and project management. Each listing shows its learning outcomes and links to its provider page.</p>${link('/courses/', 'View the course catalog')}</div>
          </section>
          <section class="navigation-topic" aria-labelledby="resource-faqs">
            <h2 id="resource-faqs">FAQs</h2>
            <div><p>Find answers about IT services, courses, demo projects and industry guides.</p>${link('/faqs/', 'Read the FAQs')}</div>
          </section>
        </div>`,
    },
    {
      path: '/careers/', title: 'Careers',
      description: 'Check published openings and contact the Infibyte Systems HR Department about career opportunities.',
      body: intro('', 'Careers', 'Check the latest vacancy status, explore guidance for career enquiries and contact the Infibyte Systems HR Department.',
        `<div class="page-actions">${link('/careers/#current-openings', 'Check openings', 'button')}${link('/careers/#apply-now', 'Contact HR')}</div>`, editorialPicture('careers')) +
        careersSections({ link, hr, contactCards }),
    },
  ]
}
