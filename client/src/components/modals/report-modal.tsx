import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { X, TrendingUp, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { exportReport } from "@/lib/export";

interface ReportModalProps {
  onClose: () => void;
}

export default function ReportModal({ onClose }: ReportModalProps) {
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("investigacion");
  const [description, setDescription] = useState("");
  const [data, setData] = useState("");
  const [reportContent, setReportContent] = useState<string>("");
  const { toast } = useToast();

  const generateReportMutation = useMutation({
    mutationFn: () => api.generateReport(topic, type, description, data),
    onSuccess: (data) => {
      setReportContent(data.report);
      toast({
        title: "Informe generado exitosamente",
        description: `Se creó un informe ${type} sobre ${topic}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo generar el informe. Inténtalo de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !description.trim()) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa el tema y la descripción del informe",
        variant: "destructive",
      });
      return;
    }
    generateReportMutation.mutate();
  };

  const handleExportReport = async (format: 'pdf' | 'word') => {
    if (!reportContent) {
      toast({
        title: "No hay contenido",
        description: "Primero genera un informe para poder exportarlo",
        variant: "destructive",
      });
      return;
    }

    try {
      await exportReport(topic, reportContent, type, format);
      toast({
        title: "Exportación exitosa",
        description: `Informe exportado en formato ${format.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Error de exportación",
        description: "No se pudo exportar el informe. Inténtalo de nuevo.",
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
            <h3 className="text-xl font-semibold text-slate-900">Generador de Informes</h3>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="report-topic" className="text-sm font-medium text-slate-700">
                  Tema del Informe
                </Label>
                <Input
                  id="report-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ej: Análisis literario, ensayo argumentativo..."
                  className="mt-2"
                  data-testid="input-report-topic"
                />
              </div>
              <div>
                <Label className="text-sm font-medium text-slate-700 mb-2 block">
                  Tipo de Informe
                </Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger data-testid="select-report-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="investigacion">Informe de Investigación</SelectItem>
                    <SelectItem value="analisis">Análisis Textual</SelectItem>
                    <SelectItem value="evaluacion">Evaluación Académica</SelectItem>
                    <SelectItem value="propuesta">Propuesta Educativa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="report-description" className="text-sm font-medium text-slate-700">
                Descripción y Objetivos
              </Label>
              <Textarea
                id="report-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe los objetivos y alcance del informe..."
                className="mt-2 resize-none"
                data-testid="textarea-report-description"
              />
            </div>

            <div>
              <Label htmlFor="report-data" className="text-sm font-medium text-slate-700">
                Datos/Fuentes (Opcional)
              </Label>
              <Textarea
                id="report-data"
                value={data}
                onChange={(e) => setData(e.target.value)}
                rows={3}
                placeholder="Incluye datos, fuentes o información relevante..."
                className="mt-2 resize-none"
                data-testid="textarea-report-data"
              />
            </div>

            <div className="flex space-x-3">
              <Button
                type="submit"
                disabled={generateReportMutation.isPending}
                className="flex-1"
                data-testid="button-generate-report"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                {generateReportMutation.isPending ? "Generando..." : "Generar Informe"}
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

          {/* Report Results */}
          {reportContent && (
            <div className="mt-6 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Informe Generado</h4>
                <div className="flex space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleExportReport('pdf')}
                    data-testid="button-export-pdf"
                  >
                    <Download className="mr-1 h-4 w-4" />
                    PDF
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleExportReport('word')}
                    data-testid="button-export-word"
                  >
                    <Download className="mr-1 h-4 w-4" />
                    TXT
                  </Button>
                </div>
              </div>
              <div 
                className="text-slate-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: reportContent.replace(/\n/g, '<br />') }}
                data-testid="text-report-content"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
