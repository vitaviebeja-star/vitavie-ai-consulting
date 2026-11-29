/**
 * Словарь переводов для трёх языковых версий сайта:
 * RU (русский), FR (французский), EN (английский).
 * Ключи полностью соответствуют атрибутам data-key в index.html.
 */
const translations = {
    ru: {
        "tagline": "Виктория Данилко Шелли · эксперт по внедрению ИИ",
        "hero-title": "ИИ-решения для бизнеса и консалтинга: от диагностики до внедрения",
        "hero-subtitle": "Нахожу процессы с измеримым эффектом, собираю стратегию, запускаю пилот и обучаю команду работать по понятному регламенту.",
        "cta-main": "Получить план автоматизации",
        "cta-hint": "Бесплатная 30-минутная сессия. Разберем 2–3 ваших процесса.",
        "badge-1": "[✓] Безопасность Enterprise-уровня (NDA)",
        "badge-2": "[✓] RAG-поиск по вашим документам",
        "badge-3": "[✓] Окупаемость с первых проектов",
        "widget-text": "Диагностика → Стратегия → ИИ-решение → Внедрение",
        "value-title": "Где ваш бизнес теряет время и ресурсы прямо сейчас",
        "value-subtitle": "Рутинные операции перегружают ведущих специалистов и сжигают прибыль. ИИ берет на себя черновую работу, возвращая фокус на стратегию.",
        "card1-title": "Аналитика и документация",
        "card1-problem": "Проблема: Дни и ночи уходят на вычитку сотен страниц регламентов, законодательства, отчетов и транскриптов.",
        "card1-solution": "Решение: Приватный RAG-ассистент анализирует базы знаний за секунды, структурирует выводы и готовит драфты отчетов институционального качества.",
        "card1-result": "Результат: готовый документ за 1 рабочий день.",
        "card1-btn": "Разобрать процесс →",
        "card2-title": "Тендеры и предложения",
        "card2-problem": "Проблема: Долгая подготовка коммерческих и методологических предложений снижает конверсию и затягивает сделки.",
        "card2-solution": "Решение: Автоматическая генерация кастомизированных предложений на основе профиля клиента, прецедентов и ваших кейсов.",
        "card2-result": "Результат: Сборка детального предложения за 30 минут.",
        "card2-btn": "Ускорить подготовку →",
        "card3-title": "Мониторинг и Контент",
        "card3-problem": "Проблема: Сложно отслеживать активность конкурентов и изменения рынка в реальном времени, контент в соцсетях создается хаотично.",
        "card3-solution": "Решение: Создание интеллектуальных «радаров», которые мониторят рынок, анализируют конкурентов и систематизируют контент для ваших соцсетей.",
        "card3-result": "Результат: Полный контроль над рынком и системный контент-план.",
        "card3-btn": "Настроить систему →",
        "exp-tagline": "Архитектура • Безопасность • Автономия",
        "exp-title": "Системный интегратор ИИ: от аудита до автономной инфраструктуры",
        "about-text": "Разберём, где ИИ даст результат именно в ваших задачах. Начнём с диагностики процесса, определим приоритеты и соберём реалистичный план: что внедрять, в каком порядке и по каким метрикам оценивать эффект.",
        "skill1-title": "Аудит процессов и ROI",
        "skill1-desc": "Декомпозиция цепочек создания ценности. Поиск «бутылочных горлышек» и расчет экономического эффекта до старта разработки.",
        "skill1-btn": "Заказать аудит процесса →",
        "skill2-title": "Персональные RAG-системы",
        "skill2-desc": "Создание закрытых ассистентов на базе Claude, GPT и Gemini, обученных на ваших PDF и Notion. Строгая точность с цитированием.",
        "skill2-btn": "Собрать RAG-систему →",
        "skill3-title": "No-code автоматизация",
        "skill3-desc": "Связка ИИ-моделей с рабочей средой компании: amoCRM, Telegram, WhatsApp, Google Workspace через Make и n8n.",
        "skill3-btn": "Настроить автоматизацию →",
        "skill4-title": "Конфиденциальность",
        "skill4-desc": "Интеграция по европейским протоколам (EU AI Act, NDA). Обучаю вашу команду управлять системой самостоятельно.",
        "skill4-btn": "Обсудить внедрение →",
        "mkt-tagline": "Дополнительно • Контент, маркетинг и упаковка",
        "mkt-title": "ИИ-маркетинг, контент-продакшен и упаковка для инвесторов",
        "mkt1-title": "Автоведение соцсетей, кросспостинг и воронки",
        "mkt1-desc": "Единая система генерации, адаптации и автопубликации контента под LinkedIn, Telegram, Instagram и прогревающие маркетинговые воронки.",
        "mkt1-btn": "Настроить контент-воронку →",
        "mkt2-title": "Цифровые фото-аватары",
        "mkt2-desc": "Создание персональных фото-аватаров и брендовых визуалов для публикаций, презентаций и рекламы без студийных съёмок.",
        "mkt2-btn": "Заказать фото-аватары →",
        "mkt3-title": "AI-видеовизитки и ролики",
        "mkt3-desc": "Создание экспертных видеовизиток, коротких роликов и мультиязычной адаптации (RU / FR / EN) для личного бренда.",
        "mkt3-btn": "Обсудить видеовизитку →",
        "mkt4-title": "Питчи и презентации для инвесторов",
        "mkt4-desc": "Комплексная упаковка проектов для представления инвесторам и партнёрам: бизнес-планы, питч-деки, видеопрезентации и адаптация на разные языки (RU / FR / EN).",
        "mkt4-btn": "Подготовить питч-дек →",
        "proc-title": "Понятный путь к результату: 3 шага к автономности",
        "step1-title": "Экспресс-диагностика",
        "step1-desc": "Анализируем процессы, определяем приоритетные зоны для автоматизации и фиксируем ожидаемый ROI.",
        "step2-title": "Сборка экосистемы",
        "step2-desc": "Настраиваем изолированные базы знаний, системные промпты и сценарии интеграции. Тестируем на реальных кейсах.",
        "step3-title": "Передача контроля",
        "step3-desc": "Проводим практическую сессию, передаем документацию и шаблоны. Система готова к работе без поддержки.",
        "proc-btn": "Запросить диагностику проекта",
        "faq-tagline": "FAQ • Вопросы и ответы",
        "faq-title": "Частые вопросы о внедрении ИИ",
        "faq1-q": "Как обеспечивается конфиденциальность данных и соблюдение NDA?",
        "faq1-a": "Мы выстраиваем закрытый цифровой контур с изолированными базами знаний и запретом на обучение публичных моделей на ваших данных. Работа ведётся в соответствии с NDA и стандартами EU AI Act.",
        "faq2-q": "С чего начинается работа и как быстро виден первый результат?",
        "faq2-a": "Мы идём по маршруту «Диагностика → Стратегия → ИИ-решение → Внедрение». Начинаем с 30-минутной диагностической сессии по 2–3 процессам, затем собираем и тестируем пилот на ваших реальных задачах.",
        "faq3-q": "Как исключаются «фантазии» нейросетей при работе с отчётами?",
        "faq3-a": "Для работы с документацией настраиваются персональные RAG-системы на базе ваших PDF, регламентов и Notion. ИИ формирует выводы строго по загруженным источникам с точным цитированием.",
        "faq4-q": "Сможет ли команда работать с системой самостоятельно после запуска?",
        "faq4-a": "Да. Мы передаём готовые шаблоны, понятный регламент и документацию, а также проводим практическое обучение команды, чтобы система работала автономно без постоянной внешней поддержки.",
        "offer-title": "Определите потенциал автоматизации вашего бизнеса за 30 минут",
        "offer-desc": "Бесплатная стратегическая сессия для владельцев бизнеса и независимых консультантов. Разберем вашу операционку и сформируем дорожную карту внедрения ИИ.",
        "benefit-1": "✓ Перечень процессов для передачи ИИ",
        "benefit-2": "✓ Схема безопасной связки инструментов",
        "benefit-3": "✓ Оценка экономии времени и бюджета",
        "btn-submit": "Забронировать 30-минутную сессию",
        "form-footer": "🔒 Гарантирую полную конфиденциальность обсуждаемой информации.",
        "footer-copy": "© 2026 Виктория Данилко Шелли — Эксперт по внедрению ИИ",
        "footer-privacy": "Конфиденциальность и NDA",
        "modal-title": "Политика конфиденциальности и NDA",
        "modal-text-1": "Данный сайт носит информационный характер, не использует рекламные трекеры и не собирает персональные данные посетителей в фоновом режиме.",
        "modal-text-2": "Любая информация о ваших бизнес-процессах, документах и задачах, переданная в ходе диагностической сессии или переписки, защищена режимом строгой конфиденциальности (NDA) и стандартами GDPR / EU AI Act. Юридические реквизиты и договор предоставляются по запросу перед стартом работ.",
        "modal-close": "Понятно"
    },
    fr: {
        "tagline": "Viktoria Danilko Chelly · Stratégie & Intégration IA",
        "hero-title": "Solutions IA pour les entreprises et les experts : du diagnostic au déploiement",
        "hero-subtitle": "J'identifie les processus à fort impact, je définis la stratégie, je lance un pilote et je forme vos équipes à travailler dans un cadre clair.",
        "cta-main": "Obtenir mon plan d'automatisation",
        "cta-hint": "Session gratuite de 30 min. Analyse de 2-3 de vos processus.",
        "badge-1": "[✓] Sécurité niveau Entreprise (NDA)",
        "badge-2": "[✓] Recherche RAG dans vos documents",
        "badge-3": "[✓] Rentabilité dès les premiers projets",
        "widget-text": "Diagnostic → Stratégie → Solution IA → Déploiement",
        "value-title": "Où votre entreprise perd du temps et des ressources actuellement",
        "value-subtitle": "Les opérations routinières surchargent vos experts et brûlent vos marges. L'IA prend en charge le travail ingrat pour vous redonner un focus stratégique.",
        "card1-title": "Analyse et Documentation",
        "card1-problem": "Problème : Des jours et des nuits à relire des centaines de pages de règlements, lois, rapports et transcriptions.",
        "card1-solution": "Solution : Un assistant RAG privé analyse vos bases de connaissances en quelques secondes et prépare des drafts de rapports de qualité institutionnelle.",
        "card1-result": "Résultat : Document finalisé en 1 jour ouvré.",
        "card1-btn": "Analyser ce processus →",
        "card2-title": "Appels d'offres et Propositions",
        "card2-problem": "Problème : La longue préparation des offres commerciales et méthodologiques réduit la conversion et retarde les contrats.",
        "card2-solution": "Solution : Génération automatique de propositions personnalisées basées sur le profil client, vos précédents et vos cas d'usage.",
        "card2-result": "Résultat : Proposition détaillée montée en 30 minutes.",
        "card2-btn": "Accélérer mes offres →",
        "card3-title": "Veille et Contenu",
        "card3-problem": "Problème : Difficile de suivre l'activité des concurrents et les évolutions du marché en temps réel, tandis que le contenu social est produit sans méthode.",
        "card3-solution": "Solution : Mise en place de radars intelligents qui surveillent le marché, analysent la concurrence et structurent votre calendrier éditorial.",
        "card3-result": "Résultat : Maîtrise du marché et plan de contenu structuré.",
        "card3-btn": "Structurer ma veille →",
        "exp-tagline": "Architecture • Sécurité • Autonomie",
        "exp-title": "Intégrateur Systémique d'IA : de l'audit à l'infrastructure autonome",
        "about-text": "Identifions ensemble où l'IA apportera un résultat concret à vos enjeux. Nous commençons par un diagnostic du processus, définissons les priorités et bâtissons un plan réaliste : quoi déployer, dans quel ordre et selon quels indicateurs.",
        "skill1-title": "Audit de processus et ROI",
        "skill1-desc": "Décomposition des chaînes de valeur. Identification des goulots d'étranglement et calcul de l'effet économique avant le développement.",
        "skill1-btn": "Demander un audit →",
        "skill2-title": "Systèmes RAG Personnalisés",
        "skill2-desc": "Création d'assistants privés basés sur Claude, GPT et Gemini, entraînés sur vos PDF et Notion. Précision factuelle avec citations.",
        "skill2-btn": "Déployer un assistant RAG →",
        "skill3-title": "Automatisation No-code",
        "skill3-desc": "Liaison des modèles d'IA avec l'environnement de travail : CRM, Telegram, WhatsApp, Google Workspace via Make et n8n.",
        "skill3-btn": "Automatiser mes flux →",
        "skill4-title": "Confidentialité",
        "skill4-desc": "Intégration selon les protocoles européens (EU AI Act, NDA). Je forme votre équipe à gérer le système en autonomie.",
        "skill4-btn": "Discuter de mon projet →",
        "mkt-tagline": "En complément • Contenu, marketing et levée de fonds",
        "mkt-title": "Marketing IA, production de contenu et supports investisseurs",
        "mkt1-title": "Réseaux sociaux, cross-posting & tunnels marketing",
        "mkt1-desc": "Système unifié de création, d'adaptation et de publication automatique sur LinkedIn, Telegram, Instagram et tunnels marketing automatisés.",
        "mkt1-btn": "Lancer mon tunnel contenu →",
        "mkt2-title": "Avatars photo numériques",
        "mkt2-desc": "Création d'avatars photo professionnels et de visuels de marque pour vos publications et présentations sans séance studio.",
        "mkt2-btn": "Créer mes avatars →",
        "mkt3-title": "Cartes de visite vidéo IA & formats courts",
        "mkt3-desc": "Production de vidéos de présentation, formats courts et adaptation multilingue (RU / FR / EN) pour votre marque personnelle.",
        "mkt3-btn": "Discuter d'une vidéo IA →",
        "mkt4-title": "Pitchs et présentations pour investisseurs",
        "mkt4-desc": "Structuration complète de projets pour investisseurs et partenaires : business plans, pitch decks, présentations vidéo et déclinaisons multilingues (RU / FR / EN).",
        "mkt4-btn": "Préparer mon pitch deck →",
        "proc-title": "Un chemin clair vers le résultat : 3 étapes vers l'autonomie",
        "step1-title": "Diagnostic Express",
        "step1-desc": "Analyse des processus, définition des zones prioritaires d'automatisation et fixation du ROI attendu.",
        "step2-title": "Montage de l'écosystème",
        "step2-desc": "Configuration des bases de connaissances isolées, prompts systémiques et scénarios d'intégration. Tests sur cas réels.",
        "step3-title": "Transfert de contrôle",
        "step3-desc": "Session pratique, remise de la documentation et des templates. Votre système est prêt sans support externe.",
        "proc-btn": "Demander un diagnostic",
        "faq-tagline": "FAQ • Questions fréquentes",
        "faq-title": "Questions fréquentes sur le déploiement d'IA",
        "faq1-q": "Comment la confidentialité des données et le NDA sont-ils garantis ?",
        "faq1-a": "Nous déployons un périmètre numérique fermé avec des bases de connaissances isolées et sans entraînement des modèles publics sur vos données, dans le respect du NDA et de l'EU AI Act.",
        "faq2-q": "Par où commence le déploiement et sous quel délai voit-on un pilote ?",
        "faq2-a": "Nous suivons le parcours « Diagnostic → Stratégie → Solution IA → Déploiement ». Tout commence par une session diagnostic de 30 minutes sur 2 à 3 processus, suivie d'un pilote testé sur vos cas réels.",
        "faq3-q": "Comment éviter les hallucinations de l'IA dans les rapports ?",
        "faq3-a": "Des systèmes RAG dédiés s'appuient exclusivement sur vos PDF, règlements et espaces Notion. L'IA produit des réponses sourcées et vérifiables.",
        "faq4-q": "L'équipe peut-elle gérer le système en autonomie après la mise en place ?",
        "faq4-a": "Oui. Nous livrons les modèles, les procédures claires et la documentation, accompagnés d'une formation pratique pour une autonomie complète.",
        "offer-title": "Déterminez le potentiel d'automatisation de votre business en 30 min",
        "offer-desc": "Session stratégique gratuite pour chefs d'entreprise et consultants indépendants. Analyse de votre opérationnel et création d'une roadmap d'implémentation.",
        "benefit-1": "✓ Liste des processus transférables à l'IA",
        "benefit-2": "✓ Schéma de liaison sécurisée des outils",
        "benefit-3": "✓ Estimation gain de temps et budget",
        "btn-submit": "Réserver une session de 30 minutes",
        "form-footer": "🔒 Je garantis la confidentialité totale des informations discutées.",
        "footer-copy": "© 2026 Viktoria Danilko Chelly — Stratégie & Intégration IA",
        "footer-privacy": "Confidentialité & NDA",
        "modal-title": "Politique de confidentialité & NDA",
        "modal-text-1": "Ce site est purement informatif, n'utilise aucun traceur publicitaire et ne collecte pas de données personnelles en arrière-plan.",
        "modal-text-2": "Toutes les informations relatives à vos processus, documents et projets partagées lors d'une session diagnostic ou par message sont strictement couvertes par un accord de confidentialité (NDA) et conformes au RGPD et à l'EU AI Act. Les mentions légales complètes et le contrat sont transmis avant le démarrage de toute mission.",
        "modal-close": "Fermer"
    },
    en: {
        "tagline": "Viktoria Danilko Chelly · AI Implementation Expert",
        "hero-title": "AI Solutions for Business and Consulting: From Diagnostics to Deployment",
        "hero-subtitle": "I identify processes with measurable impact, build the strategy, launch a pilot, and train your team to work under a clear framework.",
        "cta-main": "Get my automation plan",
        "cta-hint": "Free 30-minute session. We'll analyze 2-3 of your processes.",
        "badge-1": "[✓] Enterprise-grade Security (NDA)",
        "badge-2": "[✓] RAG-search across your documents",
        "badge-3": "[✓] ROI from the first projects",
        "widget-text": "Diagnostics → Strategy → AI Solution → Deployment",
        "value-title": "Where your business is losing time and resources right now",
        "value-subtitle": "Routine operations overload top specialists and burn profits. AI takes over the grunt work, returning focus to strategy.",
        "card1-title": "Analytics and Documentation",
        "card1-problem": "Problem: Days and nights are spent reviewing hundreds of pages of regulations, laws, reports, and transcripts.",
        "card1-solution": "Solution: A private RAG assistant analyzes knowledge bases in seconds, structures findings, and prepares institutional-grade report drafts.",
        "card1-result": "Result: Ready document in 1 business day.",
        "card1-btn": "Analyze this workflow →",
        "card2-title": "Tenders and Proposals",
        "card2-problem": "Problem: Long preparation of commercial and methodological proposals reduces conversion and slows down deals.",
        "card2-solution": "Solution: Automatic generation of customized proposals based on client profile, precedents, and your cases.",
        "card2-result": "Result: Detailed proposal assembled in 30 minutes.",
        "card2-btn": "Speed up proposals →",
        "card3-title": "Monitoring and Content",
        "card3-problem": "Problem: Tracking competitor activity and market shifts in real time is difficult, while social content is produced ad hoc.",
        "card3-solution": "Solution: Intelligent market radars that track competitors, surface insights, and structure your content pipeline.",
        "card3-result": "Result: Full market visibility and a structured content plan.",
        "card3-btn": "Set up market radar →",
        "exp-tagline": "Architecture • Security • Autonomy",
        "exp-title": "Systemic AI Integrator: from audit to autonomous infrastructure",
        "about-text": "Let’s identify where AI will deliver tangible results for your specific tasks. We start with process diagnostics, set priorities, and build a realistic roadmap: what to implement, in what order, and which metrics to track.",
        "skill1-title": "Process Audit and ROI",
        "skill1-desc": "Decomposition of value chains. Identification of bottlenecks and calculation of economic effect before development starts.",
        "skill1-btn": "Request process audit →",
        "skill2-title": "Personalized RAG Systems",
        "skill2-desc": "Creating private assistants based on Claude, GPT, and Gemini, trained on your PDFs and Notion. Strict accuracy with citations.",
        "skill2-btn": "Build a RAG system →",
        "skill3-title": "No-code Automation",
        "skill3-desc": "Linking AI models to company environment: CRM, Telegram, WhatsApp, Google Workspace via Make and n8n.",
        "skill3-btn": "Automate workflows →",
        "skill4-title": "Confidentiality",
        "skill4-desc": "Integration according to European protocols (EU AI Act, NDA). I train your team to manage the system independently.",
        "skill4-btn": "Discuss implementation →",
        "mkt-tagline": "Additional Services • Content, Growth & Investor Readiness",
        "mkt-title": "AI Marketing, Content Production & Investor Packaging",
        "mkt1-title": "Automated Social Media, Cross-Posting & Funnels",
        "mkt1-desc": "Unified workflow for generating, adapting, and auto-publishing content across LinkedIn, Telegram, Instagram, and automated marketing funnels.",
        "mkt1-btn": "Build content funnel →",
        "mkt2-title": "Digital Photo Avatars",
        "mkt2-desc": "Custom AI photo avatars and branded visuals for social posts, decks, and campaigns without studio photoshoots.",
        "mkt2-btn": "Order photo avatars →",
        "mkt3-title": "AI Video Business Cards & Clips",
        "mkt3-desc": "Creation of expert video introductions, short-form clips, and multilingual adaptation (RU / FR / EN) for personal branding.",
        "mkt3-btn": "Discuss video card →",
        "mkt4-title": "Investor Pitch Decks & Multi-Format Presentations",
        "mkt4-desc": "End-to-end project packaging for investors and partners: business plans, pitch decks, video pitches, and multilingual adaptation (RU / FR / EN).",
        "mkt4-btn": "Prepare pitch deck →",
        "proc-title": "A clear path to the result: 3 steps to autonomy",
        "step1-title": "Express Diagnostics",
        "step1-desc": "Analyze processes, determine priority areas for automation, and fix expected ROI.",
        "step2-title": "Ecosystem Build",
        "step2-desc": "Set up isolated knowledge bases, system prompts, and integration scenarios. Test on real cases.",
        "step3-title": "Handover and Training",
        "step3-desc": "Practical session, delivery of documentation and templates. System ready without external support.",
        "proc-btn": "Request project diagnostics",
        "faq-tagline": "FAQ • Questions & Answers",
        "faq-title": "Frequently Asked Questions on AI Implementation",
        "faq1-q": "How do you ensure data confidentiality and NDA compliance?",
        "faq1-a": "We build a closed digital perimeter with isolated knowledge bases and zero public model training on your data, aligned with NDA terms and EU AI Act standards.",
        "faq2-q": "How does an engagement start and how fast is the pilot launched?",
        "faq2-a": "We follow a clear path: Diagnostics → Strategy → AI Solution → Deployment. We start with a 30-minute diagnostic session on 2–3 processes, then build and test a pilot on your real tasks.",
        "faq3-q": "How do you prevent AI hallucinations when working with reports?",
        "faq3-a": "Dedicated RAG systems are grounded strictly in your PDFs, guidelines, and Notion bases so outputs rely on verified sources with accurate citations.",
        "faq4-q": "Can our team manage the system independently after handover?",
        "faq4-a": "Yes. We hand over ready-to-use templates, clear operating guidelines, and documentation, plus hands-on team training for full autonomy.",
        "offer-title": "Determine your business automation potential in 30 min",
        "offer-desc": "Free strategic session for business owners and independent consultants. We'll analyze your operations and create an AI implementation roadmap.",
        "benefit-1": "✓ List of processes transferable to AI",
        "benefit-2": "✓ Secure tool integration scheme",
        "benefit-3": "✓ Time and budget saving estimate",
        "btn-submit": "Book a 30-minute session",
        "form-footer": "🔒 I guarantee full confidentiality of information discussed.",
        "footer-copy": "© 2026 Viktoria Danilko Chelly — AI Implementation Expert",
        "footer-privacy": "Privacy Policy & NDA",
        "modal-title": "Privacy Policy & NDA",
        "modal-text-1": "This website is informational only, uses no advertising trackers, and does not collect visitor personal data in the background.",
        "modal-text-2": "Any information regarding your business processes, documents, or projects shared during a diagnostic session or direct correspondence is strictly protected under NDA and aligned with GDPR and EU AI Act standards. Full legal details and service agreements are provided prior to project kickoff.",
        "modal-close": "Got it"
    }
};

