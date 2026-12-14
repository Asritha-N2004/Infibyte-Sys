export const serviceDetails = {
  'web-development': [
    ['Page structure', 'List the pages visitors need and identify the route from each landing page to its main action.'],
    ['Responsive and accessible use', 'Review touch targets, keyboard navigation and readable layouts at different viewport sizes.'],
    ['Content and integrations', 'Decide which content staff will maintain and what should happen when a visitor submits a form.'],
    ['What to bring', 'Share your current site, priority pages and examples that show the kind of experience you want.'],
  ],
  'software-development': [
    ['Roles and workflows', 'Map the people who initiate, review and complete a task, including exceptions that bypass the typical flow.'],
    ['Interfaces and data', 'Identify which systems supply data, how records are matched and who owns corrections.'],
    ['Acceptance criteria', 'Agree on observable outcomes for a normal request and a failed or incomplete request.'],
    ['What to bring', 'Provide one workflow example, its inputs and outputs, and the most common reason it gets delayed.'],
  ],
  'ai-machine-learning-solutions': [
    ['Use-case fit', 'Define the decision or task and estimate what a human reviewer would need to validate the output.'],
    ['Evaluation examples', 'Collect ordinary, ambiguous and unsupported cases so evaluation covers more than predictable inputs.'],
    ['Human review', 'Define how uncertain outputs are flagged and who can decide whether to accept or override them.'],
    ['What to bring', 'Describe the target task and use anonymized examples when discussing the data or expected outputs.'],
  ],
  'data-analytics-business-intelligence': [
    ['Metric definitions', 'Write down what each metric includes, how dates are assigned and how exceptions are handled.'],
    ['Reporting views', 'Decide which comparisons and filters each audience needs before selecting charts or dashboard layouts.'],
    ['Reliability of reporting', 'Decide how to surface stale or incomplete data and who should respond when source values disagree.'],
    ['What to bring', 'Share an example report, a description of its sources and one business decision the report should support.'],
  ],
  'cloud-computing-devops': [
    ['Environment requirements', 'Identify where workloads run, what they depend on and which failures would affect users.'],
    ['Release and rollback', 'Agree on which checks block a deployment and what conditions should trigger a rollback.'],
    ['Operational visibility', 'Decide which metrics, logs and ownership details people need when a release causes issues.'],
    ['What to bring', 'Provide a high-level environment diagram or release checklist and describe the most disruptive manual step.'],
  ],
  'cybersecurity-solutions': [
    ['Assessment scope', 'Identify in-scope assets, responsible owners and the controls or procedures that need a defensive review.'],
    ['Prioritization', 'Judge findings against business impact, exposure and existing safeguards before assigning remediation.'],
    ['Follow-up checks', 'Agree what evidence will confirm that a fix addressed the risk and record who owns ongoing review.'],
    ['What to bring', 'Share a high-level inventory and your priority concerns. Leave credentials and sensitive records out of the initial enquiry.'],
  ],
  'it-consulting-support': [
    ['Decision context', 'Describe the current constraint, who is affected and what would improve if it were resolved.'],
    ['Options and trade-offs', 'Compare the cost of changing a system with the effort and risk of keeping the current approach.'],
    ['Support responsibilities', 'Establish which issues need support, who can make changes and where urgent issues should be raised.'],
    ['What to bring', 'List the systems involved, recent issues and the decisions your team needs help making.'],
  ],
  'mobile-app-development': [
    ['Core mobile journeys', 'Identify the tasks that should be quick on a phone and what information each journey needs.'],
    ['Platform and device constraints', 'Agree which devices, platform versions, permissions and connectivity conditions need to be covered.'],
    ['Testing and release', 'Plan checks for interruptions, accessibility, device variation and app release or update requirements.'],
    ['What to bring', 'Share the essential user flows and any Android or iOS requirements, including expected offline behaviour.'],
  ],
}

export const courseDetails = {
  'google-cloud-architect-practice-tests': {
    audience: 'Learners reviewing cloud architecture decisions involving compute, networking, identity and availability.',
    outcomes: ['Requirements and constraints', 'Recovery and access trade-offs'],
    exercise: 'Sketch a service with a recovery requirement, then compare two designs and explain which constraints eliminate the weaker option.',
  },
  'aws-developer-associate-practice-tests-d': {
    audience: 'Learners reviewing AWS application development topics such as service integration, events and application permissions.',
    outcomes: ['Permissions, retries and clients', 'Events and deployment checks'],
    exercise: 'Take an event-driven example and identify which operations can be retried, which could run twice and how you would verify the outcome.',
  },
  'iso-27001-isms-practice-tests-risk-and-management-basics': {
    audience: 'Learners reviewing information security management, risk and control decisions.',
    outcomes: ['ISMS scope and risk', 'Treatment options and evidence'],
    exercise: 'Use a hypothetical information asset to describe a risk, compare two treatment options and identify review evidence for the preferred option.',
  },
  'istqb-foundation-level-practice-tests-b': {
    audience: 'Learners reviewing foundation-level software testing, test design and defect reporting.',
    outcomes: ['Boundaries and equivalence', 'Reproducible defect reports'],
    exercise: 'Choose a simple input range, write valid and invalid boundary examples, then describe how you would report one unexpected result.',
  },
  'google-cloud-data-engineer-practice-tests': {
    audience: 'Learners preparing for Google Cloud data engineering topics involving batch and streaming pipelines.',
    outcomes: ['Batch and streaming choices', 'Quality and reliability checks'],
    exercise: 'Compare a nightly reporting flow and a near-real-time flow. Identify how each should handle missing, duplicated or late records.',
  },
  'google-cloud-machine-learning-engineer-practice-tests': {
    audience: 'Learners reviewing machine learning workflows, model evaluation, deployment and monitoring.',
    outcomes: ['Leakage and evaluation', 'Deployment and monitoring'],
    exercise: 'Sketch a training and evaluation split for time-ordered data, then choose a monitoring signal you would review after a model update.',
  },
  'project-management-certification-practice-tests': {
    audience: 'Learners who want scenario-based practice for stakeholder, change and delivery decisions.',
    outcomes: ['Acceptance and stakeholders', 'Risk and dependencies'],
    exercise: 'Take a proposed scope change, list who needs to review it and explain how it could affect acceptance criteria and downstream work.',
  },
}

