export const company = 'Infibyte Systems Private Limited'
export const email = 'manjunath@infibyte.com'
export const hr = 'hr@infibyte.com'

export const contacts = [
  { name: 'HR Department', mobile: '7338333493', telephone: '+917338333493', email: hr },
  { name: 'Manjunath', mobile: '7338333298', telephone: '+917338333298', email },
]
export const udemy = 'https://www.udemy.com/user/bharath-k-335/'

export const categories = [
  { name: 'Cloud', slug: 'cloud', icon: 'cloud', summary: 'Cloud architecture and application development' },
  { name: 'Security & Quality', slug: 'security-quality', icon: 'shield', summary: 'Information security and software testing' },
  { name: 'Data & AI', slug: 'data-ai', icon: 'layers', summary: 'Data engineering and machine learning' },
  { name: 'Project Management', slug: 'project-management', icon: 'target', summary: 'Stakeholder, delivery and risk decisions' },
]

const entries = [
  ['cloud', 'Google Cloud Architect Practice Tests', 'google-cloud-architect-practice-tests', 'Review architecture decisions across compute, networking, access and resilience.', ['Work through requirements and architecture constraints.', 'Evaluate identity boundaries, recovery options and cost trade-offs.'], 'Three server towers joined by glass bridges illustrate a distributed cloud architecture.'],
  ['cloud', 'AWS Developer Associate Practice Tests', 'aws-developer-associate-practice-tests-d', 'Practice application development scenarios for AWS.', ['Reason through service permissions, client calls and retries.', 'Compare data access, asynchronous work and deployment checks.'], 'A branching conveyor routes individual event messages to three application components.'],
  ['security-quality', 'ISO 27001 ISMS Practice Tests: Risk and Management Basics', 'iso-27001-isms-practice-tests-risk-and-management-basics', 'Practice reasoning through information security management scenarios.', ['Review ISMS scope and assess security risks.', 'Compare treatment options, controls and evidence.'], 'A balance scale weighs a risk symbol against a protected information ledger.'],
  ['security-quality', 'ISTQB Foundation Level Practice Tests', 'istqb-foundation-level-practice-tests-b', 'Review foundational testing decisions, test design and defect reporting.', ['Apply boundary and equivalence concepts.', 'Practice reporting defects with reproducible evidence.'], 'A magnifying lens inspects one different block in a software testing fixture.'],
  ['data-ai', 'Google Cloud Data Engineer Practice Tests', 'google-cloud-data-engineer-practice-tests', 'Review how to design, operate and govern data pipelines on Google Cloud.', ['Compare batch and streaming approaches.', 'Reason through data quality, access and operational reliability.'], 'Parallel streams carry glowing data cubes into a single storage cylinder.'],
  ['data-ai', 'Google Cloud Machine Learning Engineer Practice Tests', 'google-cloud-machine-learning-engineer-practice-tests', 'Review machine learning workflows, from evaluation to deployment and monitoring.', ['Identify potential leakage and choose evaluation methods.', 'Reason through deployment, monitoring and model lifecycle decisions.'], 'A curved decision boundary separates white and navy data points on a model surface.'],
  ['project-management', 'Project Management Certification Practice Tests', 'project-management-certification-practice-tests', 'Revisit project management decisions through scenario-based questions.', ['Define acceptance and consider stakeholder needs.', 'Reason through risks, change and delivery dependencies.'], 'Staggered schedule bars show project milestones connected by a dependency arrow.'],
]

export const courses = entries.map(([category, title, slug, description, outcomes, imageAlt]) => ({
  category: categories.find(item => item.slug === category),
  title, slug, description, outcomes, imageAlt,
  url: 'https://www.udemy.com/course/' + slug + '/',
  path: '/courses/' + slug + '/',
}))

