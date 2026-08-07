const PORTFOLIO_DATA = {
  name: "VAIBHAV S",
  version: "VERSION_2024.0",
  status: "SYSTEM_READY // INTERN_AVAILABLE",
  tagline: "ARCHITECTING FUTURE SYSTEMS THROUGH INTELLIGENCE.",
  bio: "B.E. CSE (AI & ML) @ St. Joseph's / B.S. Data Science @ IIT Madras. Specialized in high-performance computational logic and automated accessibility architectures.",
  location: "CHENNAI, INDIA",
  email: "25am1333@stjosephstechnology.ac.in",
  socials: {
    github: "https://github.com/vaibhav-bin/",
    linkedin: "https://www.linkedin.com/in/vaibhavsriram/",
    leetcode: "https://leetcode.com/u/sriramvaibhav/",
    codeforces: "https://codeforces.com/profile/vaibhavsriram",
    atcoder: "https://atcoder.jp/users/vaibhavsriram",
  },
  education: [
    {
      degreePath: "DEGREE_PATH: 01",
      institution: "St. Joseph's Institute of Technology, Chennai",
      degree: "B.E. Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
      timeline: "2025 — 2029",
      score: "9.71 CGPA",
      hasRedDot: true,
    },
    {
      degreePath: "DEGREE_PATH: 02",
      institution: "Indian Institute of Technology Madras",
      degree: "B.S. Degree in Data Science and Applications",
      timeline: "2025 — 2029",
      score: "8.90 CGPA",
      hasRedDot: false,
    },
    {
      degreePath: "HSC",
      institution: "JUSCO School South Park, Jamshedpur",
      degree: "CBSE Class XII (PCM + Computer Science)",
      timeline: "2025",
      score: "94%",
      hasRedDot: false,
    },
    {
      degreePath: "SSLC",
      institution: "Ramakrishna Mission English School, Jamshedpur",
      degree: "ICSE Class X",
      timeline: "2023",
      score: "97.8%",
      hasRedDot: false,
    }
  ],
  capabilities: {
    languages: [
      { name: "C++ / JAVA / C", hasRedDot: true },
      { name: "PYTHON / JAVASCRIPT", hasRedDot: false },
      { name: "SQL / TYPESCRIPT", hasRedDot: false },
    ],
    frameworks: [
      { name: "REACT / VITE / FLASK", hasRedDot: false },
      { name: "GIT / GITHUB / DOCKER", hasRedDot: true },
      { name: "NODE.JS / EXPRESS", hasRedDot: false },
    ],
    coursework: [
      { id: "01", title: "DATA STRUCTURES & ALGORITHMS" },
      { id: "02", title: "DATABASE MANAGEMENT SYSTEMS" },
      { id: "03", title: "OBJECT-ORIENTED PROGRAMMING (JAVA)" },
      { id: "04", title: "COMPUTER NETWORKS" }
    ],
  },
  projects: [
    {
      id: "accessibility-auditor",
      title: "Automated Accessibility Auditor",
      summary: "High-precision auditing system utilizing LLM analysis and Express backends to detect semantic WCAG compliance failures in real-time.",
      imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLsyuMMblWD9Utlxp85zFidaCE1TCImLVzUfWPtPBfGTVbH6NiRambhxEA4QaqpnnyxanXWnd1cutDsoshXJL7K79X1RdX8HKOcI7urN9TnvUHRVhOiUObVpISwoa6LPiS_KkN1AkAetg-cHiSN0ogkgL4HtjEqpOvkT-CXahw59u8I9jBHobl_TbaHvuwXNgSZo7Xcb5DpLPoJS3Q2cUNBotQpPNq6k-ZJuaxXlKCUlhYQtYm17BONkFws",
      tags: ["REACT", "GEMINI_API", "EXPRESS"],
      githubUrl: "https://github.com/vaibhav-bin/Automated-Accesibility-Auditor",
      liveUrl: "https://automated-accesibility-auditor.vercel.app/",
      hasRedDot: true,
      specDetails: {
        overview: "Automated Accessibility Auditor analyzes document object models and raw HTML snippets for WCAG 2.1 AA/AAA accessibility non-compliance. Leveraging Gemini LLM structured outputs and Express microservices, it generates immediate remediation advice and exact code patches.",
        architecture: [
          "React + Vite frontend stream parser for real-time DOM telemetry",
          "Express API microservice handling LLM prompting and schema validation",
          "Gemini API structured JSON output for WCAG violation scoring",
          "AST transformer for inline HTML contrast & ARIA attribute fixes"
        ],
        keyFeatures: [
          "Built using React, Vite, Express.js and the Gemini API",
          "Crawls websites to detect WCAG 2.1 accessibility violations",
          "Generates AI-powered fixes, exports PDF/CSV reports, estimates fix time, groups similar issues, and supports one-click report sharing"
        ],
        codeSnippet: `// Accessibility Audit Parser Engine
async function analyzeWCAG(htmlChunk: string) {
  const response = await fetch('/api/audit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ snippet: htmlChunk, standard: 'WCAG_2.1_AA' })
  });
  const auditResult = await response.json();
  return auditResult.issues; // returns structured WCAG violations
}`
      }
    },
    {
      id: "cp-tracker",
      title: "Competitive Programming Submission Tracker",
      summary: "Unified performance dashboard leveraging Google Appscript, GraphQL and Kenkoo API to aggregate submission metrics.",
      imageUrl: "https://lh3.googleusercontent.com/aida/AP1WRLvoqUq03B6ybmNrxCF9Ys21HUEyydjzn6r4kydrhDBFN-OVCiTL0158bcqamEgfA7gCqa6NE5KEW4uzFbqS2KsB2_F_jlSeB0Ak4Oo3Ia702as6QRMmiTlh_rrhyFwBtI1-i73T-jPPDdtcy3A7E3W27tK3jUO4qKMKz-dujZoG-6LrmK7Mqd95Su5TMtKDHNz74C1cVTwe-QUezAhWYrUOvQUS13_FI8IBWa2XBcSQLWIJNyqHkwk9SJo",
      tags: ["APPSCRIPT", "GRAPHQL", "KENKOO_API"],
      githubUrl: "https://github.com/vaibhav-bin/CP-Submissions-Tracker",
      hasRedDot: false,
      specDetails: {
        overview: "Built using Google Appscript, GraphQL and Kenkoo API. Collaborated with a team to build an automated submission tracker for LeetCode, Codeforces, and AtCoder. Automatically fills in the submissions till date into Google Sheets.",
        architecture: [
          "GraphQL gateway aggregating multi-platform competitive programming APIs",
          "Google Apps Script automation triggers for automated data persistence",
          "Cached query engine for sub-50ms dashboard metric updates",
          "Automated Google Sheet logger for Platform, Problem Name/ID, Difficulty & Tags"
        ],
        keyFeatures: [
          "Built using Google Appscript, GraphQL and Kenkoo API",
          "Collaborated with a team to build an automated submission tracker for LeetCode, Codeforces, and AtCoder",
          "Automatically fills in submissions till date into Google Sheet including Platform, Problem Name/ID, Difficulty level and Problem tags"
        ],
        codeSnippet: `// GraphQL Query for Competitive Metrics
const GET_USER_METRICS = \`
  query GetCPProfile($handle: String!) {
    codeforcesUser(handle: $handle) {
      rating
      maxRating
      solvedCount
      tagDistribution { tag count }
    }
  }
\`;`
      }
    }
  ],
  milestones: [
    {
      id: "m1",
      number: "01",
      title: "Winner — Blaze-a-Trail 3.0 Hackathon (2026)",
      description: "SIH Internal Selection top honors at St. Joseph's Institute of Technology."
    },
    {
      id: "m2",
      number: "02",
      title: "Winner — Blaze-a-Trail 2.0 Hackathon (2025)",
      description: "SIH Internal Selection winner for engineering innovation."
    },
    {
      id: "m3",
      number: "03",
      title: "Runner-up — Neurathon Hackathon",
      description: "New Prince Shri Bhavani College of Engineering & Technology."
    },
    {
      id: "m4",
      number: "04",
      title: "Secured 94 Percentile — JEE Main 2025",
      description: "National level engineering entry performance."
    }
  ],
  leadership: "Member, House of Programming Expertise & Advisory Bureau of Higher Studies @ St. Joseph's Institute of Technology. Represented East Singhbhum (Jamshedpur) District in CISCE Zonals Chess Tournament (2022).",
  openSource: "Maintaining community-driven logic across GitHub repositories. Focused on accessibility, automated submission engines, and utility primitives."
};
