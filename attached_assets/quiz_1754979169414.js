import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function quiz(req, res) {
  try {
    const { tema } = req.body;
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    Genera un cuestionario de 5 preguntas sobre el tema "${tema}" del área de Comunicación.
    Incluye preguntas variadas (opción múltiple, verdadero/falso y respuesta corta).
    Las preguntas deben evaluar comprensión lectora, redacción y análisis de ideas principales/secundarias.
    `;

    const result = await model.generateContent(prompt);
    res.json({ quiz: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error generando cuestionario" });
  }
}
