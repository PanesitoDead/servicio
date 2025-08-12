import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, ClipboardCheck, RotateCcw, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

interface QuizEvaluationModalProps {
  onClose: () => void;
}

interface EvaluationResult {
  score: number;
  details: Record<string, { correct: boolean; score: number; feedback: string }>;
  generalFeedback: string;
}

export default function QuizEvaluationModal({ onClose }: QuizEvaluationModalProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const evaluateQuizMutation = useMutation({
    mutationFn: () => api.evaluateQuiz(answers),
    onSuccess: (data) => {
      setEvaluationResult(data);
      setShowResults(true);
      toast({
        title: "Quiz evaluado",
        description: `Puntuación: ${data.score}/100`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo evaluar el quiz. Inténtalo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(answers).length < 3) {
      toast({
        title: "Quiz incompleto",
        description: "Por favor responde todas las preguntas",
        variant: "destructive",
      });
      return;
    }
    evaluateQuizMutation.mutate();
  };

  const handleAnswerChange = (questionKey: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionKey]: value }));
  };

  const retakeQuiz = () => {
    setAnswers({});
    setEvaluationResult(null);
    setShowResults(false);
    toast({
      title: "Quiz reiniciado",
      description: "Puedes responder las preguntas nuevamente",
    });
  };

  if (showResults && evaluationResult) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-slate-900">Resultados de Evaluación</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-600">Puntaje:</span>
                  <span className="text-2xl font-bold text-indigo-600" data-testid="text-quiz-score">
                    {evaluationResult.score}/100
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="p-6 space-y-4">
            <div className="grid gap-4">
              {Object.entries(evaluationResult.details).map(([questionKey, details], index) => (
                <div
                  key={questionKey}
                  className={`border rounded-lg p-4 ${
                    details.correct ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'
                  }`}
                  data-testid={`result-question-${index + 1}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h6 className="font-medium text-slate-900">Pregunta {index + 1}</h6>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-sm ${
                          details.correct ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {details.score}/30 puntos
                      </span>
                      {details.correct ? (
                        <Check className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-rose-600" />
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700">{details.feedback}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h6 className="font-medium text-blue-800 mb-2">Retroalimentación General</h6>
              <p className="text-sm text-blue-700" data-testid="text-general-feedback">
                {evaluationResult.generalFeedback}
              </p>
            </div>

            <div className="flex justify-center space-x-3">
              <Button onClick={retakeQuiz} data-testid="button-retake-quiz">
                <RotateCcw className="mr-2 h-4 w-4" />
                Reintentar Quiz
              </Button>
              <Button variant="outline" onClick={onClose}>
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Evaluación de Quiz</h3>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Instrucciones</h4>
            <p className="text-blue-800 text-sm">
              Responde las siguientes preguntas y recibe una evaluación automática con puntaje y comentarios detallados.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Question 1 */}
            <div className="border border-slate-200 rounded-lg p-6" data-testid="question-1">
              <h5 className="font-semibold text-slate-900 mb-3">
                1. ¿Cuál es la idea principal del siguiente párrafo?
              </h5>
              <div className="mb-4 p-4 bg-slate-50 rounded-lg text-sm text-slate-700 italic">
                "La comunicación efectiva no solo implica transmitir información, sino también asegurarse de que el mensaje sea comprendido correctamente por el receptor. Esto requiere considerar el contexto, el público objetivo y los medios más apropiados para cada situación."
              </div>
              <RadioGroup
                value={answers.q1 || ""}
                onValueChange={(value) => handleAnswerChange('q1', value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="a" id="q1-a" />
                  <Label htmlFor="q1-a" className="text-slate-700">
                    La información debe ser transmitida rápidamente
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="b" id="q1-b" />
                  <Label htmlFor="q1-b" className="text-slate-700">
                    La comunicación efectiva requiere comprensión y adaptación al contexto
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="c" id="q1-c" />
                  <Label htmlFor="q1-c" className="text-slate-700">
                    El receptor debe adaptarse al emisor
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Question 2 - Open Response */}
            <div className="border border-slate-200 rounded-lg p-6" data-testid="question-2">
              <h5 className="font-semibold text-slate-900 mb-3">
                2. Escribe un párrafo explicando la importancia de la retroalimentación en el proceso comunicativo.
              </h5>
              <Textarea
                value={answers.q2 || ""}
                onChange={(e) => handleAnswerChange('q2', e.target.value)}
                rows={4}
                placeholder="Escribe tu respuesta aquí..."
                className="resize-none"
                data-testid="textarea-question-2"
              />
            </div>

            {/* Question 3 */}
            <div className="border border-slate-200 rounded-lg p-6" data-testid="question-3">
              <h5 className="font-semibold text-slate-900 mb-3">
                3. Verdadero o Falso: La comunicación no verbal representa más del 50% del mensaje total.
              </h5>
              <RadioGroup
                value={answers.q3 || ""}
                onValueChange={(value) => handleAnswerChange('q3', value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="q3-true" />
                  <Label htmlFor="q3-true" className="text-slate-700">
                    Verdadero
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="q3-false" />
                  <Label htmlFor="q3-false" className="text-slate-700">
                    Falso
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                disabled={evaluateQuizMutation.isPending}
                className="flex-1"
                data-testid="button-evaluate-quiz"
              >
                <ClipboardCheck className="mr-2 h-4 w-4" />
                {evaluateQuizMutation.isPending ? "Evaluando..." : "Evaluar Quiz"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                data-testid="button-cancel"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
