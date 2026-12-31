/* ==========================================================================
   CONTENT FILE: the only file you need to edit to keep your site up to date.

   HOW TO UPDATE (no software needed)
   1. On github.com, open your repository and click this file (content.js).
   2. Click the pencil icon (Edit), make your change, then click "Commit changes".
   3. Wait about a minute and refresh your site.

   HOW TO ADD A NEW ITEM
   Copy any existing line or block in a list, paste it just below, and change the
   text. Keep the commas between items and keep the quotes around text.

   IMAGES
   Upload image files to your repository (Add file > Upload files), inside the
   "images" folder, then type the file path here. If an image file is missing,
   the card shows its text instead, so nothing looks broken.
   ========================================================================== */

var SITE = {

  /* ---------- Month you last updated the site (shown in the footer) ---------- */
  updated: '2026-12',

  /* ---------- Links. Leave a link empty ('') and its button is hidden. ---------- */
  links: {
    email: 'bharath2081@gmail.com',
    linkedin: '',   // e.g. 'https://www.linkedin.com/in/your-profile'
    github: '',     // e.g. 'https://github.com/your-username'
    resume: 'resume/Bharath_Iyer_Resume.pdf',
    credly: 'https://www.credly.com/users/bharath-iyer.71b7f6d3/badges/credly'
  },

  /* ---------- Hero ---------- */
  photo: 'images/profile.jpg',                 // square-ish or 4:5, under 300 KB
  status: 'Open to senior roles',              // the green chip on your photo
  now: 'Leading the use of Claude-based tooling in my team to read defect patterns and cut repetitive work.',  // "Right now" card


  /* ---------- Projects ----------
     type: 'Demo project' or 'Freelance project' (this creates the filter buttons)
     image: optional screenshot, e.g. 'images/projects/selenium-framework.png'
     links: optional. Buttons with an empty url are hidden.
     DRAFT NOTE: the descriptions below are drafts written from the project titles.
     Please correct anything that does not match what you actually built. */
  projects: [
    {
      type: 'Demo project',
      title: 'Selenium and Java test automation framework',
      face: 'Selenium + Java',
      summary: 'A web UI automation framework built with Selenium WebDriver and Java, structured with the Page Object Model and BDD so tests stay readable and easy to maintain.',
      period: '',
      image: '',
      highlights: [
        'Page Object Model keeps the locators and actions for each screen in one place.',
        'Cucumber feature files describe each test in plain language.',
        'TestNG runs and groups the tests, and Maven manages builds and dependencies.',
        'Reusable Java utilities keep individual tests short.'
      ],
      outcome: '',
      tech: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven', 'Cucumber', 'Page Object Model'],
      links: [
        { label: 'View on GitHub', url: '' }
      ]
    },
    {
      type: 'Demo project',
      title: 'Fake news detection with NLP',
      face: 'Python + NLP',
      summary: 'A Python project that uses natural language processing and machine learning to classify news articles as real or fake.',
      period: '',
      image: '',
      highlights: [
        'Turns raw article text into features a model can learn from.',
        'Trains a classifier and tests it on articles it has not seen.',
        'Measures how well the model separates real news from fake news.'
      ],
      outcome: '',
      tech: ['Python', 'NLP', 'scikit-learn', 'pandas', 'numpy'],
      links: [
        { label: 'View on GitHub', url: '' }
      ]
    },
    {
      type: 'Freelance project',
      title: 'Mobile app to POS: end-to-end, API, and backend testing',
      face: 'Mobile to POS',
      summary: 'Quality assurance for a mobile app connected to a point-of-sale (POS) system, covering the app itself, the APIs between the systems, and the backend data.',
      period: '',
      image: '',
      highlights: [
        'Tested the full journey from the mobile app through to the POS application.',
        'Tested the APIs that connect the app, the POS, and the backend.',
        'Checked that data stayed consistent across the app, the APIs, and the backend.',
        'Designed test cases and reported defects clearly to the client.'
      ],
      outcome: '',
      tech: ['Mobile app testing', 'POS testing', 'API testing', 'Backend testing'],
      note: 'Client name withheld for confidentiality.',
      links: []
    }
  ],


  /* ---------- Skills (the buttons above them are created from "label") ---------- */
  skills: [
    { id: 'lead', label: 'Leadership', title: 'Leadership and delivery', items: [
      'Cross-team coordination', 'Issue resolution and escalation', 'Stakeholder communication',
      'Mentoring and coaching', 'Release demos', 'Release sign-off', 'Agile and Scrum'
    ]},
    { id: 'test', label: 'Testing', title: 'Testing and automation', items: [
      'Test planning and design', 'Functional', 'Regression', 'Integration', 'System', 'Exploratory',
      'Defect management', 'Selenium (Java, Python)', 'TestNG', 'JUnit', 'BDD and Cucumber', 'Page Object Model'
    ]},
    { id: 'integ', label: 'Integration', title: 'Integration and APIs', items: [
      'SAP and ERP integration', 'End-to-end integration testing', 'Postman', 'REST-Assured', 'SQL (MySQL, SQL Server)'
    ]},
    { id: 'ai', label: 'AI and data', title: 'AI and data', items: [
      'AI workflow design', 'Claude and Claude Code', 'Machine learning', 'scikit-learn', 'pandas', 'numpy', 'Business intelligence'
    ]},
    { id: 'tools', label: 'Tools', title: 'Tools', items: [
      'Azure DevOps', 'JIRA', 'Git', 'Jenkins', 'Maven', 'Java', 'Python', 'SQL', 'R', 'C++'
    ]}
  ],


  /* ---------- Claude badges (from Credly) ----------
     To add a badge: copy one block, then change the text. "image" is the badge picture
     address from Credly (right-click the badge image > Copy image address).
     "url" is optional: paste the badge's own Credly link (Share > Link).
     If "url" is empty, the badge links to your Credly profile above. */
  claudeBadges: [
    {
      code: 'CCAR-P',
      title: 'Claude Certified Architect: Professional',
      level: 'Professional level',
      image: 'https://images.credly.com/images/7583afbc-4aab-4c7d-8af4-d9af72786ab3/blob',
      url: '',
      description: 'For experienced solution architects: designing and leading enterprise-scale Claude deployments, with integration architecture, governance, and responsible deployment.',
      skills: ['AI Governance', 'Context engineering', 'Enterprise Architecture', 'Evaluation and optimization', 'Integration Architecture', 'Risk Management', 'Solution Design', 'Stakeholder Management']
    },
    {
      code: 'CCAR-F',
      title: 'Claude Certified Architect: Foundations',
      level: 'Foundations level',
      image: 'https://images.credly.com/images/f2040db3-3904-4240-8966-e87b1510bea0/blob',
      url: '',
      description: 'For solution architects: designing and building production-grade applications with Claude Code, the Claude Agent SDK, the Claude API, and MCP.',
      skills: ['AI System Design', 'Claude Agent SDK', 'Claude Code configuration', 'Context Management', 'Generative AI Architecture', 'Large Language Models', 'Multi-Agent Orchestration', 'Production reliability', 'Prompt Engineering', 'Structured output', 'Tool and MCP design']
    },
    {
      code: 'CCDV-F',
      title: 'Claude Certified Developer: Foundations',
      level: 'Foundations level',
      image: 'https://images.credly.com/images/f101c6ac-8a2d-4220-b381-70e3e6c364e3/blob',
      url: '',
      description: 'For developers: building, integrating, and shipping production applications and agents with the Claude API, Claude Code, custom tools, and MCP servers.',
      skills: ['Agent development', 'Application Security', 'Claude API integration', 'Context engineering', 'Eval and debugging', 'MCP Server Development', 'Model Optimization', 'Prompt Engineering']
    },
    {
      code: 'CCAO-F',
      title: 'Claude Certified Associate: Foundations',
      level: 'Foundations level',
      image: 'https://images.credly.com/images/a6387cbd-5ac1-4894-833a-da2cbc28587e/blob',
      url: '',
      description: 'For client-facing and delivery practitioners: applying Claude to everyday business tasks, evaluating and refining its output, choosing the right models, and using Claude responsibly.',
      skills: ['Claude Projects', 'Knowledge Management', 'Model Selection', 'Output evaluation', 'Prompt Engineering', 'Responsible AI', 'Troubleshooting', 'Workflow Integration']
    }
  ],


  /* ---------- Courses and certificates ----------
     date: 'YYYY-MM' (optional). The newest items show first, and anything from the
           last 3 months gets a small "New" tag automatically.
     url:  optional public verification link. It adds a "Verify" button. */
  certs: [
    { platform: 'Udemy', title: 'AI for Beginners', date: '', file: 'images/certificates/udemy-ai-for-beginners.jpg', url: '' },
    { platform: 'Udemy', title: 'SAP for Beginners', date: '', file: 'images/certificates/udemy-sap-for-beginners.jpg', url: '' },
    { platform: 'Udemy', title: 'UX and Design Thinking', date: '', file: 'images/certificates/udemy-ux-design-thinking.jpg', url: '' },
    { platform: 'Udemy', title: 'Java Best Practices', date: '', file: 'images/certificates/udemy-java-best-practices.jpg', url: '' },
    { platform: 'LinkedIn Learning', title: 'Agile Foundations', date: '', file: 'images/certificates/linkedin-agile-foundations.jpg', url: '' },
    // Add a new course by copying a line above and pasting it here:
    { platform: 'Anthropic Academy', title: 'AI Fluency: Framework and Foundations', date: '', file: 'images/certificates/anthropic-ai-fluency.jpg', url: '' },
    { platform: 'Anthropic Academy', title: 'Claude Code', date: '', file: 'images/certificates/anthropic-claude-code.jpg', url: '' },
    { platform: 'ISTQB', title: 'Certified Tester, Foundation Level', date: '', file: 'images/certificates/istqb-foundation.jpg', url: '' }
  ],


  /* ---------- Photos from awards and community work ---------- */
  moments: [
    { title: 'Deloitte Impact Day', caption: 'Team Leader, 200+ participants', date: '', file: 'images/moments/deloitte-impact-day.jpg' },
    { title: 'Spot Award, 2025', caption: 'Deloitte USI', date: '', file: 'images/moments/deloitte-spot-award-2025.jpg' },
    { title: 'Applause Award, 2023', caption: 'Deloitte USI', date: '', file: 'images/moments/deloitte-applause-award-2023.jpg' },
    { title: 'Best District Council Team', caption: 'Rotaract District 3142, 2025 to 2026', date: '', file: 'images/moments/rotaract-best-district-council.jpg' }
  ],


  /* ---------- Awards (newest first) ---------- */
  awards: [
    { text: 'Deloitte USI Spot Award, for QA and automation delivery', when: '2025' },
    { text: 'Deloitte USI Applause Award, for QA and automation delivery', when: '2023' },
    { text: 'Rotaract District 3142: Best District Council Team', when: '2025 to 2026' },
    { text: 'Rotaract District 3142: Best Digital Communications Director, Outstanding Ambassadorial Award', when: '2020 to 2021' }
  ]
};
