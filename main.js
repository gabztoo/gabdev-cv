/* ==========================================================================
   Gabriel Gadelha da Silva - Portfolio JavaScript
   Interactive Logic & i18n Translation (PT, EN, ES)
   Sliding Blue Circle Micro-Animation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. i18n TRANSLATION DICTIONARIES
  // ==========================================
  const translations = {
    pt: {
      'nav.about': 'SOBRE',
      'nav.experience': 'EXPERIÊNCIA',
      'nav.projects': 'PROJETOS',
      'nav.services': 'SERVIÇOS',
      'nav.faq': 'FAQS',
      'nav.contact': 'Fale Comigo',
      'hero.greetingPrefix': 'Olá! Eu sou Gabriel Gadelha, criando',
      'hero.greetingHighlight': 'Sistemas & APIs de Alto Desempenho.',
      "hero.description": "Engenheiro de Software com experiência em sistemas em produção — de APIs REST em Django a ERPs financeiros e automações RPA. Fundador da <strong>Colmeia Agência Digital</strong>, transformo requisitos complexos em software escalável e orientado a resultados.",
      'hero.btnConnect': 'Fale Comigo',
      'hero.btnProjects': 'Ver Projetos',
      'hero.btnCv': 'Baixar CV',
      'hero.b1': 'Endpoints REST',
      "hero.b2": "Mensagens Automatizadas/Mês",
      "hero.b3": "Menos Etapas Manuais",
      'hero.b4': 'Análise e Dev. Sistemas',
      'about.subtitle': '// QUEM SOU EU',
      'about.title': 'Resumo Profissional',
      "about.headline": "Engenheiro de Software | Backend & Full-Stack",
      "about.p1": "Sou Engenheiro de Software com experiência em sistemas em produção, atuando em backend, frontend, bancos de dados, integrações, automação e CI/CD com <strong>Python, Django, PHP, TypeScript, Angular e React</strong>. Também sou fundador da <strong>Colmeia Agência Digital</strong>.",
      "about.p2": "Tenho experiência com APIs REST, modelagem relacional e resolução de problemas em produção, incluindo automações que reduziram etapas operacionais repetitivas em <strong>~40%</strong> e otimizações de backend que diminuíram o tempo de processamento em <strong>até 20%</strong>.",
      'about.eduTitle': 'Formação Acadêmica',
      'about.eduDesc': 'Análise e Desenvolvimento de Sistemas — FAMETRO (2026)',
      'about.langTitle': 'Idiomas',
      'about.langDesc': 'Português (Nativo) | Inglês (B1) | Espanhol (B1)',
      'about.statsTitle': 'Informações Rápidas',
      'about.lblAgency': 'Minha Agência:',
      'about.lblLocation': 'Localização:',
      'about.lblWork': 'Modalidade:',
      "about.valWork": "Presencial em Santiago (Chile), híbrido ou remoto",
      'about.lblEmail': 'Email:',
      'about.lblPhone': 'Telefone:',
      'about.aiBox': 'Utiliza LLMs (Claude Code, OpenAI Codex) com revisão técnica para alta produtividade em código.',
      'exp.subtitle': '// CARREIRA & ATUAÇÃO',
      'exp.title': 'Experiência Profissional',
      'exp.jobColmeia': 'Fundador & Desenvolvedor Full-Stack',
      'exp.colmeia1': 'Fundador e líder técnico na <strong>Colmeia Agência Digital</strong>, desenvolvendo soluções web de alto desempenho, automações e sistemas corporativos sob medida para clientes.',
      'exp.colmeia2': 'Criação de landing pages modernas, plataformas web, otimização de performance/SEO, integrações de APIs REST e automação de processos.',
      "exp.job1": "Engenheiro de Software",
      "exp.bringel1": "Atuação de ponta a ponta no <strong>SISUMS</strong>: levantamento de requisitos, modelagem relacional, APIs, interfaces, integrações, testes e implantação em produção.",
      "exp.bringel2": "Desenvolvimento e manutenção de <strong>mais de 20 endpoints REST</strong> com Django REST Framework, autenticação JWT e permissões baseadas em papéis (RBAC).",
      "exp.bringel3": "Interfaces em Angular e TypeScript integradas às APIs REST, construídas com PrimeNG e Tailwind CSS.",
      "exp.bringel4": "Fluxos de importação e processamento de dados do SISREG para <strong>mais de 1.300 registros</strong>, com normalização, deduplicação e validação, além da integração com a API da Meta e webhooks para automatizar comunicações e atualizações de status.",
      "exp.contract": "Tempo Integral",
      "exp.job2": "Engenheiro de Software",
      "exp.spaay1": "Desenvolvimento de <strong>mais de 5 fluxos de RPA</strong> com Python e Playwright, reduzindo o tempo de execução manual em ~30%.",
      "exp.spaay2": "Funcionalidades logísticas em PHP para rastreamento de entregas, geolocalização, visualização de rotas e gestão de status.",
      "exp.spaay3": "Automação da extração, validação e sincronização de dados via APIs REST, webhooks e rotinas agendadas, reduzindo etapas operacionais repetitivas em <strong>~40%</strong>.",
      "exp.contractContractor": "Prestador de Serviços",
      "exp.job3": "Desenvolvedor Full-Stack (Hydra OS)",
      "exp.ib1": "Arquitetura e desenvolvimento de ponta a ponta do <strong>Hydra OS</strong>, um ERP financeiro que suporta uma carteira de aproximadamente <strong>R$ 2 milhões</strong> — do levantamento de requisitos à implantação e ao suporte em produção.",
      "exp.ib2": "Implementação de <strong>4 fluxos críticos de negócio</strong> — contratos, parcelas, pagamentos e administração — com PHP, React e TypeScript.",
      "exp.ib3": "Modelagem relacional em MySQL e integração de 3 instâncias da Evolution API, automatizando <strong>mais de 5.000 mensagens por mês</strong>.",
      'projects.subtitle': '// PORTFÓLIO & CASES',
      'projects.title': 'Projetos & Soluções',
      'projects.all': 'Todos',
      'projects.catAgency': 'Agência',
      'projects.catDjango': 'Django & APIs',
      'projects.catFullstack': 'Full-Stack',
      'projects.catAutomation': 'Automação & IA',
      'proj.colmeiaTitle': 'Colmeia Agência Digital',
      'proj.colmeiaDesc': 'Agência digital fundada por Gabriel Gadelha, focada no desenvolvimento de sistemas web de alta performance, landing pages de alta conversão, automações e soluções digitais sob medida.',
      "proj.hydraDesc": "ERP financeiro que suporta uma carteira de ~R$ 2 milhões, com 4 fluxos críticos (contratos, parcelas, pagamentos e administração), backend PHP, frontend React/TypeScript, MySQL e 3 instâncias da Evolution API.",
      "proj.schedTitle": "SISUMS — Sistema Corporativo de Agendamentos",
      "proj.schedDesc": "Sistema em produção no Grupo Bringel, desenvolvido de ponta a ponta: 20+ endpoints REST com DRF, JWT e RBAC, frontend Angular com PrimeNG e importação de 1.300+ registros do SISREG com integração à API da Meta.",
      "proj.perpetuoDesc": "Gateway de IA com FastAPI integrando 5 provedores de LLM, com roteamento inteligente, arquitetura BYOK e resiliência a falhas via health checks, retries, timeouts e cadeias de fallback — validado com mais de 1.000 requisições de teste.",
      "proj.logisticsTitle": "Plataforma de Logística & Rastreamento",
      "proj.logisticsDesc": "Funcionalidades logísticas em PHP para rastreamento de entregas, geolocalização, visualização de rotas e gestão de status, integradas a APIs REST e webhooks.",
      'services.subtitle': '// ESPECIALIDADES',
      'services.title': 'O Que Eu Faço',
      'serv.title1': 'Backend & APIs REST',
      'serv.desc1': 'Arquitetura de APIs robustas com Django REST Framework e FastAPI, autenticação JWT, validação rigorosa de dados e padronização OpenAPI/Swagger.',
      'serv.title2': 'Aplicações Full-Stack',
      'serv.desc2': 'Interfaces modernas e reativas construídas com React, Angular e TypeScript, integradas perfeitamente aos serviços de backend.',
      'serv.title3': 'Automação & Web Scraping',
      'serv.desc3': 'Automação de processos empresariais com Python, Playwright, webhooks e integração de mensagens instantâneas (WhatsApp API).',
      'serv.title4': 'Orquestração de IA / LLMs',
      'serv.desc4': 'Criação de gateways inteligentes de LLM (Claude, OpenAI) com roteamento otimizado de prompts e aceleração no desenvolvimento.',
      'serv.title5': 'Bancos de Dados & Migrações',
      'serv.desc5': 'Modelagem relacional em PostgreSQL, MySQL e SQLite, otimização de queries, integridade referencial e migrações seguras.',
      'serv.title6': 'DevOps & Deploy',
      'serv.desc6': 'Containerização com Docker, configuração Nginx/Linux, controle de versão Git e automação de pipelines via Azure DevOps.',
      'skills.subtitle': '// STACK TÉCNICA',
      'skills.title': 'Competências & Tecnologias',
      'faq.subtitle': '// FAQ',
      'faq.title': 'Perguntas Frequentes',
      "faq.q1": "Você está disponível para trabalhar no Chile?",
      "faq.a1": "Sim! Estou me preparando para morar em <strong>Santiago, Chile</strong>, e estou disponível para vagas presenciais, híbridas ou remotas. Como brasileiro, tenho direito à residência temporária pelo Acordo de Residência do Mercosul, então a empresa <strong>não precisa patrocinar visto</strong>. Também sigo aberto a vagas 100% remotas.",
      'faq.q2': 'Qual é a sua principal stack técnica?',
      'faq.a2': 'Minha especialização central é o ecossistema <strong>Python / Django / FastAPI</strong> no backend e <strong>React / TypeScript / Angular</strong> no frontend, utilizando <strong>PostgreSQL / MySQL</strong> e <strong>Docker</strong> para infraestrutura. Também possuo experiência sólida em PHP.',
      'faq.q3': 'Como você utiliza Inteligência Artificial no seu dia a dia?',
      'faq.a3': 'Utilizo LLMs (Claude Code, OpenAI Codex, etc.) como aceleradores de engenharia para agilizar a prototipagem, criação de suítes de teste, refatoração e documentação, sempre realizando rigorosa revisão técnica de código e garantia de qualidade.',
      'faq.q4': 'Em quais idiomas você pode se comunicar?',
      'faq.a4': 'Sou falante nativo de Português e possuo nível intermediário funcional (B1) em Inglês e Espanhol, capacitado para leitura de documentações técnicas, escrita de código e comunicação profissional.',
      'contact.subtitle': '// VAMOS CONVERSAR',
      'contact.title': 'Pronto para construir soluções excepcionais?',
      "contact.desc": "Seja para uma vaga no Chile, contratação remota, projeto freelance ou desenvolvimento através da <strong>Colmeia Agência Digital</strong>, entre em contato direto!",
      'form.name': 'Seu Nome',
      'form.email': 'Seu Email',
      'form.msg': 'Sua Mensagem',
      'form.btnSend': 'Enviar Mensagem',
      'footer.downloads': 'Baixar Currículo:',
      "meta.title": "Gabriel Gadelha | Engenheiro de Software Python/Django · Full-Stack",
      "meta.description": "Engenheiro de Software Backend e Full-Stack (Python, Django, PHP, React). APIs REST, ERPs e automação RPA. Disponível para trabalhar em Santiago, Chile, ou remoto.",
      "ui.menuOpen": "Abrir menu",
      "ui.menuClose": "Fechar menu",
      "exp.ownAgency": "Agência Própria",
      "exp.periodColmeia": "2025 – Presente | Remoto",
      "exp.periodBringel": "Mar 2025 – Abr 2026 | Manaus · Presencial",
      "tag.agency": "Agência Digital",
      "proj.colmeiaBadge": "Minha Agência Digital",
      "proj.colmeiaBtn": "Visitar Colmeia Agência",
      "hl.colmeia1": "Sistemas & Plataformas Web",
      "hl.colmeia2": "Design & Alta Conversão",
      "hl.colmeia3": "Automação & Performance",
      "hl.sched1": "20+ REST Endpoints",
      "hl.sched2": "JWT & RBAC",
      "hl.perpetuo2": "Fallback & Health Checks",
      "hl.perpetuo3": "Arquitetura BYOK",
      "hl.logistics3": "Gestão de Status",
      "badge.sched": "Django & Produção",
      "badge.logistics": "Logística & Rastreamento",
      "skills.cat1": "Backend & Linguagens",
      "skills.cat3": "Bancos de Dados",
      "skills.cat4": "DevOps & Infraestrutura",
      "skills.cat5": "Automação, Scraping & Engenharia com IA",
      "pill.dom": "Manipulação do DOM",
      "pill.ui": "Componentes UI/UX",
      "pill.norm": "Normalização de Dados",
      "pill.query": "Otimização de Queries",
      "contact.lblAgency": "Minha Agência Digital:",
      "contact.lblEmail": "E-mail:",
      "form.phName": "Ex: Maria Silva",
      "form.phEmail": "maria@empresa.com",
      "form.phMsg": "Descreva seu projeto ou oportunidade...",
      "form.feedback": "Abrindo seu aplicativo de e-mail... Se nada acontecer, escreva para gabrielgadelha.dev@gmail.com.",
      "form.subject": "Contato de {name} via Portfólio",
      "footer.founder": "Fundador da",
      "footer.rights": "Todos os direitos reservados.",
      "about.certTitle": "Certificação",
      "about.certDesc": "SOC Analyst — IBSEC (válida até 2028)",
      "exp.periodIB": "Mai 2026 – Atual | Remoto",
      "exp.periodSpaay": "Fev 2026 – Out 2026 | Manaus · Híbrido",
      "exp.spaay4": "Mais confiabilidade nas automações com retries, timeouts, validações e tratamento de exceções, investigando problemas em produção por meio de logs, APIs, SQL e rastros do navegador.",
      "exp.spaay5": "Otimização de rotinas de backend e consultas ao banco de dados, reduzindo o tempo de processamento em <strong>até 20%</strong>.",
      "badge.hydra": "Full-Stack & Finanças",
      "hl.hydra1": "Carteira de ~R$ 2 mi",
      "hl.hydra2": "5.000+ Mensagens/Mês",
      "hl.sched3": "Integração SISREG",
      "badge.perpetuo": "FastAPI & Orquestração de IA",
      "hl.perpetuo1": "5 Provedores de IA",
      "badge.rpa": "Automação & RPA",
      "proj.rpaTitle": "Automações RPA com Playwright",
      "proj.rpaDesc": "Mais de 5 fluxos de RPA em Python e Playwright para extração, validação e sincronização de dados via APIs REST, webhooks e rotinas agendadas, com retries, timeouts e tratamento de exceções.",
      "hl.rpa1": "−30% Tempo Manual",
      "hl.rpa2": "−40% Etapas Repetitivas",
      "hl.rpa3": "Retries & Timeouts",
      "hl.logistics1": "Geolocalização",
      "hl.logistics2": "Visualização de Rotas",
      "hero.availability": "Disponível para trabalhar no Chile · Sem necessidade de patrocínio de visto",
      "about.valLocation": "Manaus, Brasil → Santiago, Chile",
      "about.lblVisa": "Visto:",
      "about.valVisa": "Residência Mercosul — sem patrocínio",
      "faq.q5": "O que você já entregou em produção?",
      "faq.a5": "Entre os destaques: o <strong>Hydra OS</strong>, um ERP financeiro que gerencia uma carteira de ~R$ 2 milhões e automatiza mais de 5.000 mensagens por mês; o <strong>SISUMS</strong>, sistema corporativo com mais de 20 endpoints REST em Django; e automações RPA com Python e Playwright que reduziram ~40% das etapas operacionais repetitivas e até 20% do tempo de processamento."
    },
    en: {
      'nav.about': 'ABOUT',
      'nav.experience': 'EXPERIENCE',
      'nav.projects': 'PROJECTS',
      'nav.services': 'SERVICES',
      'nav.faq': 'FAQS',
      'nav.contact': "Let's Connect",
      'hero.greetingPrefix': "Hi! I'm Gabriel Gadelha, building",
      'hero.greetingHighlight': 'High-Performance Systems & APIs.',
      "hero.description": "Software Engineer experienced in production systems — from Django REST APIs to financial ERPs and RPA automations. As founder of <strong>Colmeia Agência Digital</strong>, I turn complex requirements into scalable, results-driven software.",
      'hero.btnConnect': "Let's Connect",
      'hero.btnProjects': 'See My Work',
      'hero.btnCv': 'Download CV',
      'hero.b1': 'REST Endpoints',
      "hero.b2": "Automated Messages/Mo",
      "hero.b3": "Fewer Manual Steps",
      'hero.b4': 'Systems Analysis & Dev',
      'about.subtitle': '// WHO I AM',
      'about.title': 'Professional Summary',
      "about.headline": "Software Engineer | Backend & Full-Stack",
      "about.p1": "I am a Software Engineer experienced in building and maintaining production web applications across backend, frontend, databases, integrations, automation and CI/CD with <strong>Python, Django, PHP, TypeScript, Angular and React</strong>. I am also the founder of <strong>Colmeia Agência Digital</strong>.",
      "about.p2": "Hands-on experience with REST APIs, relational data modeling and production troubleshooting, including automations that cut repetitive operational steps by <strong>~40%</strong> and backend optimizations that reduced processing times by <strong>up to 20%</strong>.",
      'about.eduTitle': 'Education',
      'about.eduDesc': 'Systems Analysis and Development — FAMETRO (2026)',
      'about.langTitle': 'Languages',
      'about.langDesc': 'Portuguese (Native) | English (B1) | Spanish (B1)',
      'about.statsTitle': 'Quick Info',
      'about.lblAgency': 'My Agency:',
      'about.lblLocation': 'Location:',
      'about.lblWork': 'Work Model:',
      "about.valWork": "On-site in Santiago (Chile), hybrid or remote",
      'about.lblEmail': 'Email:',
      'about.lblPhone': 'Phone:',
      'about.aiBox': 'Uses LLMs (Claude Code, OpenAI Codex) with technical code review for high productivity.',
      'exp.subtitle': '// CAREER & ROLES',
      'exp.title': 'Professional Experience',
      'exp.jobColmeia': 'Founder & Full-Stack Developer',
      'exp.colmeia1': 'Founder and technical lead at <strong>Colmeia Agência Digital</strong>, delivering high-performance web solutions, automations, and custom enterprise software.',
      'exp.colmeia2': 'Building modern landing pages, web platforms, SEO optimization, and API/system integrations.',
      "exp.job1": "Software Engineer",
      "exp.bringel1": "Worked end-to-end on <strong>SISUMS</strong>, from requirements gathering and relational data modeling through API development, frontend, integrations, testing and production deployment.",
      "exp.bringel2": "Developed and maintained <strong>20+ REST API endpoints</strong> with Django REST Framework, JWT authentication and role-based access control (RBAC).",
      "exp.bringel3": "Built Angular and TypeScript interfaces integrated with REST APIs using PrimeNG and Tailwind CSS.",
      "exp.bringel4": "Built SISREG import and processing workflows for <strong>1,300+ records</strong>, including normalization, deduplication and validation, and integrated the Meta API and webhooks to automate communications and status updates.",
      "exp.contract": "Full-time",
      "exp.job2": "Software Engineer",
      "exp.spaay1": "Developed <strong>5+ RPA workflows</strong> with Python and Playwright, reducing manual execution time by ~30%.",
      "exp.spaay2": "Logistics features in PHP for delivery tracking, geolocation, route visualization and status management.",
      "exp.spaay3": "Automated data extraction, validation and synchronization through REST APIs, webhooks and scheduled jobs, cutting repetitive operational steps by <strong>~40%</strong>.",
      "exp.contractContractor": "Independent Contractor",
      "exp.job3": "Full-Stack Developer (Hydra OS)",
      "exp.ib1": "Designed the architecture and built <strong>Hydra OS</strong> end-to-end, a financial ERP managing an investment portfolio of approximately <strong>R$2 million</strong> — from requirements through deployment and production support.",
      "exp.ib2": "Implemented <strong>4 critical business workflows</strong> — contracts, installments, payments and administration — using PHP, React and TypeScript.",
      "exp.ib3": "Designed the MySQL relational model and integrated 3 Evolution API instances, automating <strong>5,000+ messages per month</strong>.",
      'projects.subtitle': '// PORTFOLIO & CASES',
      'projects.title': 'Projects & Solutions',
      'projects.all': 'All',
      'projects.catAgency': 'Agency',
      'projects.catDjango': 'Django & APIs',
      'projects.catFullstack': 'Full-Stack',
      'projects.catAutomation': 'Automation & AI',
      'proj.colmeiaTitle': 'Colmeia Agência Digital',
      'proj.colmeiaDesc': 'Digital agency founded by Gabriel Gadelha, specializing in high-performance web systems, high-converting landing pages, automations, and custom digital software.',
      "proj.hydraDesc": "Financial ERP managing a ~R$2M investment portfolio, with 4 critical workflows (contracts, installments, payments and administration), PHP backend, React/TypeScript frontend, MySQL and 3 Evolution API instances.",
      "proj.schedTitle": "SISUMS — Corporate Scheduling System",
      "proj.schedDesc": "Production system at Grupo Bringel, built end-to-end: 20+ REST endpoints with DRF, JWT and RBAC, an Angular/PrimeNG frontend and SISREG import of 1,300+ records with Meta API integration.",
      "proj.perpetuoDesc": "FastAPI AI gateway integrating 5 LLM providers, with smart routing, BYOK architecture and failure resilience through health checks, retries, timeouts and fallback chains — validated with 1,000+ test requests.",
      "proj.logisticsTitle": "Logistics & Delivery Tracking Platform",
      "proj.logisticsDesc": "PHP logistics features for delivery tracking, geolocation, route visualization and status management, integrated with REST APIs and webhooks.",
      'services.subtitle': '// SPECIALTIES',
      'services.title': 'What I Do',
      'serv.title1': 'Backend & REST APIs',
      'serv.desc1': 'Robust API architecture with Django REST Framework and FastAPI, JWT authentication, rigorous data validation, and Swagger/OpenAPI docs.',
      'serv.title2': 'Full-Stack Applications',
      'serv.desc2': 'Modern, reactive web applications built with React, Angular, and TypeScript, seamlessly connected to backend services.',
      'serv.title3': 'Automation & Web Scraping',
      'serv.desc3': 'Business process automation using Python, Playwright, webhooks, and instant messaging integrations (WhatsApp API).',
      'serv.title4': 'AI & LLM Orchestration',
      'serv.desc4': 'Building smart LLM gateways (Claude, OpenAI) with prompt routing and accelerated development workflows.',
      'serv.title5': 'Databases & Migrations',
      'serv.desc5': 'Relational modeling in PostgreSQL, MySQL, and SQLite, query optimization, referential integrity, and zero-downtime migrations.',
      'serv.title6': 'DevOps & Deployment',
      'serv.desc6': 'Docker containerization, Nginx/Linux server configuration, Git version control, and Azure DevOps CI/CD pipelines.',
      'skills.subtitle': '// TECH STACK',
      'skills.title': 'Skills & Technologies',
      'faq.subtitle': '// FAQ',
      'faq.title': 'Frequently Asked Questions',
      "faq.q1": "Are you available to work in Chile?",
      "faq.a1": "Yes! I am preparing to move to <strong>Santiago, Chile</strong>, and I am available for on-site, hybrid or remote roles. As a Brazilian citizen I am eligible for temporary residence under the Mercosur Residence Agreement, so <strong>no visa sponsorship is needed</strong>. I am also open to fully remote roles.",
      'faq.q2': 'What is your primary tech stack?',
      'faq.a2': 'My core focus is <strong>Python / Django / FastAPI</strong> on the backend and <strong>React / TypeScript / Angular</strong> on the frontend, using <strong>PostgreSQL / MySQL</strong> and <strong>Docker</strong> for infrastructure. I also have solid experience in PHP.',
      'faq.q3': 'How do you utilize Artificial Intelligence in development?',
      'faq.a3': 'I leverage LLMs (Claude Code, OpenAI Codex) as engineering accelerators to speed up prototyping, test suite generation, refactoring, and docs—always maintaining strict technical code review and QA.',
      'faq.q4': 'Which languages do you speak?',
      'faq.a4': 'I am a native Portuguese speaker and have functional B1 intermediate proficiency in English and Spanish, suitable for technical docs, code writing, and workplace communication.',
      'contact.subtitle': "// LET'S TALK",
      'contact.title': 'Ready to build exceptional software together?',
      "contact.desc": "Whether for a role in Chile, remote hire, project consulting, or building software through <strong>Colmeia Agência Digital</strong>, reach out directly!",
      'form.name': 'Your Name',
      'form.email': 'Your Email',
      'form.msg': 'Your Message',
      'form.btnSend': 'Send Message',
      'footer.downloads': 'Download Resume:',
      "meta.title": "Gabriel Gadelha | Software Engineer (Python/Django, Full-Stack) · Chile",
      "meta.description": "Backend & Full-Stack Software Engineer (Python, Django, PHP, React). REST APIs, ERPs and RPA automation. Available to work in Santiago, Chile, or remotely.",
      "ui.menuOpen": "Open menu",
      "ui.menuClose": "Close menu",
      "exp.ownAgency": "Own Agency",
      "exp.periodColmeia": "2025 – Present | Remote",
      "exp.periodBringel": "Mar 2025 – Apr 2026 | Manaus · On-site",
      "tag.agency": "Digital Agency",
      "proj.colmeiaBadge": "My Digital Agency",
      "proj.colmeiaBtn": "Visit Colmeia Agency",
      "hl.colmeia1": "Web Systems & Platforms",
      "hl.colmeia2": "High-Converting Design",
      "hl.colmeia3": "Automation & Performance",
      "hl.sched1": "20+ REST Endpoints",
      "hl.sched2": "JWT & RBAC",
      "hl.perpetuo2": "Fallback & Health Checks",
      "hl.perpetuo3": "BYOK Architecture",
      "hl.logistics3": "Status Management",
      "badge.sched": "Django & Production",
      "badge.logistics": "Logistics & Tracking",
      "skills.cat1": "Backend & Languages",
      "skills.cat3": "Databases",
      "skills.cat4": "DevOps & Infrastructure",
      "skills.cat5": "Automation, Scraping & AI Engineering",
      "pill.dom": "DOM Manipulation",
      "pill.ui": "UI/UX Components",
      "pill.norm": "Data Normalization",
      "pill.query": "Query Optimization",
      "contact.lblAgency": "My Digital Agency:",
      "contact.lblEmail": "Email:",
      "form.phName": "e.g. Jane Smith",
      "form.phEmail": "jane@company.com",
      "form.phMsg": "Tell me about your project or opportunity...",
      "form.feedback": "Opening your email app... If nothing happens, write to gabrielgadelha.dev@gmail.com.",
      "form.subject": "Contact from {name} via Portfolio",
      "footer.founder": "Founder of",
      "footer.rights": "All rights reserved.",
      "about.certTitle": "Certification",
      "about.certDesc": "SOC Analyst — IBSEC (valid through 2028)",
      "exp.periodIB": "May 2026 – Present | Remote",
      "exp.periodSpaay": "Feb 2026 – Oct 2026 | Manaus · Hybrid",
      "exp.spaay4": "Improved automation reliability with retries, timeouts, validations and exception handling; investigated production incidents using logs, APIs, SQL and browser traces.",
      "exp.spaay5": "Optimized backend processes and database queries, reducing processing times by <strong>up to 20%</strong>.",
      "badge.hydra": "Full-Stack & Finance",
      "hl.hydra1": "~R$2M Portfolio",
      "hl.hydra2": "5,000+ Messages/Month",
      "hl.sched3": "SISREG Integration",
      "badge.perpetuo": "FastAPI & AI Orchestration",
      "hl.perpetuo1": "5 AI Providers",
      "badge.rpa": "Automation & RPA",
      "proj.rpaTitle": "Playwright RPA Automations",
      "proj.rpaDesc": "5+ RPA workflows in Python and Playwright for data extraction, validation and synchronization through REST APIs, webhooks and scheduled jobs, with retries, timeouts and exception handling.",
      "hl.rpa1": "−30% Manual Time",
      "hl.rpa2": "−40% Repetitive Steps",
      "hl.rpa3": "Retries & Timeouts",
      "hl.logistics1": "Geolocation",
      "hl.logistics2": "Route Visualization",
      "hero.availability": "Available to work in Chile · No visa sponsorship needed",
      "about.valLocation": "Manaus, Brazil → Santiago, Chile",
      "about.lblVisa": "Visa:",
      "about.valVisa": "Mercosur residence — no sponsorship needed",
      "faq.q5": "What have you shipped to production?",
      "faq.a5": "Highlights include <strong>Hydra OS</strong>, a financial ERP managing a ~R$2M portfolio and automating 5,000+ messages per month; <strong>SISUMS</strong>, a corporate system with 20+ Django REST endpoints; and Python/Playwright RPA automations that cut repetitive operational steps by ~40% and processing times by up to 20%."
    },
    es: {
      'nav.about': 'SOBRE MÍ',
      'nav.experience': 'EXPERIENCIA',
      'nav.projects': 'PROYECTOS',
      'nav.services': 'SERVICIOS',
      'nav.faq': 'FAQS',
      'nav.contact': 'Contacto',
      'hero.greetingPrefix': '¡Hola! Soy Gabriel Gadelha, creando',
      'hero.greetingHighlight': 'Sistemas y APIs de Alto Rendimiento.',
      "hero.description": "Ingeniero de Software con experiencia en sistemas en producción — desde APIs REST en Django hasta ERPs financieros y automatizaciones RPA. Como fundador de <strong>Colmeia Agência Digital</strong>, transformo requisitos complejos en software escalable y enfocado en resultados.",
      'hero.btnConnect': 'Contacto',
      'hero.btnProjects': 'Ver Proyectos',
      'hero.btnCv': 'Descargar CV',
      'hero.b1': 'Endpoints REST',
      "hero.b2": "Mensajes Automatizados/Mes",
      "hero.b3": "Menos Tareas Manuales",
      'hero.b4': 'Análisis y Dev. Sistemas',
      'about.subtitle': '// QUIÉN SOY',
      'about.title': 'Resumen Profesional',
      "about.headline": "Ingeniero de Software | Backend & Full-Stack",
      "about.p1": "Soy Ingeniero de Software con experiencia en sistemas en producción, especializado en backend, frontend, bases de datos, integraciones, automatización y CI/CD con <strong>Python, Django, PHP, TypeScript, Angular y React</strong>. También soy fundador de <strong>Colmeia Agência Digital</strong>.",
      "about.p2": "Experiencia con APIs REST, modelado relacional y resolución de incidencias en producción, incluyendo automatizaciones que redujeron las tareas operativas repetitivas en <strong>~40 %</strong> y optimizaciones de backend que disminuyeron los tiempos de procesamiento <strong>hasta un 20 %</strong>.",
      'about.eduTitle': 'Educación',
      'about.eduDesc': 'Tecnólogo en Análisis y Desarrollo de Sistemas — FAMETRO (2026)',
      'about.langTitle': 'Idiomas',
      'about.langDesc': 'Portugués (Nativo) | Inglés (B1) | Español (B1)',
      'about.statsTitle': 'Información Rápida',
      'about.lblAgency': 'Mi Agencia:',
      'about.lblLocation': 'Ubicación:',
      'about.lblWork': 'Modalidad:',
      "about.valWork": "Presencial en Santiago (Chile), híbrido o remoto",
      'about.lblEmail': 'Email:',
      'about.lblPhone': 'Teléfono:',
      'about.aiBox': 'Utiliza LLMs (Claude Code, OpenAI Codex) con revisión técnica para alta productividad en código.',
      'exp.subtitle': '// CARRERA & EXPERIENCIA',
      'exp.title': 'Experiencia Profesional',
      'exp.jobColmeia': 'Fundador & Desarrollador Full-Stack',
      'exp.colmeia1': 'Fundador y líder técnico en <strong>Colmeia Agência Digital</strong>, desarrollando soluciones web de alto rendimiento, automatizaciones y sistemas empresariales a medida.',
      'exp.colmeia2': 'Creación de landing pages modernas, plataformas web, optimización SEO e integración de APIs y sistemas.',
      "exp.job1": "Ingeniero de Software",
      "exp.bringel1": "Participación en todo el ciclo de <strong>SISUMS</strong>: análisis de requisitos, modelado relacional, APIs, interfaces, integraciones, pruebas y despliegue en producción.",
      "exp.bringel2": "Desarrollo y mantenimiento de <strong>más de 20 endpoints REST</strong> con Django REST Framework, autenticación JWT y control de acceso basado en roles (RBAC).",
      "exp.bringel3": "Interfaces con Angular y TypeScript integradas con APIs REST, desarrolladas con PrimeNG y Tailwind CSS.",
      "exp.bringel4": "Procesos de importación y tratamiento de <strong>más de 1.300 registros</strong> de SISREG, con normalización, deduplicación y validación, e integración de la API de Meta y webhooks para automatizar comunicaciones y actualizaciones de estado.",
      "exp.contract": "Jornada Completa",
      "exp.job2": "Ingeniero de Software",
      "exp.spaay1": "Desarrollo de <strong>más de 5 flujos RPA</strong> con Python y Playwright, reduciendo ~30 % el tiempo de ejecución manual.",
      "exp.spaay2": "Funcionalidades logísticas en PHP para seguimiento de entregas, geolocalización, visualización de rutas y gestión de estados.",
      "exp.spaay3": "Automatización de la extracción, validación y sincronización de datos mediante APIs REST, webhooks y tareas programadas, reduciendo <strong>~40 %</strong> las operaciones repetitivas.",
      "exp.contractContractor": "Profesional Independiente",
      "exp.job3": "Desarrollador Full-Stack (Hydra OS)",
      "exp.ib1": "Arquitectura y desarrollo end-to-end de <strong>Hydra OS</strong>, un ERP financiero para gestionar una cartera de aproximadamente <strong>R$ 2 millones</strong>, desde el análisis de requisitos hasta el despliegue y soporte en producción.",
      "exp.ib2": "Implementación de <strong>4 flujos críticos de negocio</strong> — contratos, cuotas, pagos y administración — con PHP, React y TypeScript.",
      "exp.ib3": "Diseño del modelo relacional en MySQL e integración de 3 instancias de Evolution API, automatizando <strong>más de 5.000 mensajes mensuales</strong>.",
      'projects.subtitle': '// PORTAFOLIO & CASOS',
      'projects.title': 'Proyectos & Soluciones',
      'projects.all': 'Todos',
      'projects.catAgency': 'Agencia',
      'projects.catDjango': 'Django & APIs',
      'projects.catFullstack': 'Full-Stack',
      'projects.catAutomation': 'Automatización & IA',
      'proj.colmeiaTitle': 'Colmeia Agência Digital',
      'proj.colmeiaDesc': 'Agencia digital fundada por Gabriel Gadelha, enfocada en el desarrollo de sistemas web de alto rendimiento, landing pages de alta conversión, automatizaciones y soluciones digitales a medida.',
      "proj.hydraDesc": "ERP financiero que gestiona una cartera de ~R$ 2 millones, con 4 flujos críticos (contratos, cuotas, pagos y administración), backend PHP, frontend React/TypeScript, MySQL y 3 instancias de Evolution API.",
      "proj.schedTitle": "SISUMS — Sistema Corporativo de Citas",
      "proj.schedDesc": "Sistema en producción en Grupo Bringel, desarrollado end-to-end: 20+ endpoints REST con DRF, JWT y RBAC, frontend Angular con PrimeNG e importación de 1.300+ registros de SISREG con integración de la API de Meta.",
      "proj.perpetuoDesc": "Gateway de IA con FastAPI que integra 5 proveedores de LLM, con enrutamiento inteligente, arquitectura BYOK y resiliencia ante fallos mediante health checks, reintentos, timeouts y cadenas de fallback — validado con más de 1.000 solicitudes de prueba.",
      "proj.logisticsTitle": "Plataforma de Logística y Seguimiento",
      "proj.logisticsDesc": "Funcionalidades logísticas en PHP para seguimiento de entregas, geolocalización, visualización de rutas y gestión de estados, integradas con APIs REST y webhooks.",
      'services.subtitle': '// ESPECIALIDADES',
      'services.title': 'Lo Que Hago',
      'serv.title1': 'Backend & APIs REST',
      'serv.desc1': 'Arquitectura de APIs robustas con Django REST Framework y FastAPI, autenticación JWT y especificación Swagger/OpenAPI.',
      'serv.title2': 'Aplicaciones Full-Stack',
      'serv.desc2': 'Interfaces modernas en React, Angular y TypeScript integradas con servicios backend.',
      'serv.title3': 'Automatización & Web Scraping',
      'serv.desc3': 'Automatización con Python, Playwright, webhooks e integración de WhatsApp API.',
      'serv.title4': 'Orquestración de IA / LLMs',
      'serv.desc4': 'Gateways inteligentes de LLM con enrutamiento inteligente de prompts y arquitectura BYOK.',
      'serv.title5': 'Bases de Datos & Migraciones',
      'serv.desc5': 'Modelado relacional en PostgreSQL, MySQL y SQLite, optimización de consultas y migración de datos.',
      'serv.title6': 'DevOps & Despliegue',
      'serv.desc6': 'Containerización con Docker, despliegue en Linux/Nginx y pipelines de CI/CD en Azure DevOps.',
      'skills.subtitle': '// STACK TÉCNICO',
      'skills.title': 'Competencias Técnicas',
      'faq.subtitle': '// FAQ',
      'faq.title': 'Preguntas Frecuentes',
      "faq.q1": "¿Estás disponible para trabajar en Chile?",
      "faq.a1": "¡Sí! Me estoy preparando para vivir en <strong>Santiago de Chile</strong> y estoy disponible para cargos presenciales, híbridos o remotos. Como ciudadano brasileño, puedo optar a la residencia temporal del Acuerdo de Residencia Mercosur, por lo que <strong>la empresa no necesita patrocinar una visa</strong>. También estoy abierto a cargos 100 % remotos.",
      'faq.q2': '¿Cuál es tu principal stack técnico?',
      'faq.a2': 'Python / Django / FastAPI en backend, React / TypeScript / Angular en frontend, PostgreSQL / MySQL y Docker.',
      'faq.q3': '¿Cómo utilizas la Inteligencia Artificial?',
      'faq.a3': 'Uso LLMs (Claude Code, OpenAI Codex) como aceleradores de ingeniería con estricta revisión técnica de código.',
      'faq.q4': '¿Qué idiomas hablas?',
      'faq.a4': 'Portugués (Nativo), Inglés (B1) y Español (B1) para comunicación profesional y lectura técnica.',
      'contact.subtitle': '// HABLEMOS',
      'contact.title': '¿Listo para construir software excepcional?',
      "contact.desc": "¡Escríbeme directamente para un cargo en Chile, contratación remota, proyectos o desarrollo a través de <strong>Colmeia Agência Digital</strong>!",
      'form.name': 'Tu Nombre',
      'form.email': 'Tu Email',
      'form.msg': 'Tu Mensaje',
      'form.btnSend': 'Enviar Mensaje',
      'footer.downloads': 'Descargar CV:',
      "meta.title": "Gabriel Gadelha | Ingeniero de Software Python/Django en Santiago, Chile",
      "meta.description": "Ingeniero de Software Backend y Full-Stack (Python, Django, PHP, React). APIs REST, ERPs y automatización RPA. Disponible en Santiago de Chile, sin patrocinio de visa.",
      "ui.menuOpen": "Abrir menú",
      "ui.menuClose": "Cerrar menú",
      "exp.ownAgency": "Agencia Propia",
      "exp.periodColmeia": "2025 – Presente | Remoto",
      "exp.periodBringel": "Mar 2025 – Abr 2026 | Manaos · Presencial",
      "tag.agency": "Agencia Digital",
      "proj.colmeiaBadge": "Mi Agencia Digital",
      "proj.colmeiaBtn": "Visitar Colmeia Agencia",
      "hl.colmeia1": "Sistemas y Plataformas Web",
      "hl.colmeia2": "Diseño de Alta Conversión",
      "hl.colmeia3": "Automatización y Rendimiento",
      "hl.sched1": "20+ Endpoints REST",
      "hl.sched2": "JWT y RBAC",
      "hl.perpetuo2": "Fallback y Health Checks",
      "hl.perpetuo3": "Arquitectura BYOK",
      "hl.logistics3": "Gestión de Estados",
      "badge.sched": "Django y Producción",
      "badge.logistics": "Logística y Seguimiento",
      "skills.cat1": "Backend y Lenguajes",
      "skills.cat3": "Bases de Datos",
      "skills.cat4": "DevOps e Infraestructura",
      "skills.cat5": "Automatización, Scraping e Ingeniería con IA",
      "pill.dom": "Manipulación del DOM",
      "pill.ui": "Componentes UI/UX",
      "pill.norm": "Normalización de Datos",
      "pill.query": "Optimización de Consultas",
      "contact.lblAgency": "Mi Agencia Digital:",
      "contact.lblEmail": "Email:",
      "form.phName": "Ej: María García",
      "form.phEmail": "maria@empresa.com",
      "form.phMsg": "Describe tu proyecto u oportunidad...",
      "form.feedback": "Abriendo tu aplicación de correo... Si no pasa nada, escribe a gabrielgadelha.dev@gmail.com.",
      "form.subject": "Contacto de {name} vía Portafolio",
      "footer.founder": "Fundador de",
      "footer.rights": "Todos los derechos reservados.",
      "about.certTitle": "Certificación",
      "about.certDesc": "SOC Analyst — IBSEC (vigente hasta 2028)",
      "exp.periodIB": "May 2026 – Actualidad | Remoto",
      "exp.periodSpaay": "Feb 2026 – Oct 2026 | Manaos · Híbrido",
      "exp.spaay4": "Mayor fiabilidad de las automatizaciones con reintentos, tiempos de espera, validaciones y gestión de excepciones; investigación de incidencias en producción con registros, APIs, SQL y trazas del navegador.",
      "exp.spaay5": "Optimización de procesos de backend y consultas a bases de datos, reduciendo <strong>hasta un 20 %</strong> los tiempos de procesamiento.",
      "badge.hydra": "Full-Stack y Finanzas",
      "hl.hydra1": "Cartera de ~R$ 2 M",
      "hl.hydra2": "5.000+ Mensajes/Mes",
      "hl.sched3": "Integración SISREG",
      "badge.perpetuo": "FastAPI y Orquestación de IA",
      "hl.perpetuo1": "5 Proveedores de IA",
      "badge.rpa": "Automatización y RPA",
      "proj.rpaTitle": "Automatizaciones RPA con Playwright",
      "proj.rpaDesc": "Más de 5 flujos RPA en Python y Playwright para extracción, validación y sincronización de datos mediante APIs REST, webhooks y tareas programadas, con reintentos, timeouts y gestión de excepciones.",
      "hl.rpa1": "−30 % Tiempo Manual",
      "hl.rpa2": "−40 % Tareas Repetitivas",
      "hl.rpa3": "Reintentos y Timeouts",
      "hl.logistics1": "Geolocalización",
      "hl.logistics2": "Visualización de Rutas",
      "hero.availability": "Disponible para trabajar en Chile · Sin necesidad de patrocinio de visa",
      "about.valLocation": "Manaos, Brasil → Santiago, Chile",
      "about.lblVisa": "Visa:",
      "about.valVisa": "Residencia Mercosur — sin patrocinio",
      "faq.q5": "¿Qué has entregado en producción?",
      "faq.a5": "Entre lo más destacado: <strong>Hydra OS</strong>, un ERP financiero que gestiona una cartera de ~R$ 2 millones y automatiza más de 5.000 mensajes al mes; <strong>SISUMS</strong>, un sistema corporativo con más de 20 endpoints REST en Django; y automatizaciones RPA con Python y Playwright que redujeron ~40 % las tareas repetitivas y hasta un 20 % los tiempos de procesamiento."
    }
  };

  const SUPPORTED_LANGS = ['pt', 'en', 'es'];
  const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };
  const STORAGE_KEY = 'gg-lang';
  let currentLang = 'pt';

  const t = (key) => (translations[currentLang] && translations[currentLang][key]) || translations.pt[key] || '';

  const langIndicator = document.getElementById('langIndicator');
  const langButtons = document.querySelectorAll('.lang-btn');
  const mobileToggle = document.getElementById('mobileToggle');

  function moveLangIndicator(btn) {
    if (!langIndicator || !btn) return;
    langIndicator.style.transform = `translateX(${btn.offsetLeft - langIndicator.offsetLeft}px)`;
  }

  function setLanguage(lang, { persist = true } = {}) {
    if (!translations[lang]) return;
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = HTML_LANG[lang];
    if (dict['meta.title']) document.title = dict['meta.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) metaDesc.setAttribute('content', dict['meta.description']);

    langButtons.forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
      if (active) moveLangIndicator(btn);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value) el.setAttribute('placeholder', value);
    });

    if (mobileToggle) {
      const open = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-label', t(open ? 'ui.menuClose' : 'ui.menuOpen'));
    }

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* storage unavailable */ }
    }
  }

  // Each language has its own static, indexable URL (/, /en/, /es/).
  // The switcher links navigate there; we only remember the choice so the
  // root URL can send returning visitors to their language (see <head>).
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      try { localStorage.setItem(STORAGE_KEY, btn.dataset.lang); } catch (_) { /* storage unavailable */ }
    });
  });

  const pageLang = (document.documentElement.lang || 'pt').slice(0, 2).toLowerCase();
  setLanguage(SUPPORTED_LANGS.includes(pageLang) ? pageLang : 'pt', { persist: false });

  // Keep the indicator aligned once web fonts / layout settle
  window.addEventListener('load', () => {
    moveLangIndicator(document.querySelector('.lang-btn.active'));
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ==========================================
  // 2. CV DROPDOWN TOGGLE
  // ==========================================
  const cvDropdownBtn = document.getElementById('cvDropdownBtn');
  const cvMenu = document.getElementById('cvMenu');

  if (cvDropdownBtn && cvMenu) {
    const setCvMenu = (open) => {
      cvMenu.classList.toggle('show', open);
      cvDropdownBtn.setAttribute('aria-expanded', String(open));
    };

    cvDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setCvMenu(!cvMenu.classList.contains('show'));
    });

    document.addEventListener('click', () => setCvMenu(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cvMenu.classList.contains('show')) {
        setCvMenu(false);
        cvDropdownBtn.focus();
      }
    });
  }

  // ==========================================
  // 3. MOBILE MENU & ACTIVE SECTION TRACKING
  // ==========================================
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    const icon = mobileToggle.querySelector('i');

    const setMenu = (open) => {
      navLinks.classList.toggle('active', open);
      document.body.classList.toggle('menu-open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileToggle.setAttribute('aria-label', t(open ? 'ui.menuClose' : 'ui.menuOpen'));
      if (icon) {
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-xmark', open);
      }
    };

    mobileToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
    navLinks.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenu(false);
        mobileToggle.focus();
      }
    });
  }

  const navLinkMap = new Map();
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    navLinkMap.set(link.getAttribute('href').slice(1), link);
  });

  if ('IntersectionObserver' in window && navLinkMap.size) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinkMap.forEach((link, id) => {
          const active = id === entry.target.id;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
  }

  // ==========================================
  // 4. PROJECT FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      const filterValue = btn.dataset.filter;
      projectCards.forEach(card => {
        const visible = filterValue === 'all' || card.dataset.category === filterValue;
        card.classList.toggle('hide', !visible);
      });
    });
  });

  // ==========================================
  // 5. FAQ ACCORDION TOGGLE
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  const setFaq = (item, open) => {
    item.classList.toggle('active', open);
    const btn = item.querySelector('.faq-question');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  };

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => setFaq(i, false));
      if (!isActive) setFaq(item, true);
    });
  });

  if (faqItems.length > 0) setFaq(faqItems[0], true);

  // ==========================================
  // 6. CONTACT FORM SUBMISSION HANDLER
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent(t('form.subject').replace('{name}', name));
      const body = encodeURIComponent(`${name} <${email}>\n\n${message}`);
      window.location.href = `mailto:gabrielgadelha.dev@gmail.com?subject=${subject}&body=${body}`;

      if (formFeedback) {
        formFeedback.style.color = 'var(--blue-hover)';
        formFeedback.textContent = t('form.feedback');
      }
    });
  }

});
