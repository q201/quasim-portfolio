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
  // CONTACT FORM SUBMISSION
  // -------------------------------------------------------------
  const contactForm = document.getElementById('portfolio-contact-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('btn-submit-contact');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Message...';
      }

      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message })
        });
        const data = await res.json();

        if (data.success) {
          formSuccess.style.display = 'block';
          formSuccess.textContent = data.message;
          formError.style.display = 'none';
          contactForm.reset();
        } else {
          formError.style.display = 'block';
          formError.textContent = data.message || 'Something went wrong.';
        }
      } catch (err) {
        formError.style.display = 'block';
        formError.textContent = 'Network error. Please try again.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message →';
        }
      }
    });
  }
});
