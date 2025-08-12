import { useState } from "react";
import { GraduationCap } from "lucide-react";
import FeatureCard from "@/components/feature-card";
import QuizModal from "@/components/modals/quiz-modal";
import SummaryModal from "@/components/modals/summary-modal";
import ReportModal from "@/components/modals/report-modal";
import FeedbackModal from "@/components/modals/feedback-modal";
import RecommendationsModal from "@/components/modals/recommendations-modal";
import QuizEvaluationModal from "@/components/modals/quiz-evaluation-modal";

type ModalType = 'quiz' | 'summary' | 'report' | 'feedback' | 'recommendations' | 'evaluation' | null;

export default function Home() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const featureCards = [
    {
      id: 'quiz',
      title: 'Generador de Quiz',
      description: 'Crea cuestionarios personalizados con diferentes tipos de preguntas y evalúa respuestas automáticamente.',
      icon: '❓',
      color: 'blue',
      detail: '1-20 preguntas',
      detailIcon: '⏰',
    },
    {
      id: 'summary',
      title: 'Generador de Resúmenes',
      description: 'Crea resúmenes efectivos de textos largos con opciones de exportación en PDF y Word.',
      icon: '📄',
      color: 'emerald',
      detail: 'Exportable PDF/Word',
      detailIcon: '⬇️',
    },
    {
      id: 'report',
      title: 'Generador de Informes',
      description: 'Genera informes detallados y personalizados con análisis profesional y exportación.',
      icon: '📊',
      color: 'purple',
      detail: 'Informes profesionales',
      detailIcon: '📁',
    },
    {
      id: 'feedback',
      title: 'Sistema de Retroalimentación',
      description: 'Recibe comentarios constructivos y evaluaciones detalladas de tus respuestas.',
      icon: '💬',
      color: 'amber',
      detail: 'Comentarios inmediatos',
      detailIcon: '⭐',
    },
    {
      id: 'recommendations',
      title: 'Recomendaciones',
      description: 'Obtén recursos personalizados según tu nivel y dificultades específicas.',
      icon: '💡',
      color: 'rose',
      detail: 'Personalizado',
      detailIcon: '✓',
    },
    {
      id: 'evaluation',
      title: 'Evaluación de Quiz',
      description: 'Completa cuestionarios y recibe evaluaciones automáticas con puntajes detallados.',
      icon: '📋',
      color: 'indigo',
      detail: 'Puntaje automático',
      detailIcon: '%',
    },
  ];

  const handleCardClick = (cardId: string) => {
    setActiveModal(cardId as ModalType);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="h-full bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <GraduationCap className="text-2xl text-blue-600 mr-3" size={32} />
              <h1 className="text-xl font-bold text-slate-900">Sistema IA de Comunicación</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-600">Powered by Gemini AI</span>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Herramientas de Inteligencia Artificial</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Mejora tus habilidades de comunicación con nuestras herramientas impulsadas por IA. 
            Genera contenido, evalúa respuestas y recibe retroalimentación personalizada.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featureCards.map((card) => (
            <FeatureCard
              key={card.id}
              {...card}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </div>
      </main>

      {/* Modals */}
      {activeModal === 'quiz' && <QuizModal onClose={closeModal} />}
      {activeModal === 'summary' && <SummaryModal onClose={closeModal} />}
      {activeModal === 'report' && <ReportModal onClose={closeModal} />}
      {activeModal === 'feedback' && <FeedbackModal onClose={closeModal} />}
      {activeModal === 'recommendations' && <RecommendationsModal onClose={closeModal} />}
      {activeModal === 'evaluation' && <QuizEvaluationModal onClose={closeModal} />}
    </div>
  );
}
