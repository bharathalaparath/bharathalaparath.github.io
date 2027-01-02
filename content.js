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
  updated: '2027-01',

  /* ---------- Links. Leave a link empty ('') and its button is hidden. ---------- */
  links: {
    email: 'bharath2081@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bharath-iyer-b2724b216/',
    github: 'https://github.com/bharathalaparath',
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
        'Reusable Java utilities keep individual tests short.',
        'CI/CD pipelines in GitHub Actions and Jenkins run the smoke tests and then the regression tests on every push and pull request merge to main. If a test fails, the push or merge fails too.'
      ],
      outcome: '',
      tech: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven', 'Cucumber', 'Page Object Model', 'CI/CD', 'GitHub Actions', 'Jenkins'],
      links: [
        { label: 'View on GitHub', url: 'https://github.com/bharathalaparath/selenium-ci-demo' }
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
        { label: 'View on GitHub', url: 'https://github.com/bharathalaparath/Fake-News-Detection-using-NLP' }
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
      url: 'https://www.credly.com/badges/5255fede-f001-4b1a-bf08-25312036ebc1',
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


  /* ---------- Other badges (not from Anthropic) ----------
     Shown after the Claude badges, in the same grid. Same fields as above, plus "issuer".
     "image" is a file in images/badges/. "url" is optional: if empty, the card just opens
     the details pop-up with no verify button. "skills" is optional too. */
  otherBadges: [
    {
      code: 'CTFL',
      issuer: 'ISTQB',
      title: 'Certified Tester, Foundation Level (CTFL)',
      level: 'Foundation level',
      image: 'images/badges/istqb-ctfl.png',
      url: 'https://atsqa.org/certified-testers/profile/5302fb1c83944fb4bba42659b6c2d85d',
      description: 'The international foundation-level certification in software testing, awarded through the American Software Testing Qualifications Board (ASTQB). Certified September 2026, syllabus v4.0.',
      skills: []
    }
  ],


  /* ---------- Courses and certificates ----------
     file: the certificate PDF. Clicking a card opens it in a new tab.
     date: 'YYYY-MM' or just 'YYYY' (optional). The newest items show first, and anything
           from the last 4 months gets a small "New" tag automatically.
     url:  optional public verification link. Clicking a card opens it if there is no file. */
  certs: [
    { platform: 'Anthropic', title: 'Claude Certified Developer: Foundations', date: '2026-12', file: 'images/certificates/anthropic-claude-certified-developer-foundations.pdf', url: '' },
    { platform: 'ISTQB', title: 'Certified Tester, Foundation Level (CTFL)', date: '2026-09', file: 'images/certificates/istqb-ctfl-certificate.pdf', url: '' },
    { platform: 'Anthropic', title: 'Claude Certified Architect: Professional', date: '2026', file: 'images/certificates/anthropic-claude-certified-architect-professional.pdf', url: '' },
    { platform: 'Anthropic', title: 'Claude Certified Architect: Foundations', date: '2026', file: 'images/certificates/anthropic-claude-certified-architect-foundations.pdf', url: '' },
    { platform: 'Anthropic', title: 'Claude Certified Associate: Foundations', date: '2026', file: 'images/certificates/anthropic-claude-certified-associate-foundations.pdf', url: '' },
    { platform: 'Anthropic Academy', title: 'AI Fluency: Framework and Foundations', date: '2026', file: 'images/certificates/anthropic-ai-fluency.pdf', url: '' },
    { platform: 'Anthropic Academy', title: 'Claude 101', date: '2026', file: 'images/certificates/anthropic-claude-101.pdf', url: '' },
    { platform: 'Anthropic Academy', title: 'Claude Code in Action', date: '2026', file: 'images/certificates/anthropic-claude-code-in-action.pdf', url: '' },
    { platform: 'Anthropic Academy', title: 'Introduction to Claude Cowork', date: '2026', file: 'images/certificates/anthropic-introduction-to-claude-cowork.pdf', url: '' },
    { platform: 'Udemy', title: 'ISTQB Foundation course', date: '2026', file: 'images/certificates/udemy-istqb-foundation-course.pdf', url: '' },
    { platform: 'Udemy', title: 'ChatGPT for Marketing, Content, Social Media, and PR', date: '2026', file: 'images/certificates/udemy-chatgpt-for-marketing-content-social-media-pr.pdf', url: '' },
    { platform: 'Udemy', title: 'Java Best Practices', date: '2026', file: 'images/certificates/udemy-java-best-practices.pdf', url: '' },
    { platform: 'LinkedIn Learning', title: 'Agile Foundations', date: '2025-05', file: 'images/certificates/linkedin-agile-foundations.pdf', url: '' },
    { platform: 'LinkedIn Learning', title: 'Advanced Prompt Engineering Techniques', date: '2025', file: 'images/certificates/linkedin-advanced-prompt-engineering-techniques.pdf', url: '' },
    { platform: 'LinkedIn Learning', title: 'Agentic AI: Building Data-First AI Agents', date: '2025', file: 'images/certificates/linkedin-agentic-ai-building-data-first-ai-agents.pdf', url: '' },
    { platform: 'Udemy', title: 'Generative AI for Beginners', date: '2025', file: 'images/certificates/udemy-generative-ai-for-beginners.pdf', url: '' },
    { platform: 'Udemy', title: 'Agentic AI for Beginners', date: '2025', file: 'images/certificates/udemy-agentic-ai-for-beginners.pdf', url: '' },
    { platform: 'Udemy', title: 'Retrieval-Augmented Generation (RAG)', date: '2025', file: 'images/certificates/udemy-retrieval-augmented-generation-rag.pdf', url: '' },
    { platform: 'Udemy', title: 'SAP for Beginners', date: '2024', file: 'images/certificates/udemy-sap-for-beginners.pdf', url: '' },
    { platform: 'Udemy', title: 'ITIL 4', date: '2022', file: 'images/certificates/udemy-itil-4.pdf', url: '' },
    { platform: 'Udemy', title: 'Data Analytics and Big Data', date: '2022', file: 'images/certificates/udemy-data-analytics-and-big-data-2022.pdf', url: '' },
    { platform: 'Udemy', title: 'Distributed Systems and Cloud Computing', date: '2022', file: 'images/certificates/udemy-distributed-systems-and-cloud-computing-2022.pdf', url: '' },
    { platform: 'Udemy', title: 'Distributed Systems (Java)', date: '2022', file: 'images/certificates/udemy-distributed-systems-java-2022.pdf', url: '' },
    { platform: 'Udemy', title: 'JavaScript for Beginners', date: '2022', file: 'images/certificates/udemy-javascript-for-beginners-2022.pdf', url: '' },
    { platform: 'Udemy', title: 'Website Building', date: '2022', file: 'images/certificates/udemy-website-building-2022.pdf', url: '' },
    { platform: 'Udemy', title: 'Intro to Cloud Computing', date: '2022', file: 'images/certificates/udemy-intro-to-cloud-computing.pdf', url: '' },
    { platform: 'Udemy', title: 'Java Servlets for Beginners', date: '2022', file: 'images/certificates/udemy-java-servlets-for-beginners.pdf', url: '' },
    { platform: 'Udemy', title: 'UX and Design Thinking', date: '2023', file: 'images/certificates/udemy-ux-design-thinking.pdf', url: '' }
  ],


  /* ---------- Photos from awards and community work ---------- */
  moments: [
    { title: 'Deloitte Impact Day', caption: 'Team Leader, 200+ participants', date: '2024', file: 'images/moments/deloitte-impact-day-2024.jpg' },
    { title: 'Deloitte Impact Day', caption: 'Team Coordinator, 200+ participants', date: '2025', file: '' },
    { title: 'Deloitte Awards', caption: 'Spot Award, 2025', date: '2025', file: 'images/moments/deloitte-spot-award-2025.jpg' },
    { title: 'Deloitte Awards', caption: 'Applause Award, 2023', date: '2023', file: 'images/moments/deloitte-applause-award-2023.jpg' },
    { title: 'Deloitte Induction Program', caption: 'Deloitte USI', date: '2022', file: 'images/moments/deloitte-induction-program-2022.jpg' },
    { title: 'Rotaract District 3142', caption: 'District induction', date: '2025', file: 'images/moments/rc-district-induction-2025.jpg' },
    { title: 'Rotaract District 3142', caption: 'Community service initiative', date: '2025', file: 'images/moments/rc-community-service-2025.jpg' },
    { title: 'Rotaract District 3142', caption: 'Award Ceremony 2025', date: '2025', file: 'images/moments/rc-director-nomination-2024-25.jpg' },
    { title: 'Rotaract District 3142', caption: 'Cleanup drive', date: '2022', file: 'images/moments/rc-cleanup-drive-2022.jpg' },
    { title: 'RC SIES', caption: 'Event Committee', date: '2020', file: 'images/moments/rc-sies-event-oc.jpg' },
    { title: 'RC SIES', caption: 'Event Committee', date: '2020', file: 'images/moments/rc-sies-event-oc-2.jpg' },
    { title: 'RC SIES', caption: 'Event Committee', date: '2020', file: 'images/moments/rc-sies-event-oc-3.jpg' },
    { title: 'Rotaract District 3142', caption: 'Buddy Council Member', date: '2023', file: 'images/moments/rc-smcnm-bcm.jpg' },
    { title: 'Rotaract District 3142', caption: 'District award', date: '2021', file: 'images/moments/rc-district-award-2021.jpg' },
    { title: 'Rotaract District 3142', caption: 'District induction', date: '2022', file: 'images/moments/rc-district-induction-2022.jpg' },
    { title: 'RC NRI Complex', caption: 'Club induction', date: '2022', file: 'images/moments/rc-nri-induction-2022.jpg' },
    { title: 'RC SIES', caption: 'Award', date: '2020', file: 'images/moments/rc-sies-award-2020.jpg' },
    { title: 'RC SIES', caption: 'Citation', date: '2020', file: 'images/moments/rc-sies-citation-2020.jpg' },
    { title: 'RC SIES', caption: 'Citation', date: '2020', file: 'images/moments/rc-sies-citation-2.jpeg' }
  ],

  /* ---------- Hobbies and interests ----------
     Shown in the order written, in a sideways-scrolling row under "Moments".
     To add a photo to a hobby: upload it to images/hobbies/ and set "file" and "caption".
     A hobby with an empty "file" shows as a simple text card, so the list never looks broken.
     To add a second photo for the same hobby, copy its line and change the file. */
  hobbies: [
    { title: 'Taekwondo', caption: 'Taekwondo camp, 2024', file: 'images/hobbies/taekwondo-camp-2024-1.jpg' },
    { title: 'Taekwondo', caption: 'Taekwondo camp, 2024', file: 'images/hobbies/taekwondo-camp-2024-2.jpg' },
    { title: 'Taekwondo', caption: 'Taekwondo seminar, 2020', file: 'images/hobbies/taekwondo-seminar-2020.jpg' },
    { title: 'Travel', caption: 'Cubbon Park, Bangalore', file: 'images/hobbies/hobbies-travel-cubbon-park-banglore.jpg' },
    { title: 'Travel', caption: 'Jodhpur', file: 'images/hobbies/hobbies-travel-jodhpur-01.jpg' },
    { title: 'Trekking', caption: 'Irshalgad, 2020', file: 'images/hobbies/hobbies-trek-irshalgad-2020.jpg' },
    { title: 'Reading', caption: '', file: 'images/hobbies/hobbies-reading.jpg' },
    { title: 'Photography', caption: 'Cat', file: 'images/hobbies/hobbies-photography-cat-01.jpg' },
    { title: 'Photography', caption: 'Cat', file: 'images/hobbies/hobbies-photography-cat-02.jpg' },
    { title: 'Music', caption: '', file: '' },
    { title: 'Food', caption: '', file: '' },
    { title: 'Sports', caption: '', file: '' },
    { title: 'Graphic design', caption: '', file: '' },
    { title: 'Video editing', caption: '', file: '' }
  ],



  /* ---------- Awards (newest first) ---------- */
  awards: [
    { text: 'Deloitte USI Spot Award, for QA and automation delivery', when: '2025' },
    { text: 'Deloitte USI Applause Award, for QA and automation delivery', when: '2023' },
    { text: 'Rotaract District 3142: Best District Council Team', when: '2025 to 2026' },
    { text: 'Rotaract District 3142: Daptar Ambassador Citation', when: '2024 to 2025' },
    { text: 'Rotaract District 3142: Best Editorial Director Nomination', when: '2024 to 2025' },
    { text: 'Rotaract District 3142: Best Social Media Director Nomination', when: '2024 to 2025' },
    { text: 'Rotaract District 3142: Best Digital Communications Director, Outstanding Ambassadorial Award', when: '2020 to 2021' }
  ]
};
