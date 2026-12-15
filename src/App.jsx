import React, { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiX,
  FiPause,
  FiPlay,
} from "react-icons/fi";
import ProjectPreview from "./ProjectPreview";
import useFinish from "./useFinish";
import translations from "./translations";
import Experiment, { Vision } from "./Experiment";
import { motion } from "framer-motion";
import Diagram from "./Diagram";
const mail = "yassinechmirrou1@gmail.com";
const asset = import.meta.env.BASE_URL;
function Android({ paused }) {
  const ref = useRef();
  useEffect(() => {
    if (
      paused ||
      navigator.hardwareConcurrency <= 4 ||
      navigator.connection?.saveData
    )
      return;
    let active = true,
      stop;
    const canvas = ref.current;
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (gl)
      import("./android")
        .then(({ mount }) => {
          if (active) stop = mount(canvas, gl);
        })
        .catch(() => (canvas.style.opacity = 0));
    return () => {
      active = false;
      stop?.();
      canvas.style.opacity = 0;
    };
  }, [paused]);
  return (
    <div className="stage" aria-hidden="true">
      <svg viewBox="0 0 700 700">
        {Array.from({ length: 68 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 137) % 700}
            cy={(i * i * 31) % 700}
            r={(i % 4) * 0.53}
            fill="#c9faff"
            opacity={0.2 + (i % 8) / 11}
          />
        ))}
      </svg>
      <div className="model">
        <img src={asset + "android.png"} alt="" />
        <canvas ref={ref} />
      </div>
    </div>
  );
}
export default function App() {
  const [fr, language] = useState(location.search.includes("lang=fr")),
    [menu, toggle] = useState(false),
    [selected, select] = useState("agrimind"),
    [lab, show] = useState(0),
    [paused, pause] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  useFinish(paused);
  const dialog = useRef();
  const t = (a, b) => (fr ? b : a);
  const data = translations[t("en", "fr")];
  const caseList = data.projects.items;
  const project = caseList.find((p) => p.key === selected);
  const purpose = {
    agrimind: t(
      "Query agricultural data in natural language and flag anomalies.",
      "Interroger les données agricoles en langage naturel et détecter les anomalies.",
    ),
    fala7bot: t(
      "Predict how long procurement teams need to process an RFP.",
      "Estimer le délai de traitement des appels d’offres pour les équipes achats.",
    ),
    cheating: t(
      "Detect suspicious exam behaviour using pose and object detection.",
      "Repérer les comportements suspects en examen à partir des gestes et des objets détectés.",
    ),
    volta: t(
      "Validate loyalty stamps on a phone using rotating QR codes.",
      "Valider les tampons d’une carte de fidélité mobile par QR code dynamique.",
    ),
    sahbi: t(
      "Transcribe spoken Moroccan Arabic with a fine-tuned Whisper model.",
      "Transcrire la parole en darija avec une version adaptée de Whisper.",
    ),
    reviewsense: t(
      "Track guest sentiment across Booking, TripAdvisor and Google Maps.",
      "Suivre la satisfaction des clients d’hôtels sur Booking, TripAdvisor et Google Maps.",
    ),
    "rag-chatbot": t(
      "Search a document collection to answer questions in context.",
      "Retrouver les passages utiles dans des documents pour répondre à une question.",
    ),
  };
  const architecture = {
    agrimind: [
      "React",
      "FastAPI",
      "FAISS + BM25 + RRF",
      "Qwen / Phi-3",
      "SQL Server",
    ],
    fala7bot: [
      "SAP Ariba",
      t("RFP data", "Données RFP"),
      t("Time prediction", "Estimation du délai"),
    ],
    reviewsense: [
      t("Reviews", "Avis"),
      "scikit-learn / TextBlob",
      "Django REST",
      "React",
    ],
    "rag-chatbot": [
      "LangChain",
      t("Vector search", "Recherche vectorielle"),
      "FastAPI",
    ],
    cheating: ["MediaPipe", "CNN + LSTM"],
    volta: ["React Native", "Express", "PostgreSQL"],
    sahbi: ["Darija", "Whisper + LoRA", t("Transcription", "Transcription")],
  };
  const nav = {
    home: t("Home", "Accueil"),
    expertise: "Expertise",
    work: t("Projects", "Projets"),
    lab: t("Robotics", "Robotique"),
    about: t("About", "Parcours"),
  };
  const topics = [
    [
      "Thymio II",
      t(
        "How can a mobile robot reach a target while avoiding obstacles? A* plans a route on a known map. The LiDAR counter shows how many simulated rays hit an obstacle. My Thymio coursework focuses on sensing, ROS 2 and autonomous navigation.",
        "Comment atteindre une cible en évitant les obstacles ? A* planifie un trajet sur une carte connue. Le compteur LiDAR indique combien de rayons simulés rencontrent un obstacle. Sur Thymio, j’étudie les capteurs, ROS 2 et la navigation autonome.",
      ),
    ],
    [
      "Pepper",
      t(
        "Human–robot interaction. I study how perception, speech and gesture work together in a dialogue. The illustration shows a greeting gesture.",
        "Interaction humain-robot. J’étudie comment associer perception, parole et gestes dans un dialogue. Le schéma illustre un geste de salutation.",
      ),
    ],
    [
      t("Robot arm", "Bras articulé"),
      t(
        "Planning and control. The shoulder and elbow position the gripper. The wrist compensates for their rotations to keep its orientation steady.",
        "Planification et commande. L’épaule et le coude positionnent la pince. Le poignet compense leurs rotations pour maintenir son orientation.",
      ),
    ],
    [
      "Computer Vision",
      t(
        "Simulated tracking boxes and keypoints. In my exam project, YOLO detects objects while MediaPipe extracts pose landmarks for temporal analysis.",
        "Suivi simulé par boîtes englobantes et points clés. Dans mon projet de surveillance d’examens, YOLO détecte les objets et MediaPipe extrait les points de posture pour l’analyse temporelle.",
      ),
    ],
    [
      t("Neural network", "Réseau neuronal"),
      t(
        "Explore five fully connected layers. Adjust signal speed to follow activations from input to output. This visual simulation uses no trained weights.",
        "Explore cinq couches entièrement connectées. Ajuste la vitesse pour suivre les activations de l’entrée à la sortie. Cette simulation visuelle n’utilise aucun poids entraîné.",
      ),
    ],
  ];
  useEffect(() => {
    document.title =
      "Yassine Chmirrou — " +
      t(
        "AI, Big Data & Robotics Engineer",
        "Ingénieur IA, Big Data et Robotique",
      );
    document.querySelector("link[rel=canonical]").href =
      "https://yassine1mac.github.io/portfolio-yassine/" + t("", "?lang=fr");
    document.documentElement.lang = t("en", "fr");
    history.replaceState(
      null,
      "",
      location.pathname + t("", "?lang=fr") + location.hash,
    );
    const description = t(
      "Yassine Chmirrou, AI and Big Data engineer in Nancy, France. Explore AgriMind, Fala7Bot and robotics simulations alongside his studies at Université de Lorraine.",
      "Yassine Chmirrou, ingénieur IA et Big Data à Nancy, en M2 à l’Université de Lorraine. Découvrez AgriMind, Fala7Bot et ses simulations de robotique.",
    );
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[name="twitter:description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[name="twitter:title"]').content = document.title;
    document.querySelector('meta[property="og:url"]').content =
      document.querySelector("link[rel=canonical]").href;
    document.querySelector('meta[property="og:locale"]').content = t("en_US", "fr_FR");
    document.querySelector('meta[property="og:locale:alternate"]').content = t("fr_FR", "en_US");
  }, [fr]);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)"),
      change = () => pause(m.matches);
    m.addEventListener("change", change);
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    document.querySelectorAll("section").forEach((el) => observer.observe(el));
    return () => {
      m.removeEventListener("change", change);
      observer.disconnect();
    };
  }, []);
  const contact = t("Contact Me", "Me contacter");
  return (
    <div className={paused ? "paused" : ""}>
      <div className="spot" aria-hidden="true" />
      <header>
        <a href="#home" aria-label="Yassine Chmirrou">
          <svg width="62" height="38" viewBox="0 0 64 36">
            <path fill="white" d="M0 3H10L18 15L29 3H39L21 23V33H13V23Z" />
            <path fill="#9be6f5" d="M43 3H64L58 10H46L32 26H54L48 33H25V23Z" />
          </svg>
        </a>
        <nav className={menu ? "open" : ""}>
          {Object.entries(nav).map(([id, label]) => (
            <a key={id} href={"#" + id} onClick={() => toggle(false)}>
              {label}
            </a>
          ))}
        </nav>
        <button
          className="lang"
          aria-label={t("Switch to French", "Passer en anglais")}
          onClick={() => language(!fr)}
        >
          <span className={!fr ? "current" : ""}>EN</span> /{" "}
          <span className={fr ? "current" : ""}>FR</span>
        </button>
        <a className="btn compact" href="#contact">
          {contact}
          <FiArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <FiX /> : <FiMenu />}
        </button>
      </header>
      <main>
        <div id="home">
          <Android paused={paused} />
          <div className="copy">
            <div className="availability">
              <i />
              {t(
                "Available for an internship from mid-March 2027",
                "Disponible en stage dès mi-mars 2027",
              )}
            </div>
            <h1>
              <span>Yassine</span>
              <br />
              <span>Chmirrou</span>
            </h1>
            <strong>
              {t(
                "AI, Big Data & Robotics Engineer",
                "Ingénieur IA, Big Data & Robotique",
              )}
            </strong>
            <p>
              {t(
                "From Data to Intelligence.",
                "De la donnée à l’intelligence.",
              )}
              <br />
              {t(
                "From Intelligence to Robotics.",
                "De l’intelligence à la robotique.",
              )}
            </p>
            <div className="actions">
              <a className="btn primary" href="#work">
                {t("Explore My Work", "Mes projets")}
                <FiArrowRight />
              </a>
              <a
                className="btn"
                href={asset + "cv-" + t("en", "fr") + ".pdf"}
                download={"Yassine-Chmirrou-CV-" + t("EN", "FR") + ".pdf"}
              >
                <FiDownload />
                {t("Download CV", "Mon CV")}
              </a>
            </div>
          </div>
          <div className="base">
            <a href="#expertise">
              <FiArrowDown />
              {t("Scroll to explore", "Défiler")}
            </a>
            <a aria-label="GitHub" href="https://github.com/yassine1mac">
              <FiGithub />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://linkedin.com/in/yassinechmirrou"
            >
              <FiLinkedin />
            </a>
            <a aria-label="Email" href={"mailto:" + mail}>
              <FiMail />
            </a>
            <button
              aria-label={
                paused
                  ? t("Play animations", "Animer")
                  : t("Pause animations", "Suspendre les animations")
              }
              onClick={() => pause(!paused)}
            >
              {paused ? <FiPlay /> : <FiPause />}
            </button>
          </div>
        </div>
        <section id="expertise">
          <small>01 / Expertise</small>
          <h2>
            {t("Three fields, one system.", "Trois domaines, un système.")}
          </h2>
          <div className="grid">
            {[
              [
                t("Artificial Intelligence", "Intelligence artificielle"),
                "LLMs · RAG · Deep Learning · Computer Vision",
              ],
              [
                "Big Data Engineering",
                t(
                  "Apache Spark · SQL Server · Distributed pipelines",
                  "Apache Spark · SQL Server · Pipelines distribués",
                ),
              ],
              [
                t(
                  "Robotics & Autonomous Systems",
                  "Robotique et systèmes autonomes",
                ),
                t(
                  "ROS 2 · Perception · Planning · Control",
                  "ROS 2 · Perception · Planification · Commande",
                ),
              ],
            ].map(([title, desc], i) => (
              <article key={title}>
                <Diagram mode={[4, 5, 2][i]} />
                <small>
                  {i === 2
                    ? t("Currently learning", "En apprentissage")
                    : t("Applied in projects", "En pratique")}
                </small>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="work">
          <small>02 / {nav.work}</small>
          <h2>{t("Selected work", "Études de cas")}</h2>
          <div className="gallery">
            {[
              "agrimind",
              "fala7bot",
              "cheating",
              "volta",
              "sahbi",
              "reviewsense",
              "rag-chatbot",
            ].map((key, i) => {
              const p = caseList.find((a) => a.key === key);
              return (
                <button
                  className="row"
                  key={key}
                  onClick={() => {
                    select(key);
                    dialog.current.showModal();
                  }}
                >
                  <ProjectPreview id={key} t={t} />
                  <small>
                    {
                      [
                        "AgriData Consulting",
                        "OCP Group",
                        "Computer Vision",
                        "Freelance",
                        "ASR",
                        "NLP",
                        "RAG",
                      ][i]
                    }
                  </small>
                  <b>{p.title.split(" — ")[0]}</b>
                  <span className="purpose">{purpose[key]}</span>
                  <span>
                    {i === 0
                      ? "Spark · 91 s → 400 ms"
                      : p.tech.slice(0, 2).join(" · ")}
                  </span>
                  <FiArrowUpRight />
                </button>
              );
            })}
            <a className="row" href="#lab" onClick={() => show(0)}>
              <ProjectPreview id="thymio" t={t} />
              <small>Master 2</small>
              <b>Thymio II</b>
              <span className="purpose">
                {t(
                  "Explore autonomous navigation and obstacle avoidance in the lab.",
                  "Explorer la navigation autonome et le contournement d’obstacles dans le labo.",
                )}
              </span>
              <span>
                {t("Navigation · In training", "Navigation · En formation")}
              </span>
              <FiArrowRight />
            </a>
          </div>
          <dialog ref={dialog} aria-labelledby="case">
            <button
              aria-label={t("Close", "Fermer")}
              onClick={() => dialog.current.close()}
            >
              <FiX />
            </button>
            <small>{project.categoryLabel}</small>
            <h3 id="case">{project.title}</h3>
            {selected === "cheating" && <Vision t={t} paused={paused} />}
            {architecture[selected] && (
              <>
                {selected === "agrimind" && <small>01 / Text-to-SQL</small>}
                <ol className="pipeline">
                  {architecture[selected].map((node, i) => (
                    <li key={node} style={{ "--step": i }}>
                      {node}
                    </li>
                  ))}
                </ol>
                {selected === "agrimind" && (
                  <>
                    <small>
                      02 / {t("Data quality", "Qualité des données")}
                    </small>
                    <ol className="pipeline">
                      {[
                        "SQL Server",
                        "Apache Spark",
                        t("19 checks", "19 contrôles"),
                      ].map((node, i) => (
                        <li key={node} style={{ "--step": i }}>
                          {node}
                        </li>
                      ))}
                    </ol>
                  </>
                )}
              </>
            )}
            {selected === "agrimind" && (
              <div className="metric">
                91 s → 400 ms{" "}
                <small>
                  {t("One Spark quality check", "Un contrôle qualité Spark")}
                </small>
              </div>
            )}
            <p>
              {project.description
                .split("**")
                .map((v, i) => (i % 2 ? <b key={i}>{v}</b> : v))}
            </p>
            <small>{project.tech.join(" · ")}</small>
          </dialog>
        </section>
        <section id="lab">
          <small>
            03 / {t("Interactive experiments", "Expériences interactives")}
          </small>
          <h2>
            AI & Robotics <span>Research Lab</span>
          </h2>
          <div className="actions">
            {topics.map(([name], i) => (
              <button
                className="btn"
                aria-pressed={i === lab}
                key={i}
                onClick={() => show(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <article className="split">
            <Experiment mode={lab} paused={paused} t={t} />
            <div>
              <small>
                {lab >= 3
                  ? t("Simulated demonstration", "Démonstration simulée")
                  : t("In training · Master 2", "En apprentissage · Master 2")}
              </small>
              <h3>{topics[lab][0]}</h3>
              <p>{topics[lab][1]}</p>
              {lab === 0 && (
                <details>
                  <summary>
                    {t("Navigation schematic", "Schéma de navigation")}
                  </summary>
                  {!paused &&
                  Object.keys(
                    import.meta.glob("../public/thymio.gif", { query: "?url" }),
                  ).length > 0 ? (
                    <img src={asset + "thymio.gif"} alt="Thymio II" />
                  ) : (
                    <Diagram mode={0} />
                  )}
                </details>
              )}
              <button className="btn" onClick={() => pause(!paused)}>
                {paused
                  ? t("Enable motion", "Activer les animations")
                  : t("Pause motion", "Suspendre les animations")}
              </button>
            </div>
          </article>
        </section>
        <section id="about">
          <small>04 / {nav.about}</small>
          <div className="split">
            <img
              src={asset + "profile-yassine.jpg"}
              alt="Yassine Chmirrou"
              loading="lazy"
            />
            <div>
              <h2>Yassine Chmirrou</h2>
              <p>
                {t(
                  "I graduated from ENSA Tétouan in 2026 with a state engineering degree in Big Data and AI. As vice president of AI Geeks Club (2024–2026), I led workshops and mentored students.",
                  "Diplômé de l’ENSA Tétouan en 2026, je suis ingénieur d’État en Big Data et IA. Vice-président du club AI Geeks (2024–2026), j’ai animé des ateliers et accompagné des étudiants.",
                )}
              </p>
              <p>
                {t(
                  "I’m now studying AI, Vision and Robotics in the second year of my master’s at Université de Lorraine, France.",
                  "Je poursuis un Master 2 Intelligence Artificielle, Vision et Robotique à l’Université de Lorraine, en France.",
                )}
              </p>
            </div>
          </div>
          {data.experience.items.map((e) => {
            const impact = {
              "AgriData Consulting": t(
                "Spark quality check: 91 s → 400 ms · hybrid RAG over ~987 SQL Server tables",
                "Contrôle qualité Spark : 91 s → 400 ms · RAG hybride sur ~987 tables SQL Server",
              ),
              "OCP Group": t(
                "ML model predicting RFP processing time · SLA tracking across SAP Ariba",
                "Modèle ML de prédiction des délais RFP · suivi SLA sur SAP Ariba",
              ),
              "Groupe OCP": t(
                "ML model predicting RFP processing time · SLA tracking across SAP Ariba",
                "Modèle ML de prédiction des délais RFP · suivi SLA sur SAP Ariba",
              ),
              Independent: t(
                "VOLTA loyalty app in production · maritime-fleet management platform delivered",
                "App de fidélité VOLTA en production · plateforme de gestion de flotte maritime livrée",
              ),
              Indépendant: t(
                "VOLTA loyalty app in production · maritime-fleet management platform delivered",
                "App de fidélité VOLTA en production · plateforme de gestion de flotte maritime livrée",
              ),
              "Transparence Informatique": t(
                "Interactive Power BI / Excel dashboards · automated recurring KPI workflows",
                "Dashboards interactifs Power BI / Excel · workflows KPI récurrents automatisés",
              ),
            }[e.company];
            return (
              <motion.details
                initial={false}
                whileInView={paused ? {} : { opacity: [0.5, 1], y: [22, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                key={e.company}
              >
                <summary>
                  <span className="exp-head">
                    {e.company} · {e.role} <small>{e.date}</small>
                  </span>
                  {impact && <span className="exp-impact">{impact}</span>}
                </summary>
                {e.highlights.map((h) => (
                  <p key={h}>{h}</p>
                ))}
              </motion.details>
            );
          })}
        </section>
        <section id="contact">
          <img
            className="hand"
            alt=""
            src={asset + "titanium/hand.jpg"}
            loading="lazy"
          />
          <small>05 / Contact</small>
          <h2>{contact}</h2>
          <p className="contact-location">
            {t(
              "Nancy, France · Available from mid-March 2027",
              "Nancy, France · Disponible dès mi-mars 2027",
            )}
          </p>
          <ul className="contact-list">
            <li>
              <a href={"mailto:" + mail}>
                <FiMail />
                {mail}
                <FiArrowUpRight />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/yassinechmirrou"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiLinkedin />
                linkedin.com/in/yassinechmirrou
                <FiArrowUpRight />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/yassine1mac"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiGithub />
                github.com/yassine1mac
                <FiArrowUpRight />
              </a>
            </li>
          </ul>
        </section>
      </main>
      <footer>
        <span>Yassine Chmirrou</span>
      </footer>
    </div>
  );
}
