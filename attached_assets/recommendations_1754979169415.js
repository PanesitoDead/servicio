import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function recommendations(req, res) {
  try {
    const { nivel, dificultades } = req.body;
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    Basado en el nivel del estudiante (${nivel}) y las dificultades: ${dificultades},
    recomienda 3 recursos de aprendizaje (pueden ser textos, videos o ejercicios) 
    exclusivamente del área de Comunicación.
    Incluye una breve descripción de cada recurso.
    `;

    const result = await model.generateContent(prompt);
    res.json({ recommendations: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error generando recomendaciones" });
  }
}
