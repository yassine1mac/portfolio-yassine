// src/translations.js
// Authentic data preserved: contacts, links, experiences, projects.
// New positioning: AI, Big Data & Robotics Engineer.
// Signature:   From Data to Intelligence. From Intelligence to Robotics.
const translations = {
  en: {
    hero: {
      hello: "Hi, I'm",
      title: "Yassine Chmirrou",
      subtitle: "AI, Big Data & Robotics Engineer",
      tagline1: "From Data to Intelligence.",
      tagline2: "From Intelligence to Robotics.",
      badge: "State Engineer — ENSA Tétouan · M2 IA²VR · Université de Lorraine",
      description: "I design and ship end-to-end intelligent systems: LLMs, RAG, Text-to-SQL, distributed data pipelines with Spark — and I'm extending that intelligence into the physical world through ROS 2, Thymio and Pepper.",
      projectsCta: "Explore projects",
      roboticsCta: "See robotics",
      cv: "Download CV",
      status: "Available for AI, Data & Robotics roles",
      stats: {
        projects: "Production projects",
        degree: "Engineering degrees",
        stack: "Technologies"
      }
    },
    heroDemo: {
      title: "agrimind — text-to-sql",
      resultsLabel: "results",
      examples: [
        {
          nl: "Which parcels exceeded their irrigation quota this month?",
          sql: [
            "SELECT parcel_id, region,",
            "       SUM(irrigation_m3) AS total_m3",
            "FROM   irrigation_events",
            "WHERE  month = '2026-06'",
            "GROUP BY parcel_id, region",
            "HAVING SUM(irrigation_m3) > quota_m3",
            "ORDER BY total_m3 DESC;"
          ],
          result: "47 parcels over quota · 380 ms"
        },
        {
          nl: "List critical moisture-sensor anomalies in sector 4.",
          sql: [
            "SELECT sensor_id, timestamp, humidity_pct",
            "FROM   anomalies_moisture",
            "WHERE  severity = 'critical'",
            "  AND  sector = 4",
            "ORDER BY timestamp DESC",
            "LIMIT  20;"
          ],
          result: "12 critical anomalies · 220 ms"
        },
        {
          nl: "Average yield per variety over the last 3 seasons.",
          sql: [
            "SELECT variety, AVG(yield_qha) AS avg_yield",
            "FROM   harvests h",
            "JOIN   parcels  p ON p.id = h.parcel_id",
            "WHERE  h.season BETWEEN 2023 AND 2025",
            "GROUP BY variety",
            "ORDER BY avg_yield DESC;"
          ],
          result: "34 varieties analyzed · 410 ms"
        }
      ]
    },
    about: {
      eyebrow: "01 · About",
      title: "Engineering intelligence — from data to robotics",
      description: "AI, Big Data & Robotics Engineer — I turn raw data into production AI systems, and I'm bringing that intelligence into embodied systems through ROS 2 and autonomous platforms.",
      p1_prefix: "I'm a ",
      p1_role: "State Engineer",
      p1_middle: " in ",
      p1_field: "Data Science, Big Data & Artificial Intelligence",
      p1_suffix: " from ENSA Tétouan (Morocco), currently pursuing a ",
      p1_class: "Master's degree (M2) in IA²VR — Intelligence Artificielle, Autonomie, Apprentissage & Vision Réactive",
      p1_end: " at Université de Lorraine, France.",
      p2: "My work covers the entire AI lifecycle — from LLM fine-tuning (LoRA/PEFT) and hybrid RAG architectures (FAISS + BM25 + RRF) to distributed data processing with Apache Spark, FastAPI backends and React frontends. I ship production systems, not notebooks.",
      p3_prefix: "As ",
      p3_role: "Vice President of the AI Geeks Club",
      p3_suffix: " at ENSA Tétouan (2024–2026), I led technical workshops, organized hackathons and mentored students in machine learning and software engineering.",
      p4_prefix: "Today I'm extending that work into ",
      p4_bold: "robotics and autonomous systems",
      p4_middle: " — ROS 2, Thymio, Pepper, planning and control — to build intelligent agents that act in the real world. Open to ",
      p4_bold2: "engineering roles and freelance missions",
      p4_end: " in AI, Data and Robotics.",
      quote: "From Data to Intelligence. From Intelligence to Robotics.",
      highlights: [
        {
          title: "LLMs & RAG",
          description: "Fine-tuning (LoRA/PEFT), Text-to-SQL, hybrid retrieval (FAISS + BM25 + RRF)"
        },
        {
          title: "Big Data Engineering",
          description: "Scalable pipelines with Apache Spark, SQL Server at production scale, MLflow tracking"
        },
        {
          title: "Robotics & Autonomy",
          description: "ROS 2, Thymio, Pepper, planning & control — intelligence embodied"
        },
        {
          title: "Full-Stack Delivery",
          description: "FastAPI, Django, React, React Native — from API to mobile, shipped to real clients"
        }
      ]
    },
    experience: {
      eyebrow: "03 · Experience",
      title: "Engineered in production",
      description: "Real missions delivered inside enterprises — AgriData, OCP Group, freelance clients.",
      current: "Current",
      items: [
        {
          role: "AI Engineer Intern — End-of-Studies Project (PFE)",
          company: "AgriData Consulting",
          location: "Agadir, Morocco",
          date: "Feb – Jun 2026",
          highlights: [
            "Designed AgriMind: on-premise Text-to-SQL platform over a production SQL Server of ~987 tables.",
            "Deployed Qwen2.5-Coder 32B (Ollama/GPU) with a LoRA-fine-tuned Phi-3-mini fallback.",
            "Built hybrid RAG (FAISS + BM25 + Reciprocal Rank Fusion) to ground the LLM in the schema.",
            "Shipped FastAPI backend (~33 endpoints) + React UI; optimized one Spark quality check from 91s → 400ms."
          ],
          tech: ["LLMs", "Text-to-SQL", "LoRA", "Spark", "FastAPI", "React"]
        },
        {
          role: "Data Science Intern — Applied Project (PFA)",
          company: "OCP Group",
          location: "Khouribga, Morocco",
          date: "Jul – Sep 2025",
          highlights: [
            "Built Fala7Bot: internal assistant and ML tooling for the Sourcing team on SAP Ariba.",
            "Engineered features and trained an ML model to predict RFP processing time, improving SLA tracking.",
            "Prepared large-scale procurement data pipelines across SAP data sources."
          ],
          tech: ["Python", "ML", "SAP Ariba", "Chatbot", "Data Engineering"]
        },
        {
          role: "Freelance Developer — Web & AI",
          company: "Independent",
          location: "Morocco",
          date: "2025 – Present",
          highlights: [
            "Delivered an internal management platform for a maritime-tourism fleet in Agadir (Next.js, Prisma, NextAuth).",
            "Shipped VOLTA loyalty platform (React Native + Node.js + Twilio SMS OTP) — running in production.",
            "End-to-end: product scoping, design, API, deployment on Railway."
          ],
          tech: ["Next.js", "Node.js", "React Native", "PostgreSQL", "Prisma"]
        },
        {
          role: "Data Analyst Intern",
          company: "Transparence Informatique",
          location: "Agadir, Morocco",
          date: "Aug – Sep 2024",
          highlights: [
            "Built interactive Power BI / Excel dashboards for internal reporting.",
            "Consolidated multi-source data and automated recurring KPI workflows."
          ],
          tech: ["Power BI", "Excel", "SQL"]
        }
      ]
    },
    education: {
      eyebrow: "04 · Education",
      title: "Trained for AI and autonomy",
      description: "Two engineering tracks: Big Data & AI in Morocco, then advanced AI & autonomous systems in France.",
      current: "In progress",
      items: [
        {
          degree: "Master 2 — IA²VR",
          field: "Intelligence Artificielle, Autonomie, Apprentissage & Vision Réactive",
          school: "Université de Lorraine",
          location: "Nancy, France",
          date: "2026 – 2027",
          current: true,
          description: "Advanced training in AI, robotics, reinforcement learning, computer vision and autonomous systems. Hands-on robotics with ROS 2, Thymio and Pepper.",
          skills: ["ROS 2", "Reinforcement Learning", "Computer Vision", "Planning & Control", "Autonomous Systems"]
        },
        {
          degree: "State Engineer Degree (Diplôme d'Ingénieur d'État)",
          field: "Data Science, Big Data & Artificial Intelligence",
          school: "ENSA Tétouan — Abdelmalek Essaâdi University",
          location: "Tétouan, Morocco",
          date: "2020 – 2026",
          current: false,
          description: "5-year engineering program covering machine learning, deep learning, distributed systems, cloud and MLOps. Vice-President of the AI Geeks Club (2024–2026): workshops, hackathons, student mentoring.",
          skills: ["Machine Learning", "Deep Learning", "Big Data", "MLOps", "Cloud"]
        }
      ]
    },
    skills: {
      eyebrow: "05 · Skills",
      title: "Technical expertise",
      description: "Full-stack AI engineering — from LLM fine-tuning to production data pipelines and embodied agents.",
      masteredLabel: "Mastered",
      learningLabel: "Currently learning",
      categories: [
        {
          category: "AI & LLMs",
          skills: [
            "LLMs, RAG (FAISS, BM25, RRF)",
            "Fine-tuning LoRA / PEFT",
            "Text-to-SQL, NLP, Prompt Engineering",
            "Ollama, Hugging Face, LangChain"
          ]
        },
        {
          category: "Data & Machine Learning",
          skills: [
            "Python, SQL",
            "Apache Spark",
            "scikit-learn, MLflow",
            "Power BI, Data Analysis"
          ]
        },
        {
          category: "Full-Stack & Ops",
          skills: [
            "FastAPI, Django, Node.js",
            "React, React Native (Expo)",
            "Docker, Linux, Git/GitHub",
            "AWS, Vercel, Railway"
          ]
        }
      ]
    },
    techStack: {
      eyebrow: "06 · Tech Stack",
      title: "Tools of the trade",
      description: "The languages, frameworks and platforms I use to ship intelligent systems in production."
    },
    projects: {
      eyebrow: "02 · Featured work",
      title: "Selected engineering projects",
      description: "Real projects delivered to enterprises and clients — LLM systems, chatbots, mobile apps and full-stack platforms shipped to production.",
      featuredBadge: "Featured",
      liveDemo: "Live Demo",
      viewCode: "View Code",
      showAll: (n) => `View all ${n} projects`,
      showLess: "Show less",
      categories: {
        all: "All",
        ai: "AI & LLMs",
        fullstack: "Full-Stack",
        mobile: "Mobile",
        cv: "Computer Vision"
      },
      items: [
        {
          key: "agrimind",
          title: "AgriMind — Agricultural Intelligence Platform",
          category: "ai",
          categoryLabel: "AI & LLMs",
          description: "On-premise Text-to-SQL and anomaly-detection platform built during my end-of-studies internship at AgriData Consulting. Queries a production SQL Server of ~**987 tables** in natural language, powered by **Qwen2.5-Coder 32B** (GPU via Ollama) with a **LoRA-fine-tuned Phi-3-mini** fallback. Hybrid RAG (**FAISS + BM25 + Reciprocal Rank Fusion**) grounds the LLM in the schema. Data-quality layer runs 19 checks with **Apache Spark** profiling — optimized one critical control from **91 s to 400 ms**. Backend: **FastAPI** (~33 endpoints); frontend: **React**.",
          tech: ["LLM", "Text-to-SQL", "RAG", "LoRA", "Spark", "FastAPI", "React"],
          featured: true
        },
        {
          key: "fala7bot",
          title: "Fala7Bot — OCP Sourcing Assistant",
          category: "ai",
          categoryLabel: "AI & LLMs",
          description: "Internal assistant and ML tooling built during my PFA at **OCP Group** for the SAP Ariba Sourcing team. Combines a chatbot interface with an ML model that predicts the processing time of RFPs, improving SLA tracking and procurement visibility. Industrial-scale data preparation across SAP sources.",
          tech: ["Chatbot", "ML", "SAP Ariba", "Python", "Data Engineering"],
          featured: true
        },
        {
          key: "sahbi",
          title: "SAHBI — Darija Voice Assistant",
          category: "ai",
          categoryLabel: "AI & LLMs",
          description: "Speech-recognition assistant for Moroccan Arabic (Darija — **~40M speakers**), built by fine-tuning **OpenAI Whisper** with **LoRA/PEFT** on three Darija datasets (DODa, Moroccan-Darija-Wiki-Audio, darija-stt-mix). Training on Google Colab, evaluation on held-out audio.",
          tech: ["ASR", "Whisper", "LoRA", "PEFT", "Hugging Face"],
          featured: true
        },
        {
          key: "volta",
          title: "VOLTA — Merchant Loyalty Platform",
          category: "mobile",
          categoryLabel: "Mobile",
          description: "Loyalty platform delivered to a real client: mobile app in **React Native (Expo)** + REST API in **Node.js/Express/PostgreSQL** deployed on Railway. Features SMS OTP via **Twilio**, rotating **QR codes** and daily PIN codes for stamp validation. Shipped and running in production.",
          tech: ["React Native", "Node.js", "PostgreSQL", "Twilio", "Railway"],
          featured: false
        },
        {
          key: "reviewsense",
          title: "ReviewSense AI — Hotel Review Analytics SaaS",
          category: "fullstack",
          categoryLabel: "Full-Stack",
          description: "NLP SaaS for Moroccan hoteliers: scrapes reviews from Booking, TripAdvisor and Google Maps, runs sentiment analysis, and serves subscription-tiered dashboards with health scoring. Backend: **Django REST**; frontend: **React + Vite + Tailwind**; ML: **scikit-learn / TextBlob**.",
          tech: ["NLP", "Django REST", "React", "Vite", "scikit-learn"],
          featured: false
        },
        {
          key: "cheating",
          title: "Exam Cheating Detection",
          category: "cv",
          categoryLabel: "Computer Vision",
          description: "Real-time detection of suspicious exam behavior via **pose estimation** with MediaPipe, plus a temporal classifier (**CNN + LSTM**) and object detection (**YOLO**). Experiments tracked with **MLflow** for reproducibility.",
          tech: ["MediaPipe", "CNN+LSTM", "YOLO", "MLflow", "OpenCV"],
          featured: false
        },
        {
          key: "rag-chatbot",
          title: "RAG Chatbot with LangChain",
          category: "ai",
          categoryLabel: "AI & LLMs",
          description: "Context-aware chatbot using **Retrieval-Augmented Generation**. Integrates a vector store for document retrieval and a **FastAPI** backend — the pattern later scaled up in AgriMind.",
          tech: ["LangChain", "RAG", "FastAPI", "Vector DB"],
          featured: false
        }
      ]
    },
    robotics: {
      eyebrow: "07 · Robotics & Autonomous Systems",
      title: "Intelligence, embodied",
      description: "At Université de Lorraine (M2 IA²VR), I'm extending my AI work into the physical world — autonomous navigation, planning, perception and human-robot interaction with ROS 2, Thymio and Pepper.",
      signature: "From Data to Intelligence. From Intelligence to Robotics.",
      areasTitle: "Focus areas",
      platformsTitle: "Robotic platforms",
      statusMastered: "Core AI/Data — Mastered",
      statusLearning: "Robotics — Currently learning (M2 IA²VR)",
      galleryTitle: "Lab visuals",
      galleryHint: "Images and videos from lab sessions and personal robotics projects — updated as the M2 progresses.",
      addMedia: "Media coming soon",
      areas: [
        {
          name: "ROS 2 & middleware",
          description: "Node architecture, topics, services, lifecycle nodes, DDS communication."
        },
        {
          name: "Motion planning & control",
          description: "Path planning, obstacle avoidance, closed-loop control for mobile platforms."
        },
        {
          name: "Perception & Computer Vision",
          description: "Sensor fusion, object detection, environment mapping — building on my CV work (YOLO, MediaPipe, OpenCV)."
        },
        {
          name: "Human-Robot Interaction",
          description: "Dialogue, gesture and multimodal interaction on humanoid platforms (Pepper)."
        },
        {
          name: "Reinforcement Learning",
          description: "Policy learning for autonomous agents, simulation-to-reality transfer."
        },
        {
          name: "Embodied AI",
          description: "Bringing LLMs and RAG into physical agents — grounding language in sensorimotor loops."
        }
      ],
      platforms: [
        {
          name: "Thymio II",
          description: "Educational mobile robot — ROS 2 integration, sensing, autonomous navigation.",
          status: "learning"
        },
        {
          name: "Pepper",
          description: "Humanoid social robot — speech, perception and multimodal HRI.",
          status: "learning"
        },
        {
          name: "ROS 2 (Humble / Jazzy)",
          description: "Robotics middleware — nodes, actions, Nav2, simulation with Gazebo.",
          status: "learning"
        }
      ]
    },
    certifications: {
      eyebrow: "08 · Credentials",
      title: "Certifications & degrees",
      description: "Formal recognition of the skills I bring to production AI and robotics systems.",
      statusCompleted: "Completed",
      statusInProgress: "In Progress"
    },
    testimonials: {
      eyebrow: "09 · Recommendations",
      title: "What people say",
      description: "Feedback from mentors, colleagues and clients I've worked with.",
      cta: "Want to work together or leave a recommendation?",
      ctaButton: "Get in touch"
    },
    contact: {
      eyebrow: "10 · Contact",
      title: "Let's build intelligent systems together",
      description: "Open to full-time AI, Data and Robotics engineering roles and freelance missions — LLM systems, data platforms, autonomous agents and full-stack applications.",
      infoTitle: "Contact information",
      infoIntro: "Let's discuss your next big idea, or just say hello.",
      email: "Email",
      whatsapp: "WhatsApp",
      location: "Location",
      locationValue: "Nancy, France · Agadir, Morocco",
      followMe: "Follow me on",
      quickResponseTitle: "Quick response",
      quickResponseBody: "I typically respond within 24 hours. For urgent matters, please reach out via WhatsApp.",
      form: {
        name: "Your name",
        email: "Email address",
        subject: "Subject",
        message: "Message",
        namePlaceholder: "John Doe",
        emailPlaceholder: "john@example.com",
        subjectPlaceholder: "Project collaboration",
        messagePlaceholder: "Tell me about your project...",
        send: "Send message",
        sending: "Sending...",
        sent: "Message sent!",
        success: "Thank you! I'll get back to you soon.",
        error: "Something went wrong. Please try again or contact me directly.",
        errors: {
          nameRequired: "Name is required",
          emailRequired: "Email is required",
          emailInvalid: "Please enter a valid email",
          subjectRequired: "Subject is required",
          messageRequired: "Message is required",
          messageShort: "Message must be at least 10 characters"
        }
      }
    },
    footer: {
      tagline: "AI, Big Data & Robotics Engineer — intelligent systems from data to autonomous agents.",
      quote: "\"From Data to Intelligence. From Intelligence to Robotics.\"",
      nav: {
        about: "About",
        projects: "Projects",
        robotics: "Robotics",
        skills: "Skills",
        contact: "Contact"
      }
    },
    navbar: {
      about: "About",
      projects: "Projects",
      robotics: "Robotics",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact"
    }
  },
  fr: {
    hero: {
      hello: "Salut, je suis",
      title: "Yassine Chmirrou",
      subtitle: "Ingénieur IA, Big Data & Robotique",
      tagline1: "Des données à l'intelligence.",
      tagline2: "De l'intelligence à la robotique.",
      badge: "Ingénieur d'État — ENSA Tétouan · M2 IA²VR · Université de Lorraine",
      description: "Je conçois et livre des systèmes intelligents de bout en bout : LLMs, RAG, Text-to-SQL, pipelines Spark — et j'étends cette intelligence au monde physique avec ROS 2, Thymio et Pepper.",
      projectsCta: "Voir les projets",
      roboticsCta: "Voir la robotique",
      cv: "Télécharger mon CV",
      status: "Disponible pour des missions IA, Data & Robotique",
      stats: {
        projects: "Projets en production",
        degree: "Diplômes d'ingénieur",
        stack: "Technologies"
      }
    },
    heroDemo: {
      title: "agrimind — text-to-sql",
      resultsLabel: "résultats",
      examples: [
        {
          nl: "Combien de parcelles ont dépassé leur quota d'irrigation ce mois-ci ?",
          sql: [
            "SELECT parcel_id, region,",
            "       SUM(irrigation_m3) AS total_m3",
            "FROM   irrigation_events",
            "WHERE  mois = '2026-06'",
            "GROUP BY parcel_id, region",
            "HAVING SUM(irrigation_m3) > quota_m3",
            "ORDER BY total_m3 DESC;"
          ],
          result: "47 parcelles hors quota · 380 ms"
        },
        {
          nl: "Liste les anomalies critiques sur les capteurs d'humidité du secteur 4.",
          sql: [
            "SELECT sensor_id, timestamp, humidite_pct",
            "FROM   anomalies_humidite",
            "WHERE  severite = 'critique'",
            "  AND  secteur = 4",
            "ORDER BY timestamp DESC",
            "LIMIT  20;"
          ],
          result: "12 anomalies critiques · 220 ms"
        },
        {
          nl: "Rendement moyen par variété sur les 3 dernières saisons.",
          sql: [
            "SELECT variete, AVG(rendement_qha) AS rendement_moyen",
            "FROM   recoltes r",
            "JOIN   parcelles p ON p.id = r.parcelle_id",
            "WHERE  r.saison BETWEEN 2023 AND 2025",
            "GROUP BY variete",
            "ORDER BY rendement_moyen DESC;"
          ],
          result: "34 variétés analysées · 410 ms"
        }
      ]
    },
    about: {
      eyebrow: "01 · À propos",
      title: "De la donnée à la robotique",
      description: "Ingénieur IA, Big Data & Robotique — je transforme la donnée brute en systèmes d'IA en production, et j'étends cette intelligence à la robotique via ROS 2 et les plateformes autonomes.",
      p1_prefix: "Je suis ",
      p1_role: "Ingénieur d'État",
      p1_middle: " en ",
      p1_field: "Sciences des Données, Big Data & Intelligence Artificielle",
      p1_suffix: " de l'ENSA Tétouan (Maroc), actuellement en ",
      p1_class: "Master 2 IA²VR — Intelligence Artificielle, Autonomie, Apprentissage & Vision Réactive",
      p1_end: " à l'Université de Lorraine, France.",
      p2: "Mon travail couvre tout le cycle de vie de l'IA : du fine-tuning de LLMs (LoRA/PEFT) et des architectures RAG hybrides (FAISS + BM25 + RRF) au traitement distribué avec Apache Spark, backends FastAPI et frontends React modernes. Je livre des systèmes en production, pas des notebooks.",
      p3_prefix: "En tant que ",
      p3_role: "Vice-Président du club AI Geeks",
      p3_suffix: " à l'ENSA Tétouan (2024–2026), j'ai animé des ateliers techniques, organisé des hackathons et encadré des étudiants en machine learning et génie logiciel.",
      p4_prefix: "Aujourd'hui, j'étends ce travail à la ",
      p4_bold: "robotique et aux systèmes autonomes",
      p4_middle: " — ROS 2, Thymio, Pepper, planification et contrôle — pour construire des agents intelligents qui agissent dans le monde réel. Ouvert aux ",
      p4_bold2: "postes d'ingénieur et missions freelance",
      p4_end: " en IA, Data et Robotique.",
      quote: "Des données à l'intelligence. De l'intelligence à la robotique.",
      highlights: [
        {
          title: "LLMs & RAG",
          description: "Fine-tuning (LoRA/PEFT), Text-to-SQL, recherche hybride (FAISS + BM25 + RRF)"
        },
        {
          title: "Ingénierie Big Data",
          description: "Pipelines scalables avec Apache Spark, SQL Server à l'échelle production, suivi MLflow"
        },
        {
          title: "Robotique & Autonomie",
          description: "ROS 2, Thymio, Pepper, planification & contrôle — l'intelligence incarnée"
        },
        {
          title: "Livraison full-stack",
          description: "FastAPI, Django, React, React Native — de l'API au mobile, livré à de vrais clients"
        }
      ]
    },
    experience: {
      eyebrow: "03 · Expérience",
      title: "Forgé en production",
      description: "Vraies missions livrées en entreprise — AgriData, Groupe OCP, clients freelance.",
      current: "En cours",
      items: [
        {
          role: "Stagiaire Ingénieur IA — Projet de fin d'études (PFE)",
          company: "AgriData Consulting",
          location: "Agadir, Maroc",
          date: "Fév – Juin 2026",
          highlights: [
            "Conception d'AgriMind : plateforme on-premise Text-to-SQL sur un SQL Server de ~987 tables en production.",
            "Déploiement de Qwen2.5-Coder 32B (Ollama/GPU) avec un fallback Phi-3-mini fine-tuné en LoRA.",
            "Construction d'un RAG hybride (FAISS + BM25 + Reciprocal Rank Fusion) pour ancrer le LLM dans le schéma.",
            "Backend FastAPI (~33 endpoints) + UI React ; optimisation d'un contrôle qualité Spark de 91 s → 400 ms."
          ],
          tech: ["LLMs", "Text-to-SQL", "LoRA", "Spark", "FastAPI", "React"]
        },
        {
          role: "Stagiaire Data Science — Projet d'application (PFA)",
          company: "Groupe OCP",
          location: "Khouribga, Maroc",
          date: "Juil – Sept 2025",
          highlights: [
            "Développement de Fala7Bot : assistant interne et outillage ML pour l'équipe Sourcing sur SAP Ariba.",
            "Feature engineering et entraînement d'un modèle ML de prédiction des délais RFP, amélioration du suivi SLA.",
            "Préparation de pipelines de données d'approvisionnement à grande échelle sur sources SAP."
          ],
          tech: ["Python", "ML", "SAP Ariba", "Chatbot", "Data Engineering"]
        },
        {
          role: "Développeur Freelance — Web & IA",
          company: "Indépendant",
          location: "Maroc",
          date: "2025 – Aujourd'hui",
          highlights: [
            "Livraison d'une plateforme de gestion interne pour une flotte de tourisme maritime à Agadir (Next.js, Prisma, NextAuth).",
            "Mise en production de VOLTA (fidélité commerçants) : React Native + Node.js + OTP SMS Twilio.",
            "De bout en bout : cadrage produit, design, API, déploiement sur Railway."
          ],
          tech: ["Next.js", "Node.js", "React Native", "PostgreSQL", "Prisma"]
        },
        {
          role: "Stagiaire Data Analyst",
          company: "Transparence Informatique",
          location: "Agadir, Maroc",
          date: "Août – Sept 2024",
          highlights: [
            "Construction de dashboards interactifs Power BI / Excel pour le reporting interne.",
            "Consolidation de données multi-sources et automatisation des workflows KPI récurrents."
          ],
          tech: ["Power BI", "Excel", "SQL"]
        }
      ]
    },
    education: {
      eyebrow: "04 · Formation",
      title: "Formé à l'IA et à l'autonomie",
      description: "Deux parcours ingénieur : Big Data & IA au Maroc, puis IA avancée & systèmes autonomes en France.",
      current: "En cours",
      items: [
        {
          degree: "Master 2 — IA²VR",
          field: "Intelligence Artificielle, Autonomie, Apprentissage & Vision Réactive",
          school: "Université de Lorraine",
          location: "Nancy, France",
          date: "2026 – 2027",
          current: true,
          description: "Formation avancée en IA, robotique, apprentissage par renforcement, vision par ordinateur et systèmes autonomes. Pratique de la robotique avec ROS 2, Thymio et Pepper.",
          skills: ["ROS 2", "Apprentissage par renforcement", "Vision par ordinateur", "Planification & contrôle", "Systèmes autonomes"]
        },
        {
          degree: "Diplôme d'Ingénieur d'État",
          field: "Sciences des Données, Big Data & Intelligence Artificielle",
          school: "ENSA Tétouan — Université Abdelmalek Essaâdi",
          location: "Tétouan, Maroc",
          date: "2020 – 2026",
          current: false,
          description: "Cycle ingénieur de 5 ans : machine learning, deep learning, systèmes distribués, cloud, MLOps. Vice-Président du club AI Geeks (2024–2026) : ateliers, hackathons, mentorat.",
          skills: ["Machine Learning", "Deep Learning", "Big Data", "MLOps", "Cloud"]
        }
      ]
    },
    skills: {
      eyebrow: "05 · Compétences",
      title: "Expertise technique",
      description: "Ingénierie IA complète — du fine-tuning de LLMs aux pipelines de données et aux agents incarnés.",
      masteredLabel: "Maîtrisées",
      learningLabel: "En apprentissage",
      categories: [
        {
          category: "IA & LLMs",
          skills: [
            "LLMs, RAG (FAISS, BM25, RRF)",
            "Fine-tuning LoRA / PEFT",
            "Text-to-SQL, NLP, Prompt Engineering",
            "Ollama, Hugging Face, LangChain"
          ]
        },
        {
          category: "Data & Machine Learning",
          skills: [
            "Python, SQL",
            "Apache Spark",
            "scikit-learn, MLflow",
            "Power BI, Analyse de données"
          ]
        },
        {
          category: "Full-Stack & Ops",
          skills: [
            "FastAPI, Django, Node.js",
            "React, React Native (Expo)",
            "Docker, Linux, Git/GitHub",
            "AWS, Vercel, Railway"
          ]
        }
      ]
    },
    techStack: {
      eyebrow: "06 · Stack technique",
      title: "Mes outils",
      description: "Les langages, frameworks et plateformes que j'utilise pour livrer des systèmes intelligents en production."
    },
    projects: {
      eyebrow: "02 · Projets phares",
      title: "Projets d'ingénierie sélectionnés",
      description: "Projets réels livrés à des entreprises et clients — systèmes LLM, chatbots, apps mobiles et plateformes full-stack en production.",
      featuredBadge: "À la une",
      liveDemo: "Démo",
      viewCode: "Code",
      showAll: (n) => `Voir les ${n} projets`,
      showLess: "Réduire",
      categories: {
        all: "Tous",
        ai: "IA & LLMs",
        fullstack: "Full-Stack",
        mobile: "Mobile",
        cv: "Vision par ordinateur"
      },
      items: [
        {
          key: "agrimind",
          title: "AgriMind — Plateforme d'intelligence agricole",
          category: "ai",
          categoryLabel: "IA & LLMs",
          description: "Plateforme on-premise de Text-to-SQL et détection d'anomalies construite pendant mon PFE chez AgriData Consulting. Interroge en langage naturel un SQL Server de production de ~**987 tables**, propulsé par **Qwen2.5-Coder 32B** (GPU via Ollama) avec un fallback **Phi-3-mini fine-tuné en LoRA**. RAG hybride (**FAISS + BM25 + Reciprocal Rank Fusion**) pour ancrer le LLM dans le schéma. Couche qualité de données : 19 contrôles avec profiling **Apache Spark** — un contrôle critique optimisé de **91 s à 400 ms**. Backend : **FastAPI** (~33 endpoints) ; frontend : **React**.",
          tech: ["LLM", "Text-to-SQL", "RAG", "LoRA", "Spark", "FastAPI", "React"],
          featured: true
        },
        {
          key: "fala7bot",
          title: "Fala7Bot — Assistant Sourcing OCP",
          category: "ai",
          categoryLabel: "IA & LLMs",
          description: "Assistant interne et outillage ML développés pendant mon PFA au **Groupe OCP** pour l'équipe Sourcing SAP Ariba. Combine une interface chatbot et un modèle ML qui prédit les délais de traitement des RFP, améliorant le suivi des SLA et la visibilité achats. Préparation de données à l'échelle industrielle sur sources SAP.",
          tech: ["Chatbot", "ML", "SAP Ariba", "Python", "Data Engineering"],
          featured: true
        },
        {
          key: "sahbi",
          title: "SAHBI — Assistant vocal en Darija",
          category: "ai",
          categoryLabel: "IA & LLMs",
          description: "Assistant de reconnaissance vocale pour l'arabe marocain (Darija — **~40M de locuteurs**), construit par fine-tuning de **Whisper (OpenAI)** avec **LoRA/PEFT** sur trois datasets Darija (DODa, Moroccan-Darija-Wiki-Audio, darija-stt-mix). Pipeline d'entraînement sur Google Colab, évaluation sur audio hors-échantillon.",
          tech: ["ASR", "Whisper", "LoRA", "PEFT", "Hugging Face"],
          featured: true
        },
        {
          key: "volta",
          title: "VOLTA — Plateforme de fidélisation commerçants",
          category: "mobile",
          categoryLabel: "Mobile",
          description: "Plateforme de fidélité livrée à un vrai client : app mobile en **React Native (Expo)** + API REST en **Node.js/Express/PostgreSQL** déployée sur Railway. OTP par SMS via **Twilio**, **QR codes rotatifs** et codes PIN quotidiens pour la validation des tampons. Livrée et en production.",
          tech: ["React Native", "Node.js", "PostgreSQL", "Twilio", "Railway"],
          featured: false
        },
        {
          key: "reviewsense",
          title: "ReviewSense AI — SaaS d'analyse d'avis hôteliers",
          category: "fullstack",
          categoryLabel: "Full-Stack",
          description: "SaaS NLP pour les hôteliers marocains : scraping des avis Booking, TripAdvisor et Google Maps, analyse de sentiments, dashboards par plan d'abonnement avec health score. Backend : **Django REST** ; frontend : **React + Vite + Tailwind** ; ML : **scikit-learn / TextBlob**.",
          tech: ["NLP", "Django REST", "React", "Vite", "scikit-learn"],
          featured: false
        },
        {
          key: "cheating",
          title: "Détection de triche aux examens",
          category: "cv",
          categoryLabel: "Vision par ordinateur",
          description: "Détection en temps réel de comportements suspects par **estimation de pose** avec MediaPipe, classifieur temporel (**CNN + LSTM**) et détection d'objets (**YOLO**). Expériences suivies avec **MLflow** pour la reproductibilité.",
          tech: ["MediaPipe", "CNN+LSTM", "YOLO", "MLflow", "OpenCV"],
          featured: false
        },
        {
          key: "rag-chatbot",
          title: "Chatbot RAG avec LangChain",
          category: "ai",
          categoryLabel: "IA & LLMs",
          description: "Chatbot contextuel utilisant la **Retrieval-Augmented Generation**. Intègre un vector store pour la récupération de documents et un backend **FastAPI** — pattern ensuite passé à l'échelle dans AgriMind.",
          tech: ["LangChain", "RAG", "FastAPI", "Vector DB"],
          featured: false
        }
      ]
    },
    robotics: {
      eyebrow: "07 · Robotique & systèmes autonomes",
      title: "L'intelligence, incarnée",
      description: "À l'Université de Lorraine (M2 IA²VR), j'étends mon travail en IA au monde physique — navigation autonome, planification, perception et interaction humain-robot avec ROS 2, Thymio et Pepper.",
      signature: "Des données à l'intelligence. De l'intelligence à la robotique.",
      areasTitle: "Domaines ciblés",
      platformsTitle: "Plateformes robotiques",
      statusMastered: "IA / Data — Maîtrisé",
      statusLearning: "Robotique — En apprentissage (M2 IA²VR)",
      galleryTitle: "Visuels de labo",
      galleryHint: "Images et vidéos de séances de laboratoire et projets perso — ajoutés au fil du M2.",
      addMedia: "Médias à venir",
      areas: [
        {
          name: "ROS 2 & middleware",
          description: "Architecture de nœuds, topics, services, lifecycle nodes, communication DDS."
        },
        {
          name: "Planification & contrôle",
          description: "Planification de trajectoires, évitement d'obstacles, contrôle en boucle fermée pour plateformes mobiles."
        },
        {
          name: "Perception & vision",
          description: "Fusion de capteurs, détection d'objets, cartographie — en prolongement de mon travail CV (YOLO, MediaPipe, OpenCV)."
        },
        {
          name: "Interaction humain-robot",
          description: "Dialogue, gestes et interaction multimodale sur plateformes humanoïdes (Pepper)."
        },
        {
          name: "Apprentissage par renforcement",
          description: "Apprentissage de politiques pour agents autonomes, transfert simulation → réel."
        },
        {
          name: "IA incarnée",
          description: "Intégrer LLMs et RAG dans des agents physiques — ancrer le langage dans les boucles sensorimotrices."
        }
      ],
      platforms: [
        {
          name: "Thymio II",
          description: "Robot mobile éducatif — intégration ROS 2, capteurs, navigation autonome.",
          status: "learning"
        },
        {
          name: "Pepper",
          description: "Robot social humanoïde — parole, perception et interaction multimodale.",
          status: "learning"
        },
        {
          name: "ROS 2 (Humble / Jazzy)",
          description: "Middleware robotique — nœuds, actions, Nav2, simulation Gazebo.",
          status: "learning"
        }
      ]
    },
    certifications: {
      eyebrow: "08 · Diplômes & certifications",
      title: "Certifications et diplômes",
      description: "Reconnaissance formelle des compétences que j'apporte aux systèmes IA et robotiques en production.",
      statusCompleted: "Obtenu",
      statusInProgress: "En cours"
    },
    testimonials: {
      eyebrow: "09 · Recommandations",
      title: "Ce qu'on dit de moi",
      description: "Retours de mentors, collègues et clients avec qui j'ai travaillé.",
      cta: "Envie de travailler ensemble ou de laisser une recommandation ?",
      ctaButton: "Me contacter"
    },
    contact: {
      eyebrow: "10 · Contact",
      title: "Construisons des systèmes intelligents ensemble",
      description: "Ouvert aux postes en IA, Data et Robotique et aux missions freelance — systèmes LLM, plateformes data, agents autonomes et applications full-stack.",
      infoTitle: "Informations de contact",
      infoIntro: "Discutons de votre prochain projet, ou dites simplement bonjour.",
      email: "Email",
      whatsapp: "WhatsApp",
      location: "Localisation",
      locationValue: "Nancy, France · Agadir, Maroc",
      followMe: "Suivez-moi sur",
      quickResponseTitle: "Réponse rapide",
      quickResponseBody: "Je réponds généralement sous 24 h. Pour les demandes urgentes, contactez-moi par WhatsApp.",
      form: {
        name: "Votre nom",
        email: "Adresse email",
        subject: "Sujet",
        message: "Message",
        namePlaceholder: "Jean Dupont",
        emailPlaceholder: "jean@exemple.com",
        subjectPlaceholder: "Collaboration sur un projet",
        messagePlaceholder: "Parlez-moi de votre projet...",
        send: "Envoyer le message",
        sending: "Envoi en cours...",
        sent: "Message envoyé !",
        success: "Merci ! Je vous recontacte très vite.",
        error: "Une erreur est survenue. Réessayez ou contactez-moi directement.",
        errors: {
          nameRequired: "Le nom est requis",
          emailRequired: "L'email est requis",
          emailInvalid: "Veuillez saisir un email valide",
          subjectRequired: "Le sujet est requis",
          messageRequired: "Le message est requis",
          messageShort: "Le message doit faire au moins 10 caractères"
        }
      }
    },
    footer: {
      tagline: "Ingénieur IA, Big Data & Robotique — systèmes intelligents, de la donnée aux agents autonomes.",
      quote: "« Des données à l'intelligence. De l'intelligence à la robotique. »",
      nav: {
        about: "À propos",
        projects: "Projets",
        robotics: "Robotique",
        skills: "Compétences",
        contact: "Contact"
      }
    },
    navbar: {
      about: "À propos",
      projects: "Projets",
      robotics: "Robotique",
      experience: "Expérience",
      skills: "Compétences",
      contact: "Contact"
    }
  }
};

export default translations;
