document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // INTERACTIVE TERMINAL LOGIC (UPDATED WITH REAL CV DATA)
  // -------------------------------------------------------------
  const termInput = document.getElementById('term-input');
  const termOutput = document.getElementById('term-output');

  const commands = {
    help: `Available commands:\n  • <span style="color:#A5B4FC">whoami</span>      - Learn more about Quasim\n  • <span style="color:#A5B4FC">experience</span>  - Work experience & roles at Sofyrus Tech\n  • <span style="color:#A5B4FC">skills</span>      - Technical tech stack, databases & tools\n  • <span style="color:#A5B4FC">education</span>   - Academic degree at Aligarh Muslim University (AMU)\n  • <span style="color:#A5B4FC">projects</span>    - Featured systems (Zaydu, OMS, Web Scrapers)\n  • <span style="color:#A5B4FC">contact</span>     - Direct phone & email details\n  • <span style="color:#A5B4FC">github</span>      - Open GitHub repository link\n  • <span style="color:#A5B4FC">clear</span>       - Clear terminal screen`,
    
    whoami: `Quasim — Full Stack Developer (Node.js, React, NestJS, .NET Core 8) based in Budaun, UP, India.\nResults-driven developer with 2+ years experience building scalable enterprise-grade applications. B.Tech CSE from Aligarh Muslim University (AMU).`,

    experience: `💼 Full Stack Developer | Sofyrus Technologies (May 2024 - Present)\n  • Zaydu - Food Subscription Platform (V2 & V3) [Tech Lead]\n    Architected subscription workflows using ASP.NET Core 8 & Supabase Edge Functions + Stripe API.\n  • OMS (Outsource Management System) [Backend Developer]\n    Designed NestJS RESTful APIs, optimized PostgreSQL queries, Redis job queues & RBAC.\n  • Web Scraping Platform with Proxy & IP Rotation [Full Stack Developer]\n    High-volume data extraction pipelines using Crawler.js, Playwright, Puppeteer & NestJS.`,
    
    skills: `⚡ Frontend: React.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, shadcn/ui\n⚡ Backend:  Node.js, Express.js, NestJS, ASP.NET Core 8, C#\n⚡ Database: PostgreSQL, Entity Framework Core, TypeORM, Prisma, MikroORM, Supabase\n⚡ Tools:    Docker, Docker Compose, Git, GitHub, Postman, PM2, Nginx, Linux VPS, Stripe API`,

    education: `🎓 Bachelor of Technology (B.Tech) in Computer Science and Engineering\n   Aligarh Muslim University (AMU) | Graduated: 2019`,
    
    projects: `1. Zaydu — Food Subscription Platform (V2 & V3)\n2. OMS — Outsource Management System (NestJS & PostgreSQL)\n3. Web Scraping Platform with Proxy and IP Rotation`,
    
    contact: `📍 Location: Aligarh, Uttar Pradesh, India\n📞 Phone:    +91 8439526972\n✉️ Email:    202qasim202@gmail.com\n🐙 GitHub:   https://github.com/q201`,
    
    github: `Redirecting to GitHub: <a href="https://github.com/q201" target="_blank" style="color:#38BDF8">https://github.com/q201</a>`
  };

  if (termInput && termOutput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = termInput.value.trim().toLowerCase();
        termInput.value = '';

        if (!cmd) return;

        if (cmd === 'clear') {
          termOutput.innerHTML = '';
          return;
        }

        const cmdLine = document.createElement('div');
        cmdLine.className = 'term-line';
        cmdLine.innerHTML = `<span class="term-prompt">quasim@dev:~$</span> ${cmd}`;
        termOutput.appendChild(cmdLine);

        const respLine = document.createElement('div');
        respLine.className = 'term-line';
        respLine.style.color = '#94A3B8';
        respLine.style.whiteSpace = 'pre-wrap';

        if (commands[cmd]) {
          respLine.innerHTML = commands[cmd];
        } else {
          respLine.innerHTML = `Command not found: '${cmd}'. Type <span style="color:#A5B4FC">help</span> for available commands.`;
        }
        termOutput.appendChild(respLine);

        const body = document.getElementById('terminal-body');
        if (body) body.scrollTop = body.scrollHeight;
      }
    });
  }

  // -------------------------------------------------------------
  // CONTACT FORM SUBMISSION
  // -------------------------------------------------------------
  const contactForm = document.getElementById('portfolio-contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value || 'Developer Opportunity';
      const message = document.getElementById('contact-message').value;

      // Prepare direct WhatsApp message
      const waText = encodeURIComponent(`Hi Quasim,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage: ${message}`);
      const waUrl = `https://wa.me/918439526972?text=${waText}`;

      formSuccess.style.display = 'block';
      formSuccess.innerHTML = `✅ Thank you, ${name}! Your inquiry has been sent.<br><a href="${waUrl}" target="_blank" style="color:#38BDF8;text-decoration:underline;margin-top:6px;display:inline-block">Click here to send message directly on WhatsApp (+91 8439526972) →</a>`;
      
      contactForm.reset();
    });
  }
});
