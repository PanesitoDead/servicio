import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, Wand2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { exportQuiz } from "@/lib/export";

interface QuizModalProps {
  onClose: () => void;
}

export default function QuizModal({ onClose }: QuizModalProps) {
  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState([5]);
  const [quizContent, setQuizContent] = useState<string>("");
  const { toast } = useToast();

  const generateQuizMutation = useMutation({
    mutationFn: () => api.generateQuiz(topic, questionCount[0]),
    onSuccess: (data) => {
      setQuizContent(data.quiz);
      toast({
        title: "Quiz generado exitosamente",
        description: `Se generaron ${questionCount[0]} preguntas sobre ${topic}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo generar el quiz. Inténtalo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast({
        title: "Campo requerido",
        description: "Por favor ingresa un tema para el quiz",
        variant: "destructive",
      });
      return;
    }
    generateQuizMutation.mutate();
  };

  const handleExportQuiz = async (format: 'pdf' | 'word') => {
    if (!quizContent) {
      toast({
        title: "No hay contenido",
        description: "Primero genera un quiz para poder exportarlo",
        variant: "destructive",
      });
      return;
    }

    try {
      await exportQuiz(topic, quizContent, format);
      toast({
        title: "Exportación exitosa",
        description: `Quiz exportado en formato ${format.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Error de exportación",
        description: "No se pudo exportar el quiz. Inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Generador de Quiz</h3>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="quiz-topic" className="text-sm font-medium text-slate-700">
                Tema del Quiz
              </Label>
              <Input
                id="quiz-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ej: Comprensión lectora, gramática, redacción..."
                className="mt-2"
                data-testid="input-quiz-topic"
              />
            </div>

            <div>
              <Label className="text-sm font-medium text-slate-700 mb-2 block">
                Cantidad de Preguntas
              </Label>
              <div className="flex items-center space-x-4">
                <Slider
                  value={questionCount}
                  onValueChange={setQuestionCount}
                  max={20}
                  min={1}
                  step={1}
                  className="flex-1"
                  data-testid="slider-question-count"
                />
                <span className="text-lg font-semibold text-blue-600 min-w-[3rem]">
                  {questionCount[0]}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1</span>
                <span>20</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                disabled={generateQuizMutation.isPending}
                className="flex-1"
                data-testid="button-generate-quiz"
              >
                <Wand2 className="mr-2 h-4 w-4" />
                {generateQuizMutation.isPending ? "Generando..." : "Generar Quiz"}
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

          {/* Quiz Results */}
          {quizContent && (
            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Quiz Generado</h4>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleExportQuiz('pdf')}
                    data-testid="button-export-pdf"
                  >
                    <Download className="mr-1 h-4 w-4" />
                    PDF
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleExportQuiz('word')}
                    data-testid="button-export-word"
                  >
                    <Download className="mr-1 h-4 w-4" />
                    TXT
                  </Button>
                </div>
              </div>
              <div 
                className="text-slate-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: quizContent.replace(/\n/g, '<br />') }}
                data-testid="text-quiz-content"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
