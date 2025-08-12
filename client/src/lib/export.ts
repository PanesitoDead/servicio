import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';

interface ExportData {
  title: string;
  content: string;
  type?: string;
  author?: string;
}

export const exportToPDF = (data: ExportData) => {
  try {
    const pdf = new jsPDF();
    
    // Set font for Spanish characters
    pdf.setFont('helvetica');
    
    // Add title
    pdf.setFontSize(18);
    pdf.setFont('helvetica', 'bold');
    pdf.text(data.title, 20, 30);
    
    // Add type if provided
    if (data.type) {
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Tipo: ${data.type}`, 20, 45);
    }
    
    // Add generated date
    const currentDate = new Date().toLocaleDateString('es-ES');
    pdf.text(`Fecha de generación: ${currentDate}`, 20, data.type ? 55 : 45);
    
    // Add content
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'normal');
    
    // Clean content and split into lines
    const cleanContent = data.content
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .trim();
    
    const lines = pdf.splitTextToSize(cleanContent, 170);
    let yPosition = data.type ? 70 : 60;
    
    // Add content with page breaks
    lines.forEach((line: string) => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }
      pdf.text(line, 20, yPosition);
      yPosition += 6;
    });
    
    // Add footer
    const pageCount = (pdf as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'italic');
      pdf.text(
        `Generado por Sistema IA de Comunicación - Página ${i} de ${pageCount}`,
        20,
        285
      );
    }
    
    // Save the PDF
    const filename = `${data.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.pdf`;
    pdf.save(filename);
    
    return true;
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw new Error('No se pudo exportar a PDF');
  }
};

export const exportToWord = (data: ExportData) => {
  try {
    // Create a simple text file for Word compatibility
    const textContent = `
${data.title}
${data.type ? `Tipo: ${data.type}` : ''}
Fecha de generación: ${new Date().toLocaleDateString('es-ES')}

----------------------------------------

${data.content.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim()}

----------------------------------------
Generado por Sistema IA de Comunicación
    `.trim();
    
    // Create a blob with the content
    const blob = new Blob([textContent], { 
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
    });
    
    // Save the document
    const filename = `${data.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.txt`;
    saveAs(blob, filename);
    
    return true;
  } catch (error) {
    console.error('Error exporting to Word:', error);
    throw new Error('No se pudo exportar a archivo de texto');
  }
};

export const exportQuiz = (topic: string, content: string, format: 'pdf' | 'word') => {
  const data: ExportData = {
    title: `Quiz de Comunicación: ${topic}`,
    content: content,
    type: 'Cuestionario Educativo',
    author: 'Sistema IA de Comunicación'
  };
  
  if (format === 'pdf') {
    return exportToPDF(data);
  } else {
    return exportToWord(data);
  }
};

export const exportSummary = (content: string, type: string, format: 'pdf' | 'word') => {
  const typeNames = {
    ejecutivo: 'Resumen Ejecutivo',
    academico: 'Resumen Académico',
    'puntos-clave': 'Puntos Clave',
    detallado: 'Resumen Detallado'
  };
  
  const data: ExportData = {
    title: typeNames[type as keyof typeof typeNames] || 'Resumen',
    content: content,
    type: 'Documento de Resumen',
    author: 'Sistema IA de Comunicación'
  };
  
  if (format === 'pdf') {
    return exportToPDF(data);
  } else {
    return exportToWord(data);
  }
};

export const exportReport = (topic: string, content: string, reportType: string, format: 'pdf' | 'word') => {
  const typeNames = {
    investigacion: 'Informe de Investigación',
    analisis: 'Análisis Textual',
    evaluacion: 'Evaluación Académica',
    propuesta: 'Propuesta Educativa'
  };
  
  const data: ExportData = {
    title: `${typeNames[reportType as keyof typeof typeNames] || 'Informe'}: ${topic}`,
    content: content,
    type: 'Informe Académico',
    author: 'Sistema IA de Comunicación'
  };
  
  if (format === 'pdf') {
    return exportToPDF(data);
  } else {
    return exportToWord(data);
  }
};