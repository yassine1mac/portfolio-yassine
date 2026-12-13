import React from "react";
import {
  FiFileText,
  FiClock,
  FiMessageSquare,
  FiMic,
  FiCpu,
  FiAlignLeft,
  FiSmartphone,
  FiGrid,
  FiCheckCircle,
  FiDatabase,
  FiSearch,
  FiArrowDown,
} from "react-icons/fi";

export default function ProjectPreview({ id, t }) {
  const diagrams = {
    fala7bot: [
      [FiFileText, t("Request for proposals", "Appel d’offres"), "SAP Ariba"],
      [
        FiCpu,
        t("Processing time model", "Modèle de prédiction"),
        "Machine Learning",
      ],
      [
        FiClock,
        t("Estimated turnaround", "Délai de traitement estimé"),
        t("SLA tracking", "Suivi des SLA"),
      ],
    ],
    volta: [
      [FiSmartphone, t("Sign in by SMS", "Connexion par SMS"), "Twilio OTP"],
      [FiGrid, t("Rotating QR code", "QR code dynamique"), "React Native"],
      [
        FiCheckCircle,
        t("Validate a loyalty stamp", "Validation du tampon"),
        t("Daily PIN", "PIN du jour"),
      ],
    ],
    sahbi: [
      [FiMic, t("Moroccan Arabic speech", "Audio en arabe marocain"), "Darija"],
      [
        FiCpu,
        t("Fine-tuned Whisper", "Whisper adapté au darija"),
        "LoRA / PEFT",
      ],
      [
        FiAlignLeft,
        t("Speech transcription", "Transcription"),
        t("Text", "Texte"),
      ],
    ],
    "rag-chatbot": [
      [FiMessageSquare, t("User question", "Question utilisateur"), "FastAPI"],
      [
        FiSearch,
        t("Retrieve relevant passages", "Recherche de passages"),
        t("Vector store", "Base vectorielle"),
      ],
      [
        FiDatabase,
        t("Answer from documents", "Réponse contextualisée"),
        "LangChain",
      ],
    ],
  };
  const steps = diagrams[id];
  const label = steps
    ? t("Workflow", "Schéma fonctionnel")
    : id === "thymio" || id === "cheating"
      ? t("Lab simulation", "Simulation du labo")
      : t("UI · demo data", "Interface · données fictives");
  return (
    <span className="preview">
      <em>{label}</em>
      {steps ? (
        <span className="steps">
          {steps.map(([Icon, title, tech], i) => (
            <span className="step" key={i}>
              <Icon aria-hidden="true" />
              <span>
                {title}
                <code>{tech}</code>
              </span>
              {i < 2 && <FiArrowDown aria-hidden="true" />}
            </span>
          ))}
        </span>
      ) : (
        <img
          src={import.meta.env.BASE_URL + "projects/" + id + ".webp"}
          loading="lazy"
          decoding="async"
          alt={
            {
              agrimind: t(
                "AgriMind agricultural assistant",
                "Assistant agricole AgriMind",
              ),
              reviewsense: t(
                "Hotel review sentiment dashboard",
                "Tableau de bord des avis hôteliers",
              ),
              cheating: t(
                "Pose landmarks on two simulated subjects",
                "Points de posture sur deux sujets simulés",
              ),
              thymio: t(
                "Planned path and simulated rays",
                "Trajet planifié et rayons simulés",
              ),
            }[id]
          }
        />
      )}
    </span>
  );
}