export const services = [
  {
    slug: 'web-development', icon: 'web', title: 'Web Development',
    description: 'Modern, responsive website development with clear navigation and user-friendly interfaces.',
    scope: 'What the website needs to do',
    details: 'Start with the audience, key pages and actions visitors need to complete. Use those requirements to define layouts, content ownership and integrations.',
    points: ['Responsive layouts and navigation across screen sizes.', 'Accessible interfaces and clear user journeys.', 'Content publishing, form and integration requirements.'],
  },
  {
    slug: 'software-development', icon: 'layers', title: 'Software Development',
    description: 'Custom software solutions designed around business requirements and everyday workflows.',
    scope: 'How the software fits the workflow',
    details: 'Map the roles, handoffs and decisions in the current process. Identify which tasks the software should handle and how it needs to work with existing systems.',
    points: ['Process and user-role mapping.', 'Application requirements and integration planning.', 'Acceptance criteria for the key workflows.'],
  },
  {
    slug: 'ai-machine-learning-solutions', icon: 'model', title: 'AI & Machine Learning Solutions',
    description: 'Intelligent applications, machine learning models and AI-powered automation for defined use cases.',
    scope: 'Where AI can help',
    details: 'Define the task, available data and what a useful output looks like. Agree how to evaluate the output and where people should review uncertain or consequential results.',
    points: ['Use-case selection and data readiness.', 'Model evaluation against agreed examples.', 'Human review and monitoring requirements.'],
  },
  {
    slug: 'data-analytics-business-intelligence', icon: 'chart', title: 'Data Analytics & Business Intelligence',
    description: 'Data analysis, visualization and reporting to help teams make sense of business performance.',
    scope: 'Which decisions the data should support',
    details: 'Agree what each metric means and where its data comes from before designing dashboards. Specify the comparisons, filters and reporting cadence people will use.',
    points: ['Metric definitions and source reconciliation.', 'Dashboard layout and interactive reporting needs.', 'Data freshness and reporting ownership.'],
  },
  {
    slug: 'cloud-computing-devops', icon: 'cloud', title: 'Cloud Computing & DevOps',
    description: 'Cloud solutions, deployment automation and CI/CD workflows.',
    scope: 'How changes reach production',
    details: 'Review environments, dependencies and release steps to identify where automation will help. Include rollback, observability and operational ownership in the deployment plan.',
    points: ['Cloud environment and deployment requirements.', 'CI/CD stages, release checks and rollback planning.', 'Monitoring and operational handover.'],
  },
  {
    slug: 'cybersecurity-solutions', icon: 'shield', title: 'Cybersecurity Solutions',
    description: 'Defensive security assessment, vulnerability management and security-focused solutions.',
    scope: 'Which risks to prioritize',
    details: 'Start with the systems in scope and the information they handle. Define the assessment boundaries and how findings will be prioritized, assigned and tracked through remediation.',
    points: ['Asset, access and control reviews.', 'Risk-based prioritization of findings.', 'Remediation tracking and follow-up verification.'],
  },
  {
    slug: 'it-consulting-support', icon: 'consult', title: 'IT Consulting & Support',
    description: 'Technology guidance, technical consulting and IT support for business systems.',
    scope: 'What needs a decision or ongoing support',
    details: 'Review current systems and constraints before comparing options. Agree which issues need immediate attention, who owns future changes and how support requests should be handled.',
    points: ['Technology selection and trade-off review.', 'Prioritization of technical issues and next steps.', 'Support scope, ownership and escalation needs.'],
  },
  {
    slug: 'mobile-app-development', icon: 'mobile', title: 'Mobile App Development',
    description: 'Modern Android and iOS application development for mobile-first workflows.',
    scope: 'How people will use the app on the move',
    details: 'Identify the tasks that need a mobile experience and the devices they run on. Consider platform-specific requirements, permissions and connectivity early in the design.',
    points: ['Android and iOS experience requirements.', 'Device capabilities, accessibility and connectivity needs.', 'App testing, release and update planning.'],
  },
].map(service => ({ ...service, path: '/services/' + service.slug + '/' }))
