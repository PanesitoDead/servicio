import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function feedback(req, res) {
  try {
    const { respuesta, pregunta } = req.body;
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    Evalúa la siguiente respuesta del alumno a la pregunta:
    Pregunta: "${pregunta}"
    Respuesta del alumno: "${respuesta}"

    Proporciona retroalimentación constructiva, corrige errores y da una sugerencia para mejorar,
    enfocado en el área de Comunicación.
    `;

    const result = await model.generateContent(prompt);
    res.json({ feedback: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error generando retroalimentación" });
  }
}
