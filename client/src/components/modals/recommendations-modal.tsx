import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

interface RecommendationsModalProps {
  onClose: () => void;
}

export default function RecommendationsModal({ onClose }: RecommendationsModalProps) {
  const [level, setLevel] = useState("basico");
  const [difficulties, setDifficulties] = useState("");
  const [recommendationsContent, setRecommendationsContent] = useState<string>("");
  const { toast } = useToast();

  const generateRecommendationsMutation = useMutation({
    mutationFn: () => api.generateRecommendations(level, difficulties),
    onSuccess: (data) => {
      setRecommendationsContent(data.recommendations);
      toast({
        title: "Recomendaciones generadas",
        description: `Se crearon recomendaciones personalizadas para nivel ${level}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudieron generar las recomendaciones. Inténtalo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!difficulties.trim()) {
      toast({
        title: "Campo requerido",
        description: "Por favor describe las dificultades específicas",
        variant: "destructive",
      });
      return;
    }
    generateRecommendationsMutation.mutate();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Recomendaciones Personalizadas</h3>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-sm font-medium text-slate-700 mb-2 block">
                Nivel del Estudiante
              </Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger data-testid="select-student-level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basico">Básico</SelectItem>
                  <SelectItem value="intermedio">Intermedio</SelectItem>
                  <SelectItem value="avanzado">Avanzado</SelectItem>
                  <SelectItem value="superior">Superior</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="student-difficulties" className="text-sm font-medium text-slate-700">
                Dificultades Específicas
              </Label>
              <Textarea
                id="student-difficulties"
                value={difficulties}
                onChange={(e) => setDifficulties(e.target.value)}
                rows={4}
                placeholder="Describe las dificultades específicas del estudiante (comprensión lectora, redacción, gramática, etc.)..."
                className="mt-2 resize-none"
                data-testid="textarea-student-difficulties"
              />
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                disabled={generateRecommendationsMutation.isPending}
                className="flex-1"
                data-testid="button-generate-recommendations"
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                {generateRecommendationsMutation.isPending ? "Generando..." : "Generar Recomendaciones"}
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

          {/* Recommendations Results */}
          {recommendationsContent && (
            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <h4 className="font-semibold text-slate-900 mb-4">Recomendaciones Generadas</h4>
              <div 
                className="text-slate-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: recommendationsContent.replace(/\n/g, '<br />') }}
                data-testid="text-recommendations-content"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
