import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

interface FeedbackModalProps {
  onClose: () => void;
}

export default function FeedbackModal({ onClose }: FeedbackModalProps) {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [feedbackContent, setFeedbackContent] = useState<string>("");
  const { toast } = useToast();

  const generateFeedbackMutation = useMutation({
    mutationFn: () => api.generateFeedback(question, response),
    onSuccess: (data) => {
      setFeedbackContent(data.feedback);
      toast({
        title: "Retroalimentación generada",
        description: "Se ha creado una evaluación detallada de la respuesta",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo generar la retroalimentación. Inténtalo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !response.trim()) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }
    generateFeedbackMutation.mutate();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Sistema de Retroalimentación</h3>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="feedback-question" className="text-sm font-medium text-slate-700">
                Pregunta
              </Label>
              <Textarea
                id="feedback-question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={3}
                placeholder="Ingresa la pregunta que fue respondida..."
                className="mt-2 resize-none"
                data-testid="textarea-feedback-question"
              />
            </div>

            <div>
              <Label htmlFor="feedback-response" className="text-sm font-medium text-slate-700">
                Respuesta del Estudiante
              </Label>
              <Textarea
                id="feedback-response"
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                rows={5}
                placeholder="Ingresa la respuesta que necesita ser evaluada..."
                className="mt-2 resize-none"
                data-testid="textarea-feedback-response"
              />
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                disabled={generateFeedbackMutation.isPending}
                className="flex-1"
                data-testid="button-generate-feedback"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                {generateFeedbackMutation.isPending ? "Generando..." : "Generar Retroalimentación"}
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

          {/* Feedback Results */}
          {feedbackContent && (
            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-4">Retroalimentación Generada</h4>
              <div 
                className="text-slate-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: feedbackContent.replace(/\n/g, '<br />') }}
                data-testid="text-feedback-content"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
