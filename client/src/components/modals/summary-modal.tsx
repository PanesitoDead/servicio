import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { exportSummary } from "@/lib/export";

interface SummaryModalProps {
  onClose: () => void;
}

export default function SummaryModal({ onClose }: SummaryModalProps) {
  const [text, setText] = useState("");
  const [type, setType] = useState("ejecutivo");
  const [summaryContent, setSummaryContent] = useState<string>("");
  const { toast } = useToast();

  const generateSummaryMutation = useMutation({
    mutationFn: () => api.generateSummary(text, type),
    onSuccess: (data) => {
      setSummaryContent(data.summary);
      toast({
        title: "Resumen generado exitosamente",
        description: `Se creó un resumen ${type} del texto proporcionado`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo generar el resumen. Inténtalo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || text.length < 100) {
      toast({
        title: "Texto insuficiente",
        description: "Por favor ingresa al menos 100 caracteres de texto",
        variant: "destructive",
      });
      return;
    }
    generateSummaryMutation.mutate();
  };

  const handleExportSummary = async (format: 'pdf' | 'word') => {
    if (!summaryContent) {
      toast({
        title: "No hay contenido",
        description: "Primero genera un resumen para poder exportarlo",
        variant: "destructive",
      });
      return;
    }

    try {
      await exportSummary(summaryContent, type, format);
      toast({
        title: "Exportación exitosa",
        description: `Resumen exportado en formato ${format.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Error de exportación",
        description: "No se pudo exportar el resumen. Inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">Generador de Resúmenes</h3>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="summary-text" className="text-sm font-medium text-slate-700">
                Texto para Resumir
              </Label>
              <Textarea
                id="summary-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={8}
                placeholder="Pega aquí el texto que deseas resumir..."
                className="mt-2 resize-none"
                data-testid="textarea-summary-text"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-slate-500">Mínimo 100 caracteres</span>
                <span className="text-xs text-slate-500" data-testid="text-char-count">
                  {text.length} caracteres
                </span>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-slate-700 mb-2 block">
                Tipo de Resumen
              </Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger data-testid="select-summary-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ejecutivo">Resumen Ejecutivo</SelectItem>
                  <SelectItem value="academico">Resumen Académico</SelectItem>
                  <SelectItem value="puntos-clave">Puntos Clave</SelectItem>
                  <SelectItem value="detallado">Resumen Detallado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                disabled={generateSummaryMutation.isPending}
                className="flex-1"
                data-testid="button-generate-summary"
              >
                <FileText className="mr-2 h-4 w-4" />
                {generateSummaryMutation.isPending ? "Generando..." : "Generar Resumen"}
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

          {/* Summary Results */}
          {summaryContent && (
            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Resumen Generado</h4>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleExportSummary('pdf')}
                    data-testid="button-export-pdf"
                  >
                    <Download className="mr-1 h-4 w-4" />
                    PDF
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleExportSummary('word')}
                    data-testid="button-export-word"
                  >
                    <Download className="mr-1 h-4 w-4" />
                    TXT
                  </Button>
                </div>
              </div>
              <div 
                className="text-slate-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: summaryContent.replace(/\n/g, '<br />') }}
                data-testid="text-summary-content"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