export const projectValidation = {
  'business-management-dashboard': 'Use a sample operational report to check whether a manager can trace a high-level metric to its source and whether the correct roles can access that report.',
  'e-commerce-platform': 'Walk through adding an item, changing quantity and reviewing order status. Include an out-of-stock item to check how the proposed flow handles an exception.',
  'intelligent-customer-segmentation': 'Inspect simulated customer groups for patterns that remain useful across different periods. Review whether a change in spending or frequency makes a group unstable.',
  'ai-powered-document-assistant': 'Use representative questions, including one the documents cannot answer. Check whether the proposed response points to the relevant passage and makes uncertainty clear.',
  'sales-analytics-dashboard': 'Compare a dashboard total with a reference sales report. Change the date filter and trace a shift in revenue to the underlying period or category.',
  'cloud-resource-monitoring': 'Use a simulated resource spike and a gradual usage increase. Check whether the proposed alert clearly identifies the affected resource and time window.',
  'inventory-reconciliation-workspace': 'Compare two simulated inventories that include duplicates and unmatched items. Check whether each discrepancy can be assigned, resolved and explained in the review history.',
}

export const industryExercises = {
  healthcare: [
    ['Minimum access', 'List fields required by each reporting role and identify records that can be excluded or aggregated.'],
    ['Safeguard comparison', 'Compare role-based access and a reduced reporting dataset against the same stated risk.'],
    ['Evidence review', 'Decide which access logs or review records would show that the intended safeguards were followed.'],
  ],
  'banking-finance': [
    ['Access change', 'Trace how a reassigned responsibility affects permissions in a hypothetical reporting application.'],
    ['Control choices', 'Compare preventing a risky access change with detecting it soon after it happens.'],
    ['Review evidence', 'Identify what approval records and access changes would support the reviewer’s conclusion.'],
  ],
  education: [
    ['Practice selection', 'Pick a scenario that tests one shared objective while leaving room for learners to explain their reasoning.'],
    ['Pacing', 'Try a short timed practice set and note where extra reading or repeated checking takes time.'],
    ['Group review', 'Compare explanations for missed answers and agree which topic should be revisited before the next session.'],
  ],
  'retail-ecommerce': [
    ['Demand changes', 'Identify the user actions an online store should prioritize when traffic rises quickly.'],
    ['Dependencies', 'Trace how a slow inventory or checkout service could affect the rest of the purchase journey.'],
    ['Recovery signals', 'Choose monitoring signals that would show whether the shopping journey has recovered.'],
  ],
  manufacturing: [
    ['Processing choices', 'Compare reporting needs that can wait for a batch with those that benefit from streaming updates.'],
    ['Data quality', 'Decide how to flag records that arrive late or have missing identifiers before publishing a report.'],
    ['Pipeline reliability', 'Define what to monitor when records from one hypothetical production system stop arriving.'],
  ],
  'it-technology': [
    ['Risk-based testing', 'Choose test cases for changed behaviour and for an unchanged area that depends on it.'],
    ['Defect evidence', 'Write a reproduction sequence that includes the environment, actual result and expected result.'],
    ['Readiness review', 'Decide which findings should block a hypothetical release and which need review after delivery.'],
  ],
  'logistics-supply-chain': [
    ['Comparable counts', 'Check that inventory updates use the same item identifiers, locations and reporting windows.'],
    ['Late or missing updates', 'Flag an older count separately so it is not treated as a current total.'],
    ['Reporting uncertainty', 'Explain why two counts differ and note who needs to investigate before any adjustment is made.'],
  ],
}

export const catalogGuides = {
  courses: [
    ['Compare course topics', 'Use the category filters to compare practice tests around the subject you want to review.', '/courses/'],
    ['Check the learning outcomes', 'Course detail pages explain the topics covered so you can choose practice that matches your goals.', '/courses/'],
    ['Review a practice attempt', 'Use the study guide to turn uncertain answers into a list of topics to revisit.', '/resources/#tutorials'],
    ['Check access and enrollment', 'Find the provider link on the course detail page and use the provider for current access information.', '/faqs/'],
    ['Apply the topics to a scenario', 'Industry guides show how the concepts can apply to hypothetical decisions in different sectors.', '/industries/'],
    ['Ask about learning resources', 'Contact Infibyte if you need help narrowing down options for individual or team practice.', '/contact/'],
  ],
  projects: [
    ['Read a demo as a proposal', 'The demo detail pages explain the problem, proposed solution and features so you can judge how the concept fits a need.', '/portfolio/'],
    ['Turn an idea into a brief', 'Gather current workflows, constraints and acceptance criteria before deciding what to build.', '/resources/#documentation'],
    ['Compare possible approaches', 'Explore the technology trade-offs involved in data reporting, automation and release workflows.', '/innovation/'],
    ['Consider the sector', 'Use the industry guides to think through how the problem might differ across settings.', '/industries/'],
    ['Plan review and handover', 'Review the suggested project workflow before choosing milestones, review points and support needs.', '/how-we-work/'],
    ['Discuss your requirements', 'Share what you want to achieve and which workflows or systems the work would affect.', '/contact/'],
  ],
}