/**
 * Переключает активный язык интерфейса и обновляет все текстовые узлы
 * и плейсхолдеры формы на странице.
 * @param {string} lang - Код языка ('ru', 'fr' или 'en')
 */
function setLanguage(lang) {
    try {
        if (!translations[lang]) {
            console.warn('Неизвестный код языка:', lang);
            return;
        }

        document.documentElement.lang = lang;

        // Обновление активного состояния кнопок переключения языка
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById('btn-' + lang);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Обновление текстового содержимого всех элементов с атрибутом data-key
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Обновление плейсхолдеров в полях формы обратной связи
        const inputs = document.querySelectorAll('.offer-form input');
        if (inputs.length >= 3) {
            if (lang === 'ru') {
                inputs[0].placeholder = 'Ваше имя';
                inputs[1].placeholder = 'Telegram / WhatsApp';
                inputs[2].placeholder = 'Ссылка на сайт или сфера деятельности';
            } else if (lang === 'fr') {
                inputs[0].placeholder = 'Votre nom';
                inputs[1].placeholder = 'Telegram / WhatsApp';
                inputs[2].placeholder = 'Lien vers site ou secteur d\'activité';
            } else if (lang === 'en') {
                inputs[0].placeholder = 'Your name';
                inputs[1].placeholder = 'Telegram / WhatsApp';
                inputs[2].placeholder = 'Website link or field of activity';
            }
        }
    } catch (error) {
        console.error('Ошибка при смене языка:', error);
    }
}

// Инициализация страницы на русском языке по умолчанию после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    setLanguage('ru');
});

function openPrivacyModal(event) {
    if (event) event.preventDefault();
    const modal = document.getElementById('privacy-modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closePrivacyModal() {
    const modal = document.getElementById('privacy-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}