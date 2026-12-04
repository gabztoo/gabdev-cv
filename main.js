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
      'hero.description': 'De APIs REST em Django a sistemas corporativos em produção e soluções digitais na <strong>Colmeia Agência Digital</strong>, transformo requisitos complexos em softwares escaláveis e orientados a resultados.',
      'hero.btnConnect': 'Fale Comigo',
      'hero.btnProjects': 'Ver Projetos',
      'hero.btnCv': 'Baixar CV',
      'hero.b1': 'Endpoints REST',
      'hero.b2': 'Disparos WhatsApp/Mês',
      'hero.b3': 'Registros CSV',
      'hero.b4': 'Análise e Dev. Sistemas',
      'about.subtitle': '// QUEM SOU EU',
      'about.title': 'Resumo Profissional',
      'about.headline': 'Desenvolvedor Backend & Full-Stack',
      'about.p1': 'Sou desenvolvedor especializado no ecossistema <strong>Django e Python</strong> e fundador da <strong>Colmeia Agência Digital</strong>, com experiência prática na criação end-to-end de APIs REST escaláveis, plataformas web de alto desempenho e sistemas corporativos.',
      'about.p2': 'Possuo forte atuação em autenticação segura via <strong>JWT</strong>, permissões por papéis (RBAC), pipelines de CI/CD, testes automatizados e integração de inteligência artificial (LLMs) como aceleradores de desenvolvimento.',
      'about.eduTitle': 'Formação Acadêmica',
      'about.eduDesc': 'Análise e Desenvolvimento de Sistemas — FAMETRO (2026)',
      'about.langTitle': 'Idiomas',
      'about.langDesc': 'Português (Nativo) | Inglês (B1) | Espanhol (B1)',
      'about.statsTitle': 'Informações Rápidas',
      'about.lblAgency': 'Minha Agência:',
      'about.lblLocation': 'Localização:',
      'about.lblWork': 'Modalidade:',
      'about.valWork': 'Remoto & Relocação Internacional',
      'about.lblEmail': 'Email:',
      'about.lblPhone': 'Telefone:',
      'about.aiBox': 'Utiliza LLMs (Claude Code, OpenAI Codex) com revisão técnica para alta produtividade em código.',
      'exp.subtitle': '// CARREIRA & ATUAÇÃO',
      'exp.title': 'Experiência Profissional',
      'exp.jobColmeia': 'Fundador & Desenvolvedor Full-Stack',
      'exp.colmeia1': 'Fundador e líder técnico na <strong>Colmeia Agência Digital</strong>, desenvolvendo soluções web de alto desempenho, automações e sistemas corporativos sob medida para clientes.',
      'exp.colmeia2': 'Criação de landing pages modernas, plataformas web, otimização de performance/SEO, integrações de APIs REST e automação de processos.',
      'exp.job1': 'Desenvolvedor Django / Python',
      'exp.bringel1': 'Desenvolvimento end-to-end de um <strong>sistema corporativo de agendamentos em produção</strong>: levantamento de requisitos, modelagem de dados, REST API, frontend, automações e suporte.',
      'exp.bringel2': 'Construção e manutenção de <strong>20+ endpoints REST</strong> com Python, Django e DRF, utilizando serializers, viewsets, filtros e validações padronizadas.',
      'exp.bringel3': 'Implementação de <strong>autenticação JWT e permissões por papéis (RBAC)</strong> protegendo dados e operações.',
      'exp.bringel4': 'Desenvolvimento de interfaces com Angular, React e TypeScript para relatórios, dashboards e fluxos operacionais.',
      'exp.bringel5': 'Automação de ~2.500 notificações mensais via WhatsApp e criação de 6 relatórios operacionais e dashboards.',
      'exp.bringel6': 'Tratamento de 1.300+ registros CSV, auditoria de logs, Swagger/OpenAPI, Git e Azure DevOps.',
      'exp.contract': 'Contrato Temporário',
      'exp.job2': 'Desenvolvedor Full-Stack | Automação',
      'exp.spaay1': 'Desenvolvimento end-to-end em PHP para plataformas de restaurantes, logística e entregas com geolocalização e rastreamento em tempo real.',
      'exp.spaay2': 'Integração via APIs REST e webhooks com automações em Python e Playwright para extração e sincronização de dados.',
      'exp.spaay3': 'Investigação de incidentes entre backend, frontend e banco de dados, utilizando LLMs como aceleradores.',
      'exp.contractContractor': 'Prestação de Serviços',
      'exp.job3': 'Desenvolvedor Full-Stack (Hydra OS)',
      'exp.ib1': 'Desenvolvimento do <strong>Hydra OS</strong>, plataforma financeira modular com backend em PHP, frontend React/TypeScript e integração com Evolution API.',
      'exp.ib2': 'Containerização completa com Docker e deploy em ambientes Linux/Nginx.',
      'exp.ib3': 'Responsabilidade total sobre requisitos, arquitetura e evolução técnica assistida por LLM.',
      'projects.subtitle': '// PORTFÓLIO & CASES',
      'projects.title': 'Projetos & Soluções',
      'projects.all': 'Todos',
      'projects.catAgency': 'Agência',
      'projects.catDjango': 'Django & APIs',
      'projects.catFullstack': 'Full-Stack',
      'projects.catAutomation': 'Automação & IA',
      'proj.colmeiaTitle': 'Colmeia Agência Digital',
      'proj.colmeiaDesc': 'Agência digital fundada por Gabriel Gadelha, focada no desenvolvimento de sistemas web de alta performance, landing pages de alta conversão, automações e soluções digitais sob medida.',
      'proj.hydraDesc': 'Plataforma financeira modular de alta performance com backend PHP, interface dinâmica em React & TypeScript, containerizada via Docker e integrada à Evolution API.',
      'proj.schedTitle': 'Sistema Corporativo de Agendamentos',
      'proj.schedDesc': 'Plataforma em produção no Grupo Bringel com 20+ endpoints REST, autenticação JWT, tratamento de 1.300+ registros CSV e dashboards operacionais.',
      'proj.perpetuoDesc': 'Gateway de orquestração de LLMs desenvolvido com FastAPI, com roteamento inteligente de prompts, suporte a múltiplos provedores e arquitetura BYOK (Bring Your Own Key).',
      'proj.waTitle': 'Motor de Automação de Notificações',
      'proj.waDesc': 'Sistema assíncrono para disparo automático de aproximadamente 2.500 notificações mensais por WhatsApp com controle de falhas e logs de auditoria.',
      'proj.logisticsTitle': 'Plataforma de Logística & Tracking',
      'proj.logisticsDesc': 'Sistema para plataformas de entregas e restaurantes com otimização de rotas, geolocalização em tempo real e automações Python/Playwright.',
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
      'faq.q1': 'Você está disponível para trabalho remoto ou recolocação?',
      'faq.a1': 'Sim! Estou totalmente disponível para contratação em modalidade 100% remota para empresas no Brasil ou no exterior. Além disso, estou aberto a oportunidades de recolocação internacional por minha própria conta mediante oferta de trabalho formal.',
      'faq.q2': 'Qual é a sua principal stack técnica?',
      'faq.a2': 'Minha especialização central é o ecossistema <strong>Python / Django / FastAPI</strong> no backend e <strong>React / TypeScript / Angular</strong> no frontend, utilizando <strong>PostgreSQL / MySQL</strong> e <strong>Docker</strong> para infraestrutura. Também possuo experiência sólida em PHP.',
      'faq.q3': 'Como você utiliza Inteligência Artificial no seu dia a dia?',
      'faq.a3': 'Utilizo LLMs (Claude Code, OpenAI Codex, etc.) como aceleradores de engenharia para agilizar a prototipagem, criação de suítes de teste, refatoração e documentação, sempre realizando rigorosa revisão técnica de código e garantia de qualidade.',
      'faq.q4': 'Em quais idiomas você pode se comunicar?',
      'faq.a4': 'Sou falante nativo de Português e possuo nível intermediário funcional (B1) em Inglês e Espanhol, capacitado para leitura de documentações técnicas, escrita de código e comunicação profissional.',
      'contact.subtitle': '// VAMOS CONVERSAR',
      'contact.title': 'Pronto para construir soluções excepcionais?',
      'contact.desc': 'Seja para contratação remota, projeto freelance ou desenvolvimento através da <strong>Colmeia Agência Digital</strong>, entre em contato direto!',
      'form.name': 'Seu Nome',
      'form.email': 'Seu Email',
      'form.msg': 'Sua Mensagem',
      'form.btnSend': 'Enviar Mensagem',
      'footer.downloads': 'Baixar Currículo:',
      "meta.title": "Gabriel Gadelha | Desenvolvedor Django & Python | Colmeia Agência Digital",
      "meta.description": "Portfólio Profissional de Gabriel Gadelha da Silva - Desenvolvedor Django, Python, Full-Stack e Fundador da Colmeia Agência Digital. Especializado em APIs REST, automação e desenvolvimento de sistemas.",
      "ui.menuOpen": "Abrir menu",
      "ui.menuClose": "Fechar menu",
      "exp.ownAgency": "Agência Própria",
      "exp.periodColmeia": "2025 – Presente | Remoto",
      "exp.periodBringel": "Abr 2025 – Mai 2026 | Manaus, Brasil",
      "exp.periodRecent": "Mai 2026 – Presente | Remoto",
      "tag.geo": "Geolocalização",
      "tag.agency": "Agência Digital",
      "proj.colmeiaBadge": "Minha Agência Digital",
      "proj.colmeiaBtn": "Visitar Colmeia Agência",
      "hl.colmeia1": "Sistemas & Plataformas Web",
      "hl.colmeia2": "Design & Alta Conversão",
      "hl.colmeia3": "Automação & Performance",
      "hl.sched1": "20+ REST Endpoints",
      "hl.sched2": "Autenticação JWT",
      "hl.perpetuo2": "Roteamento Inteligente de LLMs",
      "hl.perpetuo3": "Arquitetura BYOK",
      "hl.wa1": "2.500+ Mensagens/Mês",
      "hl.wa2": "Agendamento de Tarefas",
      "hl.wa3": "Logs de Auditoria",
      "hl.logistics3": "Rastreamento em Tempo Real",
      "badge.sched": "Django & Produção",
      "badge.wa": "Automação & Mensageria",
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
      "footer.rights": "Todos os direitos reservados."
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
      'hero.description': 'From Django REST APIs to production corporate systems and digital solutions at <strong>Colmeia Agência Digital</strong>, I turn complex requirements into scalable, secure software.',
      'hero.btnConnect': "Let's Connect",
      'hero.btnProjects': 'See My Work',
      'hero.btnCv': 'Download CV',
      'hero.b1': 'REST Endpoints',
      'hero.b2': 'WhatsApp Messages/Mo',
      'hero.b3': 'CSV Records',
      'hero.b4': 'Systems Analysis & Dev',
      'about.subtitle': '// WHO I AM',
      'about.title': 'Professional Summary',
      'about.headline': 'Backend & Full-Stack Developer',
      'about.p1': 'I am a developer specializing in the <strong>Django and Python</strong> ecosystem and founder of <strong>Colmeia Agência Digital</strong>, with extensive experience in creating scalable REST APIs and web platforms.',
      'about.p2': 'I have strong expertise in secure authentication via <strong>JWT</strong>, role-based permissions (RBAC), CI/CD pipelines, automated testing, and LLM integration.',
      'about.eduTitle': 'Education',
      'about.eduDesc': 'Systems Analysis and Development — FAMETRO (2026)',
      'about.langTitle': 'Languages',
      'about.langDesc': 'Portuguese (Native) | English (B1) | Spanish (B1)',
      'about.statsTitle': 'Quick Info',
      'about.lblAgency': 'My Agency:',
      'about.lblLocation': 'Location:',
      'about.lblWork': 'Work Model:',
      'about.valWork': 'Remote & International Relocation',
      'about.lblEmail': 'Email:',
      'about.lblPhone': 'Phone:',
      'about.aiBox': 'Uses LLMs (Claude Code, OpenAI Codex) with technical code review for high productivity.',
      'exp.subtitle': '// CAREER & ROLES',
      'exp.title': 'Professional Experience',
      'exp.jobColmeia': 'Founder & Full-Stack Developer',
      'exp.colmeia1': 'Founder and technical lead at <strong>Colmeia Agência Digital</strong>, delivering high-performance web solutions, automations, and custom enterprise software.',
      'exp.colmeia2': 'Building modern landing pages, web platforms, SEO optimization, and API/system integrations.',
      'exp.job1': 'Django / Python Developer',
      'exp.bringel1': 'End-to-end development of a <strong>production corporate scheduling system</strong>: requirements gathering, data modeling, REST API, frontend, automations, and support.',
      'exp.bringel2': 'Building and maintaining <strong>20+ REST endpoints</strong> with Python, Django, and DRF, using serializers, viewsets, filters, and standardized error handling.',
      'exp.bringel3': 'Implementation of <strong>JWT authentication and role-based permissions (RBAC)</strong> protecting user operations and data.',
      'exp.bringel4': 'Frontend development with Angular, React, and TypeScript for records, dashboards, reports, and operational workflows.',
      'exp.bringel5': 'Automation of ~2,500 monthly WhatsApp notifications and creation of 6 operational dashboards.',
      'exp.bringel6': 'Import/validation of 1,300+ CSV records, audit logs, Swagger/OpenAPI, Git, and Azure DevOps.',
      'exp.contract': 'Temporary Contract',
      'exp.job2': 'Full-Stack Developer | Automation',
      'exp.spaay1': 'End-to-end PHP development for restaurant, logistics, and delivery platforms: geolocation, real-time tracking, and route optimization.',
      'exp.spaay2': 'REST API & webhook integrations, automations with Python and Playwright for data extraction and synchronization.',
      'exp.spaay3': 'Incident investigation between backend, frontend, and databases; LLM usage as engineering accelerators.',
      'exp.contractContractor': 'Independent Contractor',
      'exp.job3': 'Full-Stack Developer (Hydra OS)',
      'exp.ib1': 'Development of <strong>Hydra OS</strong>, modular financial platform with PHP backend, React/TypeScript frontend, and Evolution API integration.',
      'exp.ib2': 'Docker containerization, Linux/Nginx deployment.',
      'exp.ib3': 'Full responsibility for requirements, architecture, and product evolution with LLM-assisted code review.',
      'projects.subtitle': '// PORTFOLIO & CASES',
      'projects.title': 'Projects & Solutions',
      'projects.all': 'All',
      'projects.catAgency': 'Agency',
      'projects.catDjango': 'Django & APIs',
      'projects.catFullstack': 'Full-Stack',
      'projects.catAutomation': 'Automation & AI',
      'proj.colmeiaTitle': 'Colmeia Agência Digital',
      'proj.colmeiaDesc': 'Digital agency founded by Gabriel Gadelha, specializing in high-performance web systems, high-converting landing pages, automations, and custom digital software.',
      'proj.hydraDesc': 'Modular financial management platform with PHP backend, React & TypeScript frontend, Docker containerization, and Evolution API integration.',
      'proj.schedTitle': 'Corporate Scheduling System',
      'proj.schedDesc': 'Production system at Grupo Bringel with 20+ REST endpoints, JWT authentication, 1,300+ CSV record processing, and operational dashboards.',
      'proj.perpetuoDesc': 'LLM orchestration gateway built with FastAPI featuring smart prompt routing, multi-provider support, and BYOK (Bring Your Own Key) architecture.',
      'proj.waTitle': 'WhatsApp Automation Engine',
      'proj.waDesc': 'Asynchronous notification system dispatching ~2,500 monthly WhatsApp messages with error handling and audit logging.',
      'proj.logisticsTitle': 'Logistics & Real-Time Tracking Platform',
      'proj.logisticsDesc': 'Real-time tracking and route optimization platform for delivery & restaurant platforms using PHP & Playwright automation.',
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
      'faq.q1': 'Are you available for remote work or relocation?',
      'faq.a1': 'Yes! I am fully available for 100% remote roles worldwide. I am also open to international relocation at my own expense upon receiving a formal job offer.',
      'faq.q2': 'What is your primary tech stack?',
      'faq.a2': 'My core focus is <strong>Python / Django / FastAPI</strong> on the backend and <strong>React / TypeScript / Angular</strong> on the frontend, using <strong>PostgreSQL / MySQL</strong> and <strong>Docker</strong> for infrastructure. I also have solid experience in PHP.',
      'faq.q3': 'How do you utilize Artificial Intelligence in development?',
      'faq.a3': 'I leverage LLMs (Claude Code, OpenAI Codex) as engineering accelerators to speed up prototyping, test suite generation, refactoring, and docs—always maintaining strict technical code review and QA.',
      'faq.q4': 'Which languages do you speak?',
      'faq.a4': 'I am a native Portuguese speaker and have functional B1 intermediate proficiency in English and Spanish, suitable for technical docs, code writing, and workplace communication.',
      'contact.subtitle': "// LET'S TALK",
      'contact.title': 'Ready to build exceptional software together?',
      'contact.desc': 'Whether for remote hire, project consulting, or building digital software through <strong>Colmeia Agência Digital</strong>, reach out directly!',
      'form.name': 'Your Name',
      'form.email': 'Your Email',
      'form.msg': 'Your Message',
      'form.btnSend': 'Send Message',
      'footer.downloads': 'Download Resume:',
      "meta.title": "Gabriel Gadelha | Django & Python Developer | Colmeia Agência Digital",
      "meta.description": "Professional portfolio of Gabriel Gadelha da Silva - Django, Python and Full-Stack Developer, founder of Colmeia Agência Digital. Focused on REST APIs, automation and systems development.",
      "ui.menuOpen": "Open menu",
      "ui.menuClose": "Close menu",
      "exp.ownAgency": "Own Agency",
      "exp.periodColmeia": "2025 – Present | Remote",
      "exp.periodBringel": "Apr 2025 – May 2026 | Manaus, Brazil",
      "exp.periodRecent": "May 2026 – Present | Remote",
      "tag.geo": "Geolocation",
      "tag.agency": "Digital Agency",
      "proj.colmeiaBadge": "My Digital Agency",
      "proj.colmeiaBtn": "Visit Colmeia Agency",
      "hl.colmeia1": "Web Systems & Platforms",
      "hl.colmeia2": "High-Converting Design",
      "hl.colmeia3": "Automation & Performance",
      "hl.sched1": "20+ REST Endpoints",
      "hl.sched2": "JWT Authentication",
      "hl.perpetuo2": "Smart LLM Routing",
      "hl.perpetuo3": "BYOK Architecture",
      "hl.wa1": "2,500+ Messages/Month",
      "hl.wa2": "Task Scheduling",
      "hl.wa3": "Audit Logs",
      "hl.logistics3": "Real-Time Tracking",
      "badge.sched": "Django & Production",
      "badge.wa": "Automation & Messaging",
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
      "footer.rights": "All rights reserved."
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
      'hero.description': 'Desde APIs REST en Django hasta sistemas corporativos en producción y soluciones digitales en <strong>Colmeia Agência Digital</strong>, transformo requisitos complejos en software escalable y enfocado en resultados.',
      'hero.btnConnect': 'Contacto',
      'hero.btnProjects': 'Ver Proyectos',
      'hero.btnCv': 'Descargar CV',
      'hero.b1': 'Endpoints REST',
      'hero.b2': 'Envíos WhatsApp/Mes',
      'hero.b3': 'Registros CSV',
      'hero.b4': 'Análisis y Dev. Sistemas',
      'about.subtitle': '// QUIÉN SOY',
      'about.title': 'Resumen Profesional',
      'about.headline': 'Desarrollador Backend & Full-Stack',
      'about.p1': 'Desarrollador especializado en el ecosistema <strong>Django y Python</strong> y fundador de <strong>Colmeia Agência Digital</strong>, con experiencia en el desarrollo end-to-end de APIs REST y plataformas web.',
      'about.p2': 'Competente en Django REST Framework, autenticación <strong>JWT</strong>, permisos basados en roles, modelado de bases de datos relacionales, CI/CD y uso de LLM como acelerador de ingeniería.',
      'about.eduTitle': 'Educación',
      'about.eduDesc': 'Tecnólogo en Análisis y Desarrollo de Sistemas — FAMETRO (2026)',
      'about.langTitle': 'Idiomas',
      'about.langDesc': 'Portugués (Nativo) | Inglés (B1) | Español (B1)',
      'about.statsTitle': 'Información Rápida',
      'about.lblAgency': 'Mi Agencia:',
      'about.lblLocation': 'Ubicación:',
      'about.lblWork': 'Modalidad:',
      'about.valWork': 'Remoto & Reubicación Internacional',
      'about.lblEmail': 'Email:',
      'about.lblPhone': 'Teléfono:',
      'about.aiBox': 'Utiliza LLMs (Claude Code, OpenAI Codex) con revisión técnica para alta productividad en código.',
      'exp.subtitle': '// CARRERA & EXPERIENCIA',
      'exp.title': 'Experiencia Profesional',
      'exp.jobColmeia': 'Fundador & Desarrollador Full-Stack',
      'exp.colmeia1': 'Fundador y líder técnico en <strong>Colmeia Agência Digital</strong>, desarrollando soluciones web de alto rendimiento, automatizaciones y sistemas empresariales a medida.',
      'exp.colmeia2': 'Creación de landing pages modernas, plataformas web, optimización SEO e integración de APIs y sistemas.',
      'exp.job1': 'Desarrollador Django / Python',
      'exp.bringel1': 'Desarrollo end-to-end de un <strong>sistema corporativo de citas en producción</strong>: requisitos, modelado de datos, API REST, frontend, automatizaciones y soporte.',
      'exp.bringel2': '20+ endpoints REST con Python, Django y DRF: serializers, viewsets, filtros, paginación y manejo de errores estandarizado.',
      'exp.bringel3': 'Implementación de <strong>autenticación JWT y permisos basados en roles</strong>.',
      'exp.bringel4': 'Interfaces con Angular, React y TypeScript para registros, dashboards e informes.',
      'exp.bringel5': '2.500+ notificaciones WhatsApp/mes automatizadas y 6 informes operativos.',
      'exp.bringel6': '1.300+ registros CSV importados y validados, Swagger/OpenAPI, Git y Azure DevOps.',
      'exp.contract': 'Contrato Temporal',
      'exp.job2': 'Desarrollador Full-Stack | Automatización',
      'exp.spaay1': 'Desarrollo end-to-end en PHP para plataformas de restauración, logística y entregas: geolocalización y seguimiento en tiempo real.',
      'exp.spaay2': 'Integración mediante APIs REST y webhooks, automatizaciones con Python y Playwright.',
      'exp.spaay3': 'Investigación de incidencias entre backend, frontend y bases de datos con LLMs.',
      'exp.contractContractor': 'Prestación de Servicios',
      'exp.job3': 'Desarrollador Full-Stack (Hydra OS)',
      'exp.ib1': 'Desarrollo de <strong>Hydra OS</strong>, plataforma financiera modular con backend PHP, frontend React/TypeScript e integración Evolution API.',
      'exp.ib2': 'Containerización con Docker, despliegue Linux/Nginx.',
      'exp.ib3': 'Responsabilidad sobre requisitos, arquitectura y evolución del producto con revisión por LLM.',
      'projects.subtitle': '// PORTAFOLIO & CASOS',
      'projects.title': 'Proyectos & Soluciones',
      'projects.all': 'Todos',
      'projects.catAgency': 'Agencia',
      'projects.catDjango': 'Django & APIs',
      'projects.catFullstack': 'Full-Stack',
      'projects.catAutomation': 'Automatización & IA',
      'proj.colmeiaTitle': 'Colmeia Agência Digital',
      'proj.colmeiaDesc': 'Agencia digital fundada por Gabriel Gadelha, enfocada en el desarrollo de sistemas web de alto rendimiento, landing pages de alta conversión, automatizaciones y soluciones digitales a medida.',
      'proj.hydraDesc': 'Plataforma financiera modular con backend PHP, frontend React/TypeScript, contenedorizada con Docker e integrada con Evolution API.',
      'proj.schedTitle': 'Sistema Corporativo de Citas',
      'proj.schedDesc': 'Sistema en producción con 20+ endpoints REST, autenticación JWT, importación de 1.300+ registros CSV y dashboards.',
      'proj.perpetuoDesc': 'Gateway de orquestación de LLMs desarrollado con FastAPI, con enrutamiento inteligente de prompts, soporte multiproveedor y arquitectura BYOK (Bring Your Own Key).',
      'proj.waTitle': 'Motor de Automatización WhatsApp',
      'proj.waDesc': 'Sistema asíncrono para 2.500+ notificaciones mensuales por WhatsApp con control de fallos.',
      'proj.logisticsTitle': 'Plataforma de Logística & Seguimiento',
      'proj.logisticsDesc': 'Sistema de seguimiento en tiempo real y optimización de rutas con PHP y Playwright.',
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
      'faq.q1': '¿Estás disponible para trabajo remoto o reubicación?',
      'faq.a1': '¡Sí! Disponible para trabajo remoto e internacional. Reubicación internacional por cuenta propia mediante oferta laboral.',
      'faq.q2': '¿Cuál es tu principal stack técnico?',
      'faq.a2': 'Python / Django / FastAPI en backend, React / TypeScript / Angular en frontend, PostgreSQL / MySQL y Docker.',
      'faq.q3': '¿Cómo utilizas la Inteligencia Artificial?',
      'faq.a3': 'Uso LLMs (Claude Code, OpenAI Codex) como aceleradores de ingeniería con estricta revisión técnica de código.',
      'faq.q4': '¿Qué idiomas hablas?',
      'faq.a4': 'Portugués (Nativo), Inglés (B1) y Español (B1) para comunicación profesional y lectura técnica.',
      'contact.subtitle': '// HABLEMOS',
      'contact.title': '¿Listo para construir software excepcional?',
      'contact.desc': '¡Contáctame directamente para contratación remota, proyectos o mediante <strong>Colmeia Agência Digital</strong>!',
      'form.name': 'Tu Nombre',
      'form.email': 'Tu Email',
      'form.msg': 'Tu Mensaje',
      'form.btnSend': 'Enviar Mensaje',
      'footer.downloads': 'Descargar CV:',
      "meta.title": "Gabriel Gadelha | Desarrollador Django & Python | Colmeia Agência Digital",
      "meta.description": "Portafolio profesional de Gabriel Gadelha da Silva - Desarrollador Django, Python y Full-Stack, fundador de Colmeia Agência Digital. Especializado en APIs REST, automatización y desarrollo de sistemas.",
      "ui.menuOpen": "Abrir menú",
      "ui.menuClose": "Cerrar menú",
      "exp.ownAgency": "Agencia Propia",
      "exp.periodColmeia": "2025 – Presente | Remoto",
      "exp.periodBringel": "Abr 2025 – May 2026 | Manaus, Brasil",
      "exp.periodRecent": "May 2026 – Presente | Remoto",
      "tag.geo": "Geolocalización",
      "tag.agency": "Agencia Digital",
      "proj.colmeiaBadge": "Mi Agencia Digital",
      "proj.colmeiaBtn": "Visitar Colmeia Agencia",
      "hl.colmeia1": "Sistemas y Plataformas Web",
      "hl.colmeia2": "Diseño de Alta Conversión",
      "hl.colmeia3": "Automatización y Rendimiento",
      "hl.sched1": "20+ Endpoints REST",
      "hl.sched2": "Autenticación JWT",
      "hl.perpetuo2": "Enrutamiento Inteligente de LLMs",
      "hl.perpetuo3": "Arquitectura BYOK",
      "hl.wa1": "2.500+ Mensajes/Mes",
      "hl.wa2": "Programación de Tareas",
      "hl.wa3": "Logs de Auditoría",
      "hl.logistics3": "Seguimiento en Tiempo Real",
      "badge.sched": "Django y Producción",
      "badge.wa": "Automatización y Mensajería",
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
      "footer.rights": "Todos los derechos reservados."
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

  function detectLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) { /* storage unavailable */ }
    const browser = (navigator.languages || [navigator.language || 'pt'])
      .map(l => (l || '').slice(0, 2).toLowerCase())
      .find(l => SUPPORTED_LANGS.includes(l));
    return browser || 'pt';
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
      btn.setAttribute('aria-pressed', String(active));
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

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  setLanguage(detectLanguage(), { persist: false });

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
