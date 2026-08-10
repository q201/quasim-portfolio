document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // INTERACTIVE TERMINAL LOGIC
  // -------------------------------------------------------------
  const termInput = document.getElementById('term-input');
  const termOutput = document.getElementById('term-output');

  const commands = {
    help: `Available commands:\n  • <span style="color:#A5B4FC">whoami</span>    - Learn more about Quasim\n  • <span style="color:#A5B4FC">skills</span>    - Technical tech stack & tools\n  • <span style="color:#A5B4FC">projects</span>  - Key software & AI engineering projects\n  • <span style="color:#A5B4FC">contact</span>   - Contact details & location\n  • <span style="color:#A5B4FC">github</span>    - Open GitHub repository link\n  • <span style="color:#A5B4FC">clear</span>     - Clear terminal screen`,
    
    whoami: `Quasim — Full-Stack Software Engineer & AI Systems Architect based in Budaun, UP, India.\nSpecializing in Enterprise RAG AI Pipelines, Microservices, and Scalable Web/Mobile Products.`,
    
    skills: `⚡ Frontend:  React, Next.js, Vue.js, TypeScript, HTML5/CSS3\n⚡ Backend:   Node.js, Express, Python, FastAPI, REST & GraphQL APIs\n⚡ AI / RAG:  LangChain, LlamaIndex, Pinecone, Pgvector, Autonomous AI Agents\n⚡ DevOps:    AWS, GCP, Docker, Kubernetes, CI/CD, Nginx`,
    
    projects: `1. SyncWave Digital — Enterprise AI & Software Agency Platform\n2. NexaAI Engine — Autonomous RAG Document Vector Search\n3. EduLearn LMS — Video Academy & Certification Platform\n4. ShopEngine Pro — E-Commerce & Payment Gateway Integration`,
    
    contact: `📍 Location: Mohalla Lalabagh, Islam Nagar (Budaun), UP, India\n📞 Phone:    +91 8439526972\n✉️ Email:    quasim@zaydu.com\n🐙 GitHub:   https://github.com/q201`,
    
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
  // CONTACT FORM SUBMISSION (STATIC SITE READY)
  // -------------------------------------------------------------
  const contactForm = document.getElementById('portfolio-contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value || 'Portfolio Inquiry';
      const message = document.getElementById('contact-message').value;

      // Prepare direct WhatsApp message
      const waText = encodeURIComponent(`Hi Quasim,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage: ${message}`);
      const waUrl = `https://wa.me/918439526972?text=${waText}`;

      formSuccess.style.display = 'block';
      formSuccess.innerHTML = `✅ Thank you, ${name}! Your inquiry has been processed.<br><a href="${waUrl}" target="_blank" style="color:#38BDF8;text-decoration:underline;margin-top:6px;display:inline-block">Click here to send directly on WhatsApp (+91 8439526972) →</a>`;
      
      contactForm.reset();
    });
  }
});
