import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import quiz from "./quiz.js";
import feedback from "./feedback.js";
import recommendations from "./recommendations.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.post("/quiz", quiz);
app.post("/feedback", feedback);
app.post("/recommendations", recommendations);


// Inicio del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor IA de Comunicación corriendo en http://localhost:${PORT}`);
});
