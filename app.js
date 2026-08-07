document.addEventListener('DOMContentLoaded', () => {
  // Check if PORTFOLIO_DATA is available
  if (typeof PORTFOLIO_DATA === 'undefined') {
    console.error('PORTFOLIO_DATA not found. Please make sure data.js is loaded.');
    return;
  }

  // ================= State Variables ================= */
  let activeProject = null;
  let activeTerminalLogs = [
    {
      cmd: 'init',
      output: `<div class="terminal-output-text-bold">VAIBHAV_OS v2024.0 [SYSTEM_READY]</div>
               <div>Type <span class="terminal-output-success font-bold">'help'</span> for available system commands.</div>`
    }
  ];

  // ================= DOM Elements Cache ================= */
  const body = document.body;

  // Modals
  const terminalModal = document.getElementById('terminal-modal');
  const contactModal = document.getElementById('contact-modal');
  const allModals = [terminalModal, contactModal];

  // Mobile Menu elements
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  // Terminal elements
  const terminalLogsContainer = document.getElementById('terminal-logs');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');

  // Contact modal elements
  const contactSystemTime = document.getElementById('contact-system-time');

  // ================= Initialize Website Data ================= */
  function initializeData() {
    // 1. Hero Section Setup
    document.getElementById('hero-status').innerText = PORTFOLIO_DATA.status;
    document.getElementById('hero-bio').innerText = PORTFOLIO_DATA.bio;
    document.getElementById('hero-location').innerText = PORTFOLIO_DATA.location;
    
    const heroEmailLink = document.getElementById('hero-email-link');
    heroEmailLink.innerText = PORTFOLIO_DATA.email;
    heroEmailLink.href = `mailto:${PORTFOLIO_DATA.email}`;

    // Hero Socials
    const heroSocialsContainer = document.getElementById('hero-socials-container');
    heroSocialsContainer.innerHTML = '';
    Object.keys(PORTFOLIO_DATA.socials).forEach(key => {
      const socialUrl = PORTFOLIO_DATA.socials[key];
      const link = document.createElement('a');
      link.href = socialUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'social-link';
      link.innerHTML = `
        <span>${key.toUpperCase()}</span>
        <i data-lucide="arrow-up-right"></i>
      `;
      heroSocialsContainer.appendChild(link);
    });

    // 2. Education Grid
    const educationGrid = document.getElementById('education-grid');
    educationGrid.innerHTML = '';
    PORTFOLIO_DATA.education.forEach((edu, idx) => {
      const card = document.createElement('div');
      card.className = 'education-card';
      card.innerHTML = `
        <div>
          <div class="education-card-header">
            <span class="meta-label">${edu.degreePath || `DEGREE_PATH: 0${idx + 1}`}</span>
            ${edu.hasRedDot ? '<span class="red-dot"></span>' : ''}
          </div>
          <div class="degree-stat font-syne">${edu.score}</div>
          <div>
            <p class="institution-title">${edu.institution}</p>
            <p class="degree-title font-sans">${edu.degree}</p>
          </div>
        </div>
        <div class="education-card-footer">
          <span>TIMELINE:</span>
          <span>${edu.timeline}</span>
        </div>
      `;
      educationGrid.appendChild(card);
    });

    // 3. Capabilities / Skills
    // Languages
    const languagesList = document.getElementById('languages-list');
    languagesList.innerHTML = '';
    PORTFOLIO_DATA.capabilities.languages.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name}</span>
        ${item.hasRedDot ? '<span class="red-dot"></span>' : ''}
      `;
      li.addEventListener('click', () => toggleSkillHighlight(li));
      languagesList.appendChild(li);
    });

    // Frameworks
    const frameworksList = document.getElementById('frameworks-list');
    frameworksList.innerHTML = '';
    PORTFOLIO_DATA.capabilities.frameworks.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name}</span>
        ${item.hasRedDot ? '<span class="red-dot"></span>' : ''}
      `;
      li.addEventListener('click', () => toggleSkillHighlight(li));
      frameworksList.appendChild(li);
    });

    // Coursework
    const courseworkList = document.getElementById('coursework-list');
    courseworkList.innerHTML = '';
    PORTFOLIO_DATA.capabilities.coursework.forEach(course => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>// ${course.id}</span>
        <span>${course.title}</span>
      `;
      courseworkList.appendChild(li);
    });

    // 4. Projects Grid
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    PORTFOLIO_DATA.projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      
      let gitBtnHtml = '';
      if (project.githubUrl) {
        gitBtnHtml = `
          <a href="${project.githubUrl}" target="_blank" class="btn" title="Open GitHub Repository">
            <i data-lucide="github" class="accent-icon"></i>
            <span>GITHUB</span>
          </a>
        `;
      }
      
      let liveBtnHtml = '';
      if (project.liveUrl) {
        liveBtnHtml = `
          <a href="${project.liveUrl}" target="_blank" class="btn" title="Open Live Site">
            <i data-lucide="globe" class="accent-icon"></i>
            <span>LIVE</span>
          </a>
        `;
      }

      card.innerHTML = `
        <div class="project-card-top">
          <div class="project-card-header">
            <span class="meta-label">Source: GitHub</span>
            ${project.hasRedDot ? '<span class="red-dot"></span>' : ''}
          </div>
          <h3 class="project-title font-syne">${project.title}</h3>
          <p class="project-summary font-sans">${project.summary}</p>
        </div>
        <div class="project-card-bottom">
          <div class="project-tags">${project.tags.join(' / ')}</div>
          <div class="project-actions" style="justify-content: flex-end;">
            <div class="project-links-group">
              ${gitBtnHtml}
              ${liveBtnHtml}
            </div>
          </div>
        </div>
      `;

      projectsGrid.appendChild(card);
    });

    // 5. Milestones & Leadership
    const milestonesList = document.getElementById('milestones-list');
    milestonesList.innerHTML = '';
    PORTFOLIO_DATA.milestones.forEach(m => {
      const item = document.createElement('div');
      item.className = 'milestone-item';
      item.innerHTML = `
        <span class="milestone-num">${m.number || 'MILESTONE'}</span>
        <div class="milestone-content">
          <h3 class="milestone-title font-syne">${m.title}</h3>
          <p class="milestone-desc font-sans">${m.description}</p>
        </div>
      `;
      milestonesList.appendChild(item);
    });

    document.getElementById('opensource-text').innerText = PORTFOLIO_DATA.openSource;

    // 6. Footer setup
    const footerEmailLink = document.getElementById('footer-email-link');
    footerEmailLink.innerText = 'Email Protocol';
    footerEmailLink.href = `mailto:${PORTFOLIO_DATA.email}`;

    // Footer Socials
    const footerSocialsContainer = document.getElementById('footer-socials-container');
    footerSocialsContainer.innerHTML = '';
    Object.keys(PORTFOLIO_DATA.socials).forEach(key => {
      const socialUrl = PORTFOLIO_DATA.socials[key];
      const link = document.createElement('a');
      link.href = socialUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.innerText = `[${key.toUpperCase()}]`;
      footerSocialsContainer.appendChild(link);
    });

    // 7. Contact Modal Details
    const contactEmailLink = document.getElementById('contact-email-link');
    contactEmailLink.innerText = PORTFOLIO_DATA.email;
    contactEmailLink.href = `mailto:${PORTFOLIO_DATA.email}`;

    document.getElementById('contact-footer-location').innerText = `LOCATION: ${PORTFOLIO_DATA.location}`;

    const contactSocialGrid = document.getElementById('contact-socials-grid');
    contactSocialGrid.innerHTML = '';
    Object.keys(PORTFOLIO_DATA.socials).forEach(key => {
      const socialUrl = PORTFOLIO_DATA.socials[key];
      const card = document.createElement('a');
      card.href = socialUrl;
      card.target = '_blank';
      card.className = 'social-card-item';
      card.innerHTML = `
        <span class="social-card-platform">${key.toUpperCase()}</span>
        <span class="social-card-link-text">GO TO CHANNEL</span>
      `;
      contactSocialGrid.appendChild(card);
    });

    // 8. Resume link is directly configured in HTML anchors

    // Re-initialize Lucide Icons after layout population
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  function toggleSkillHighlight(element) {
    element.classList.toggle('selected-tech');
  }

  // ================= Modal Management ================= */
  function openModal(modal) {
    modal.classList.remove('hidden');
    body.style.overflow = 'hidden'; // Lock background scroll
    
    // Focus terminal input if opening terminal
    if (modal.id === 'terminal-modal') {
      setTimeout(() => {
        terminalInput.focus();
        scrollToBottomOfTerminal();
      }, 50);
    }
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    // Check if any other modal is open before unlocking background
    const openModals = allModals.filter(m => !m.classList.contains('hidden'));
    if (openModals.length === 0) {
      body.style.overflow = '';
    }
  }

  function closeAllModals() {
    allModals.forEach(modal => modal.classList.add('hidden'));
    body.style.overflow = '';
  }

  // Setup click listeners for close triggers
  document.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-close');
      const targetModal = document.getElementById(targetId);
      if (targetModal) closeModal(targetModal);
    });
  });

  // Modal Backdrop Click handling
  allModals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Attach triggers for all modals
  // Mobile menu drawer links close drawer
  document.getElementById('mobile-resume-btn').addEventListener('click', () => {
    closeMobileMenu();
  });

  // Terminal Modal
  document.getElementById('open-terminal-btn').addEventListener('click', () => openModal(terminalModal));
  document.getElementById('mobile-terminal-btn').addEventListener('click', () => openModal(terminalModal));
  document.getElementById('hero-terminal-btn').addEventListener('click', () => openModal(terminalModal));
  document.getElementById('footer-terminal-btn').addEventListener('click', () => openModal(terminalModal));

  // Contact Modal
  document.getElementById('open-contact-btn').addEventListener('click', () => openModal(contactModal));
  document.getElementById('mobile-contact-btn').addEventListener('click', () => {
    closeMobileMenu();
    openModal(contactModal);
  });
  document.getElementById('hero-contact-btn').addEventListener('click', () => openModal(contactModal));
  document.getElementById('footer-contact-btn').addEventListener('click', () => openModal(contactModal));





  // ================= Copy Email Clipboard (Hero & Contact) ================= */
  function setupEmailCopy(btnId, iconId, textId) {
    const copyBtn = document.getElementById(btnId);
    if (!copyBtn) return;
    
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(PORTFOLIO_DATA.email).then(() => {
        const icon = document.getElementById(iconId);
        const textSpan = textId ? document.getElementById(textId) : null;
        
        icon.setAttribute('data-lucide', 'check');
        icon.classList.add('terminal-output-success');
        if (textSpan) textSpan.innerText = 'COPIED';
        if (typeof lucide !== 'undefined') lucide.createIcons();

        setTimeout(() => {
          icon.setAttribute('data-lucide', 'copy');
          icon.classList.remove('terminal-output-success');
          if (textSpan) textSpan.innerText = 'COPY';
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 2000);
      });
    });
  }

  setupEmailCopy('copy-email-btn', 'copy-email-icon', null);
  setupEmailCopy('contact-copy-email-btn', 'contact-copy-icon', 'contact-copy-text');

  // ================= Terminal Emulator ================= */
  function renderTerminalLogs() {
    terminalLogsContainer.innerHTML = '';
    activeTerminalLogs.forEach(log => {
      const item = document.createElement('div');
      item.className = 'terminal-log-item';
      
      let cmdPromptHtml = '';
      if (log.cmd !== 'init') {
        cmdPromptHtml = `
          <div class="terminal-prompt-line">
            <span class="terminal-prompt-user">guest@vaibhav-monolith:~$</span>
            <span class="terminal-prompt-cmd">${log.cmd}</span>
          </div>
        `;
      }

      item.innerHTML = `
        ${cmdPromptHtml}
        <div class="terminal-output-line">
          ${log.output}
        </div>
      `;
      terminalLogsContainer.appendChild(item);
    });
    scrollToBottomOfTerminal();
  }

  function scrollToBottomOfTerminal() {
    terminalLogsContainer.scrollTop = terminalLogsContainer.scrollHeight;
  }

  terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const command = terminalInput.value.trim().toLowerCase();
    if (!command) return;

    executeTerminalCommand(command);
    terminalInput.value = '';
  });

  function executeTerminalCommand(command) {
    let outputHTML = '';

    switch (command) {
      case 'help':
        outputHTML = `
          <div class="terminal-output-text-bold">AVAILABLE COMMANDS:</div>
          <div class="space-y-1">
            <div><span class="terminal-prompt-user font-mono">whoami</span> - Display profile & background summary</div>
            <div><span class="terminal-prompt-user font-mono">education</span> - List academic degrees & institutions</div>
            <div><span class="terminal-prompt-user font-mono">skills</span> - Display technical stack & frameworks</div>
            <div><span class="terminal-prompt-user font-mono">projects</span> - View project summaries</div>
            <div><span class="terminal-prompt-user font-mono">contact</span> - Show email, location & socials</div>
            <div><span class="terminal-prompt-user font-mono">resume</span> - Open direct RESUME.PDF in a new tab</div>
            <div><span class="terminal-prompt-user font-mono">clear</span> - Clear output logs</div>
          </div>
        `;
        break;

      case 'whoami':
        outputHTML = `
          <div class="terminal-output-text-bold">${PORTFOLIO_DATA.name}</div>
          <div>${PORTFOLIO_DATA.bio}</div>
          <div class="mt-1">Status: <span class="terminal-output-success font-bold">${PORTFOLIO_DATA.status}</span></div>
        `;
        break;

      case 'education':
        let eduLines = PORTFOLIO_DATA.education.map(edu => `
          <div class="mb-3 border-l-2 border-white/20 pl-2">
            <div class="terminal-output-text-bold text-white">${edu.institution}</div>
            <div class="text-[#a3a3a3]">${edu.degree}</div>
            <div class="text-[10px] text-[#737373] font-mono">SCORE: ${edu.score} | TIMELINE: ${edu.timeline}</div>
          </div>
        `).join('');
        outputHTML = `<div class="space-y-2">${eduLines}</div>`;
        break;

      case 'skills':
        const langs = PORTFOLIO_DATA.capabilities.languages.map(l => l.name).join(', ');
        const frames = PORTFOLIO_DATA.capabilities.frameworks.map(f => f.name).join(', ');
        outputHTML = `
          <div>
            <span class="terminal-output-text-bold">LANGUAGES:</span>
            <span class="text-[#a3a3a3]">${langs}</span>
          </div>
          <div class="mt-2">
            <span class="terminal-output-text-bold">FRAMEWORKS:</span>
            <span class="text-[#a3a3a3]">${frames}</span>
          </div>
        `;
        break;

      case 'projects':
        let projLines = PORTFOLIO_DATA.projects.map(p => {
          let gitLink = p.githubUrl ? `<div>REPO: <a href="${p.githubUrl}" target="_blank" class="terminal-prompt-user underline">${p.githubUrl}</a></div>` : '';
          let liveLink = p.liveUrl ? `<div>LIVE: <a href="${p.liveUrl}" target="_blank" class="terminal-prompt-user underline">${p.liveUrl}</a></div>` : '';
          return `
            <div class="mb-3 border border-[#262626] p-2 bg-[#050505]">
              <div class="terminal-output-text-bold text-white">${p.title}</div>
              <div class="text-[#a3a3a3] mb-1">${p.summary}</div>
              ${gitLink}
              ${liveLink}
              <div class="text-[10px] text-[#737373] font-mono mt-1">TAGS: ${p.tags.join(' | ')}</div>
            </div>
          `;
        }).join('');
        outputHTML = `<div class="space-y-2">${projLines}</div>`;
        break;

      case 'contact':
      case 'socials':
        let socs = Object.keys(PORTFOLIO_DATA.socials).map(k => `
          <div>${k.toUpperCase()}: <a href="${PORTFOLIO_DATA.socials[k]}" target="_blank" class="terminal-prompt-user underline">${PORTFOLIO_DATA.socials[k]}</a></div>
        `).join('');
        outputHTML = `
          <div>Email: <span class="terminal-output-text-bold">${PORTFOLIO_DATA.email}</span></div>
          <div class="mt-2 space-y-1">${socs}</div>
        `;
        break;

      case 'resume':
        window.open('https://drive.google.com/file/d/1_P5MiL9DYCRSgToghWoPACt6ZrmDm6-C/view?usp=sharing', '_blank');
        outputHTML = `<div class="terminal-output-success font-bold">Opening RESUME.PDF in a new tab...</div>`;
        break;

      case 'clear':
        activeTerminalLogs = [];
        renderTerminalLogs();
        return;

      default:
        outputHTML = `
          <div class="terminal-output-error">
            Command not recognized: '${command}'. Type <span class="underline">help</span> for available commands.
          </div>
        `;
        break;
    }

    activeTerminalLogs.push({ cmd: command, output: outputHTML });
    renderTerminalLogs();
  }

  // Initialize terminal output once on startup
  renderTerminalLogs();

  // ================= Scroll Spy Section Highlighting ================= */
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', scrollSpy);

  function scrollSpy() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionId = section.getAttribute('id');
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {
        // Desktop nav link update
        desktopLinks.forEach(link => {
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active-nav-link');
          } else {
            link.classList.remove('active-nav-link');
          }
        });

        // Mobile nav link update
        mobileLinks.forEach(link => {
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active-mobile-link');
          } else {
            link.classList.remove('active-mobile-link');
          }
        });
      }
    });
  }

  // ================= Mobile Drawer Navigation Toggle ================= */
  mobileMenuToggle.addEventListener('click', toggleMobileMenu);

  function toggleMobileMenu() {
    const isOpen = !mobileMenu.classList.contains('hidden');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  function openMobileMenu() {
    mobileMenu.classList.remove('hidden');
    menuIcon.setAttribute('data-lucide', 'x');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    menuIcon.setAttribute('data-lucide', 'menu');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  // Close mobile drawer when clicking navigation links
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // ================= Global Keyboard & Shortcuts Listener ================= */
  window.addEventListener('keydown', (e) => {
    // 1. ESC to dismiss modals
    if (e.key === 'Escape') {
      closeAllModals();
    }

    // 2. Cmd+K / Ctrl+K toggles Terminal Modal
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const isTerminalOpen = !terminalModal.classList.contains('hidden');
      if (isTerminalOpen) {
        closeModal(terminalModal);
      } else {
        openModal(terminalModal);
      }
    }
  });

  // ================= Contact Modal Clock Timer ================= */
  function updateSystemClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour12: false });
    contactSystemTime.innerText = `SYSTEM_TIME: ${timeString}`;
  }

  updateSystemClock();
  setInterval(updateSystemClock, 1000);

  // ================= Start Application ================= */
  initializeData();
});
