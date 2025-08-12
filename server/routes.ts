import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import * as geminiService from "./services/gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // Quiz Generation
  app.post("/api/quiz", async (req, res) => {
    try {
      const { topic, questionCount } = req.body;
      
      if (!topic || !questionCount) {
        return res.status(400).json({ error: "Topic and question count are required" });
      }

      const quiz = await geminiService.generateQuiz(topic, questionCount);
      res.json({ quiz });
    } catch (error) {
      console.error("Quiz generation error:", error);
      res.status(500).json({ error: "Error generando cuestionario" });
    }
  });

  // Summary Generation
  app.post("/api/summary", async (req, res) => {
    try {
      const { text, type } = req.body;
      
      if (!text || text.length < 100) {
        return res.status(400).json({ error: "Text must be at least 100 characters" });
      }

      const summary = await geminiService.generateSummary(text, type || "ejecutivo");
      res.json({ summary });
    } catch (error) {
      console.error("Summary generation error:", error);
      res.status(500).json({ error: "Error generando resumen" });
    }
  });

  // Report Generation
  app.post("/api/report", async (req, res) => {
    try {
      const { topic, type, description, data } = req.body;
      
      if (!topic || !description) {
        return res.status(400).json({ error: "Topic and description are required" });
      }

      const report = await geminiService.generateReport(topic, type, description, data);
      res.json({ report });
    } catch (error) {
      console.error("Report generation error:", error);
      res.status(500).json({ error: "Error generando informe" });
    }
  });

  // Feedback Generation
  app.post("/api/feedback", async (req, res) => {
    try {
      const { question, response: studentResponse } = req.body;
      
      if (!question || !studentResponse) {
        return res.status(400).json({ error: "Question and response are required" });
      }

      const feedback = await geminiService.generateFeedback(question, studentResponse);
      res.json({ feedback });
    } catch (error) {
      console.error("Feedback generation error:", error);
      res.status(500).json({ error: "Error generando retroalimentación" });
    }
  });

  // Recommendations Generation
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { level, difficulties } = req.body;
      
      if (!level || !difficulties) {
        return res.status(400).json({ error: "Level and difficulties are required" });
      }

      const recommendations = await geminiService.generateRecommendations(level, difficulties);
      res.json({ recommendations });
    } catch (error) {
      console.error("Recommendations generation error:", error);
      res.status(500).json({ error: "Error generando recomendaciones" });
    }
  });

  // Quiz Evaluation
  app.post("/api/evaluate-quiz", async (req, res) => {
    try {
      const { answers } = req.body;
      
      if (!answers || typeof answers !== 'object') {
        return res.status(400).json({ error: "Answers are required" });
      }

      const evaluation = await geminiService.evaluateQuizAnswers([], answers);
      res.json(evaluation);
    } catch (error) {
      console.error("Quiz evaluation error:", error);
      res.status(500).json({ error: "Error evaluando quiz" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
